"use client";

import React from "react";
import styles from "./hero.module.scss";
import { heroContent } from "../content";

export default function Hero() {
    const { title, subtitle, description, video } = heroContent;

    const scrollToContent = () => {
        const totalHeight = window.innerHeight;
        window.scrollTo({ top: totalHeight, behavior: 'smooth' });
    };

    return (
        <div className={styles.heroContainer}>
            <div className={styles.contentWrapper}>
                <div className={styles.textContent}>
                    <h1 className={styles.genre}>{title}</h1>
                    <p className={styles.title}>{subtitle}</p>
                    <p className={styles.subtitle}>{description}</p>

                    <div className={styles.buttonGroup}>
                        <button onClick={scrollToContent}>Start Renovation</button>
                        <button onClick={scrollToContent}>View Gallery</button>
                    </div>
                </div>

                <div className={styles.visualContent}>
                    <div className={styles.imageContainer} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        {/* Video Element */}
                        <video
                            controls
                            preload="none"
                            poster="/assets/images/i1.jpg"
                            aria-label="Renovation project video"
                            playsInline
                            style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                borderRadius: '20px',
                                boxShadow: '0 20px 50px rgba(0,0,0,0.3)',
                            }}
                        >
                            <source src={video} type="video/mp4" />
                            Your browser does not support video playback.
                            <a href={video}>Download the renovation video</a>
                        </video>
                    </div>
                </div>
            </div>
        </div>
    );
}
