import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function GsapLoader({ onFinish }) {
  const loaderRef = useRef(null);
  const progressRef = useRef(null);

  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // 1. Animate number from 0 → 100
    let counter = { value: 0 };

    gsap.to(counter, {
      value: 100,
      duration: 2.5,
      ease: "power2.out",
      onUpdate: () => {
        setProgress(Math.round(counter.value));
      },
      onComplete: () => {
        // 2. Swipe UP animation
        gsap.to(loaderRef.current, {
          y: "-100%",
          duration: 0.8,
          ease: "power4.inOut",
          onComplete: () => {
            onFinish(); // remove loader
          },
        });
      },
    });

    // 3. Progress bar animation
    gsap.to(progressRef.current, {
      width: "100%",
      duration: 2.5,
      ease: "power2.out",
    });
  }, [onFinish]);

  return (
    <div
      ref={loaderRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100vh",
        background: "#0f172a",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
        zIndex: 9999,
      }}
    >
      {/* Title */}
      <h1 style={{ fontSize: "40px", marginBottom: "20px" }}>
        Loading...
      </h1>

      {/* Percentage */}
      <h2 style={{ fontSize: "35px" }}>{progress}%</h2>

      {/* Progress Bar Background */}
      <div
        style={{
          width: "300px",
          height: "10px",
          background: "#334155",
          marginTop: "20px",
          borderRadius: "10px",
          overflow: "hidden",
        }}
      >
        {/* Progress Fill */}
        <div
          ref={progressRef}
          style={{
            width: "0%",
            height: "100%",
            background: "#38bdf8",
          }}
        />
      </div>
    </div>
  );
}