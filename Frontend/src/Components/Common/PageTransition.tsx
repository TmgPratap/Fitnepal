import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import type { ReactNode } from "react";

interface PageTransitionProps {
    children: ReactNode;
}

export default function PageTransition({
    children,
}: PageTransitionProps) {
    const location = useLocation();
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const element = containerRef.current;

        if (!element) return;

        element.animate(
            [
                {
                    opacity: 0,
                    transform: "translateY(6px)",
                },
                {
                    opacity: 1,
                    transform: "translateY(0)",
                },
            ],
            {
                duration: 220,
                easing: "ease-out",
            }
        );
    }, [location.pathname]);

    return (
        <div ref={containerRef}>
            {children}
        </div>
    );
}