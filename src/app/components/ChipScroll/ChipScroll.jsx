"use client";

import { useCallback, useEffect, useRef } from "react";
import styles from "./chipScroll.module.scss";
import { useScroll, useTransform, motion, useMotionValueEvent } from "framer-motion";

const TOTAL_FRAMES = 240;
const FRAME_PATH = "/ezgif/ezgif-frame-";

export default function ChipScroll() {
    const containerRef = useRef(null);
    const stickyRef = useRef(null);
    const canvasRef = useRef(null);
    const imagesRef = useRef(new Map());
    const currentFrameRef = useRef(0);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const frameIndex = useTransform(scrollYProgress, [0, 1], [0, TOTAL_FRAMES - 1]);

    const renderFrame = useCallback((index) => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        const img = imagesRef.current.get(Math.floor(index));

        if (!img) return;

        const draw = () => {
            if (!canvas) return;

            const canvasRatio = canvas.width / canvas.height;
            const imgRatio = img.width / img.height;

            let drawWidth, drawHeight, offsetX, offsetY;

            if (imgRatio > canvasRatio) {
                drawHeight = canvas.height;
                drawWidth = img.width * (canvas.height / img.height);
                offsetX = (canvas.width - drawWidth) / 2;
                offsetY = 0;
            } else {
                drawWidth = canvas.width;
                drawHeight = img.height * (canvas.width / img.width);
                offsetX = 0;
                offsetY = (canvas.height - drawHeight) / 2;
            }

            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
        };

        requestAnimationFrame(draw);
    }, []);

    const loadFrame = useCallback((index) => {
        if (index < 0 || index >= TOTAL_FRAMES || imagesRef.current.has(index)) return;

        const img = new Image();
        imagesRef.current.set(index, img);
        img.onload = () => {
            if (index === currentFrameRef.current) renderFrame(index);
        };
        img.src = `${FRAME_PATH}${(index + 1).toString().padStart(3, "0")}.jpg`;
    }, [renderFrame]);

    useMotionValueEvent(frameIndex, "change", (latest) => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const index = Math.round(latest);
        currentFrameRef.current = index;
        loadFrame(index);
        for (let nextIndex = index + 1; nextIndex <= Math.min(index + 3, TOTAL_FRAMES - 1); nextIndex++) {
            loadFrame(nextIndex);
        }
        imagesRef.current.forEach((image, frame) => {
            if (Math.abs(frame - index) > 8) imagesRef.current.delete(frame);
        });
        renderFrame(index);
    });

    useEffect(() => {
        const handleResize = () => {
            const canvas = canvasRef.current;
            if (canvas && canvas.parentElement) {
                const dpr = window.devicePixelRatio || 1;
                const rect = canvas.parentElement.getBoundingClientRect();

                canvas.width = rect.width * dpr;
                canvas.height = rect.height * dpr;

                renderFrame(currentFrameRef.current);
            }
        };

        window.addEventListener("resize", handleResize);
        const resizeTimeout = window.setTimeout(handleResize, 100);

        return () => {
            window.removeEventListener("resize", handleResize);
            window.clearTimeout(resizeTimeout);
        };
    }, [renderFrame]);

    useEffect(() => {
        for (let index = 0; index < 4; index++) {
            loadFrame(index);
        }
    }, [loadFrame]);


    // Text Animations - Now mapped to sequential reading in the left panel
    // We use opacity and slight Y movement for smooth transitions

    const text1Opacity = useTransform(scrollYProgress, [0, 0.1, 0.2], [1, 1, 0]);
    const text1Y = useTransform(scrollYProgress, [0, 0.1, 0.2], [20, 0, -20]);

    const text2Opacity = useTransform(scrollYProgress, [0.2, 0.3, 0.4], [0, 1, 0]);
    const text2Y = useTransform(scrollYProgress, [0.2, 0.3, 0.4], [20, 0, -20]);

    const text3Opacity = useTransform(scrollYProgress, [0.4, 0.5, 0.6], [0, 1, 0]);
    const text3Y = useTransform(scrollYProgress, [0.4, 0.5, 0.6], [20, 0, -20]);

    const text4Opacity = useTransform(scrollYProgress, [0.6, 0.7, 0.8], [0, 1, 0]);
    const text4Y = useTransform(scrollYProgress, [0.6, 0.7, 0.8], [20, 0, -20]);

    const text5Opacity = useTransform(scrollYProgress, [0.8, 0.9, 1], [0, 1, 1]);
    const text5Y = useTransform(scrollYProgress, [0.8, 0.9, 1], [20, 0, 0]);


    return (
        <div ref={containerRef} className={styles.container}>
            <div className={styles.stickyWrapper} ref={stickyRef}>

                {/* Left Side: Content */}
                <div className={styles.contentSide}>

                    <div className={styles.scrollIndicator}>SCROLL TO EXPLORE</div>

                    {/* Text 1 */}
                    <motion.div style={{ opacity: text1Opacity, y: text1Y }} className={styles.textWrapper}>
                        <h2 className={styles.heading}>KochiPlaza Constructions <br />Future of Construction.</h2>
                        <p className={styles.subheading}>Redefining residential and commercial building standards across Kochi and Kerala.</p>
                    </motion.div>

                    {/* Text 2 */}
                    <motion.div style={{ opacity: text2Opacity, y: text2Y }} className={styles.textWrapper}>
                        <h2 className={styles.heading}>Construction <br />Built Around You.</h2>
                        <p className={styles.subheading}>High-quality residential, commercial, and turnkey projects delivered with precision and durability.</p>
                    </motion.div>

                    {/* Text 3 */}
                    <motion.div style={{ opacity: text3Opacity, y: text3Y }} className={styles.textWrapper}>
                        <h2 className={styles.heading}>Design Meets <br />Engineering.</h2>
                        <p className={styles.subheading}>From modern homes to large-scale commercial spaces, our solutions scale seamlessly across Kerala.</p>
                    </motion.div>

                    {/* Text 4 */}
                    <motion.div style={{ opacity: text4Opacity, y: text4Y }} className={styles.textWrapper}>
                        <h2 className={styles.heading}>Designed for <br />Everyday Life.</h2>
                        <p className={styles.subheading}>Discuss the materials, layout, and requirements that matter for your project.</p>
                    </motion.div>

                    {/* Text 5 */}
                    <motion.div style={{ opacity: text5Opacity, y: text5Y }} className={styles.textWrapper}>
                        <h2 className={styles.heading}>Plan Your <br />Next Project.</h2>
                        <p className={styles.subheading}>Contact the team to discuss your requirements, scope, and next steps.</p>
                        <button className={styles.button}>Explore Our Projects</button>
                    </motion.div>

                </div>

                {/* Right Side: Animation */}
                <div className={styles.animationSide}>
                    <div className={styles.canvasWrapper}>
                        <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
                    </div>
                </div>

            </div>
        </div>
    );
}
