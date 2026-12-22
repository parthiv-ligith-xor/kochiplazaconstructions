import Image from "next/image";
import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./description.module.scss";
import { useScroll, motion, useTransform } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

export default function Description() {
  const descriptionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: descriptionRef,
    offset: ["start end", "end start"],
  });
  const height = useTransform(scrollYProgress, [0.9, 1], [50, 0]);

  const description = `KochiPlaza Constructions provides construction services in Kochi and Kerala.
    Services include residential and commercial construction, turnkey projects, renovation, interior design, and swimming pool construction.
    Explore the service pages to learn more about project scope and next steps.`;
  const descriptionSplit = description.split("");

  useLayoutEffect(() => {
    const descriptionTextSpans = document.querySelectorAll(
      `.${styles.descriptionText} span`
    );

    gsap.to(descriptionTextSpans, {
      opacity: 1,
      fontWeight: 900,
      color: "#000000",
      duration: 1,
      stagger: 0.1,
      scrollTrigger: {
        trigger: descriptionRef.current,
        start: "top top", // Adjust the start position as needed
        end: "65% bottom", // Adjust the end position as needed
        scrub: true, // Smooth scrolling effect
      },
    });
  }, [descriptionSplit]);

  return (
    <>
      <div ref={descriptionRef} className={styles.descriptionContainer}>
        <div className={styles.description}>
          <h2>Construction Company in Kochi and Kerala</h2>
          <p className={styles.descriptionText}>
            {descriptionSplit.map((child, index) => (
              <span key={index}>{child}</span>
            ))}
          </p>
        </div>
        <div className={styles.illustrations}>
          <div className={styles.images}>
            <div className={styles.imageContainer}>
              <Image src="/assets/images/house3.png" alt="Residential construction project in Kochi" title="Residential construction" width={4096} height={4096} sizes="(max-width: 740px) 70vw, (max-width: 1040px) 46vw, 26vw" loading="lazy" />
            </div>
            <div className={styles.imageContainer}>
              <Image src="/assets/images/building1.png" alt="Building construction project" title="Building construction" width={1200} height={900} sizes="(max-width: 740px) 70vw, (max-width: 1040px) 46vw, 26vw" loading="lazy" />
            </div>
            <div className={styles.imageContainer}>
              <Image src="/assets/images/plan1.png" alt="Interior design plan" title="Interior design" width={1200} height={900} sizes="(max-width: 740px) 70vw, (max-width: 1040px) 46vw, 26vw" loading="lazy" />
            </div>
          </div>
          {/* <div ref={imageFull} className={styles.imageFullContainer}>
            <img src="/assets/images/high-tech.jpeg" alt="illustration-3" />
          </div> */}
        </div>
      </div>
      <motion.div style={{ height }} className={styles.circleContainer}>
        <div className={styles.circle}></div>
      </motion.div>
    </>
  );
}
