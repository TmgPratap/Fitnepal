import axios, {
    type AxiosError,
    type InternalAxiosRequestConfig,
} from "axios";

const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL ||
    "http://127.0.0.1:8000/api";

export const ACCESS_TOKEN_KEY = "fittrack-access-token";
export const REFRESH_TOKEN_KEY = "fittrack-refresh-token";

export const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

/* -------------------------------------------------------------------------- */
/* Token helpers                                                              */
/* -------------------------------------------------------------------------- */

export function getAccessToken(): string | null {
    return sessionStorage.getItem(ACCESS_TOKEN_KEY);
}

export function getRefreshToken(): string | null {
    return sessionStorage.getItem(REFRESH_TOKEN_KEY);
}

export function setTokens(access: string, refresh: string): void {
    sessionStorage.setItem(ACCESS_TOKEN_KEY, access);
    sessionStorage.setItem(REFRESH_TOKEN_KEY, refresh);
}

export function clearTokens(): void {
    sessionStorage.removeItem(ACCESS_TOKEN_KEY);
    sessionStorage.removeItem(REFRESH_TOKEN_KEY);
}

/* -------------------------------------------------------------------------- */
/* Request interceptor                                                        */
/* -------------------------------------------------------------------------- */

apiClient.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
        const token = getAccessToken();

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

/* -------------------------------------------------------------------------- */
/* Token refresh handling                                                     */
/* -------------------------------------------------------------------------- */

let isRefreshing = false;

let refreshSubscribers: Array<(token: string) => void> = [];

function subscribeToTokenRefresh(
    callback: (token: string) => void
): void {
    refreshSubscribers.push(callback);
}

function notifyTokenRefreshed(token: string): void {
    refreshSubscribers.forEach((callback) => callback(token));
    refreshSubscribers = [];
}

/* -------------------------------------------------------------------------- */
/* Response interceptor                                                       */
/* -------------------------------------------------------------------------- */

apiClient.interceptors.response.use(
    (response) => response,

    async (error: AxiosError) => {
        const originalRequest =
            error.config as
            | (InternalAxiosRequestConfig & {
                _retry?: boolean;
            })
            | undefined;

        /*
         * Only attempt refresh for 401 responses.
         */
        if (
            error.response?.status !== 401 ||
            !originalRequest ||
            originalRequest._retry
        ) {
            return Promise.reject(error);
        }

        const refreshToken = getRefreshToken();

        /*
         * No refresh token means the session is no longer valid.
         */
        if (!refreshToken) {
            clearTokens();
            return Promise.reject(error);
        }

        /*
         * Another request is already refreshing the token.
         * Wait until it finishes, then retry this request.
         */
        if (isRefreshing) {
            return new Promise((resolve) => {
                subscribeToTokenRefresh((newAccessToken) => {
                    originalRequest.headers.Authorization =
                        `Bearer ${newAccessToken}`;

                    resolve(apiClient(originalRequest));
                });
            });
        }

        originalRequest._retry = true;
        isRefreshing = true;

        try {
            /*
             * IMPORTANT:
             * Backend route is /api/auth/refresh/
             */
            const response = await axios.post<{ access: string }>(
                `${API_BASE_URL}/auth/refresh/`,
                {
                    refresh: refreshToken,
                }
            );

            const newAccessToken = response.data.access;

            sessionStorage.setItem(
                ACCESS_TOKEN_KEY,
                newAccessToken
            );

            notifyTokenRefreshed(newAccessToken);

            originalRequest.headers.Authorization =
                `Bearer ${newAccessToken}`;

            return apiClient(originalRequest);
        } catch (refreshError) {
            clearTokens();
            refreshSubscribers = [];

            return Promise.reject(refreshError);
        } finally {
            isRefreshing = false;
        }
    }
);