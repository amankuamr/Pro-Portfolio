"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useAnimation } from "framer-motion";

export default function LoadingScreen({
    onComplete,
    bgColor = "#F3EEE4",
    videoWidth = "60%"
}: {
    onComplete: () => void;
    bgColor?: string;
    videoWidth?: string;
}) {
    const [videoEnded, setVideoEnded] = useState(false);
    const [showContent, setShowContent] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);
    const controls = useAnimation();

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        const handleEnded = () => {
            setVideoEnded(true);
            controls.start("exit");
        };

        video.addEventListener("ended", handleEnded);

        const timeout = setTimeout(() => {
            if (!videoEnded) {
                setVideoEnded(true);
                controls.start("exit");
            }
        }, 4000);

        return () => {
            video.removeEventListener("ended", handleEnded);
            clearTimeout(timeout);
        };
    }, [controls, videoEnded]);

    useEffect(() => {
        if (videoEnded) {
            const timer = setTimeout(() => {
                setShowContent(true);
                onComplete();
            }, 800);
            return () => clearTimeout(timer);
        }
    }, [videoEnded, onComplete]);

    if (showContent) return null;

    return (
        <motion.div
            initial="initial"
            animate={videoEnded ? "exit" : "playing"}
            variants={{
                initial: { opacity: 1, scale: 1 },
                playing: { opacity: 1, scale: 1 },
                exit: {
                    opacity: 0,
                    scale: 1.05,
                    transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] }
                }
            }}
            style={{
                position: "fixed",
                inset: 0,
                zIndex: 9999,
                background: bgColor,
                overflow: "hidden",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
            }}
            aria-hidden="true"
        >
            <video
                ref={videoRef}
                autoPlay
                muted
                playsInline
                style={{
                    width: videoWidth,
                    maxWidth: "90vw",
                    height: "auto",
                    objectFit: "contain",
                    opacity: 1,
                }}
            >
                <source src="/video_elements/loadingam.mp4" type="video/mp4" />
            </video>
        </motion.div>
    );
}