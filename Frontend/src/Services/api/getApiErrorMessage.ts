
import axios from "axios";

export function getApiErrorMessage(
    error: unknown,
    fallback = "Something went wrong. Please try again."
): string {
    if (axios.isAxiosError(error)) {
        const status = error.response?.status;

        if (status === 401) {
            return "The email address or password you entered is incorrect. Please try again.";
        }

        if (status === 403) {
            return "You don't have permission to access this account.";
        }

        if (status === 404) {
            return "The requested service could not be found. Please try again later.";
        }

        if (status && status >= 500) {
            return "Our server is currently experiencing problems. Please try again later.";
        }

        if (!error.response) {
            return "Unable to connect to the server. Please check your internet connection.";
        }
    }

    if (error instanceof Error) {
        return error.message;
    }

    return fallback;
}
