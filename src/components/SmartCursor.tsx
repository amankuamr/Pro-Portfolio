"use client";

import { useEffect, useState } from "react";
import DrawingCursor from "./DrawingCursor";
import FluidCursor from "./FluidCursor";

export default function SmartCursor() {
    const [activeCursor, setActiveCursor] = useState<"drawing" | "fluid">("drawing");

    useEffect(() => {
        let observer: MutationObserver | null = null;

        const checkSection = () => {
            const hero = document.getElementById("hero");
            const projects = document.getElementById("projects");
            const viewportHeight = window.innerHeight;

            let isInDrawingSection = false;

            if (hero) {
                const rect = hero.getBoundingClientRect();
                // Check if hero section is in viewport
                if (rect.bottom > 0 && rect.top < viewportHeight) {
                    isInDrawingSection = true;
                }
            }

            if (!isInDrawingSection && projects) {
                const rect = projects.getBoundingClientRect();
                // Check if projects section is in viewport
                if (rect.bottom > 0 && rect.top < viewportHeight) {
                    isInDrawingSection = true;
                }
            }

            // If neither hero nor projects exist yet, default to drawing (hero is first section)
            if (!hero && !projects) {
                isInDrawingSection = true;
            }

            setActiveCursor(isInDrawingSection ? "drawing" : "fluid");
        };

        // Initial check
        checkSection();

        // Listen for scroll events
        window.addEventListener("scroll", checkSection, { passive: true });
        window.addEventListener("resize", checkSection, { passive: true });

        // Watch for hero/projects elements being added to the DOM
        observer = new MutationObserver(() => {
            checkSection();
        });
        observer.observe(document.body, { childList: true, subtree: true });

        return () => {
            window.removeEventListener("scroll", checkSection);
            window.removeEventListener("resize", checkSection);
            observer?.disconnect();
        };
    }, []);

    return (
        <>
            {activeCursor === "drawing" ? (
                <DrawingCursor
                    color="#000000"
                    lineWidth={2}
                    decay={1500}
                    smoothing={0.4}
                    taper
                    className="fixed inset-0 z-[9999]"
                />
            ) : (
                <FluidCursor
                    contained={false}
                    fluidColor="#ffffff"
                    className="fixed inset-0 z-[9999]"
                />
            )}
        </>
    );
}