import { useEffect, useRef } from "react";
import gsap from "gsap";
import "./hero.css";

export default function HeroSection() {
    const headingRef = useRef(null);
    const subtitleRef = useRef(null);
    const imgRef = useRef(null);
    const shape1 = useRef(null);
    const shape2 = useRef(null);
    const shape3 = useRef(null);
    const shape4 = useRef(null);

    const startFloat = (el, rangeX, rangeY) => {
        gsap.to(el, {
            x: `+=${rangeX}`,
            y: `+=${rangeY}`,
            duration: 2 + Math.random() * 2,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
        });
    };

    useEffect(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        gsap.set([headingRef.current, subtitleRef.current], { opacity: 0, y: 50 });
        gsap.set(imgRef.current, { opacity: 0, scale: 1.6 });

        gsap.set(shape1.current, { opacity: 0, y: -300, rotation: 0 });
        gsap.set(shape2.current, { opacity: 0, x: 300, rotation: 0 });
        gsap.set(shape3.current, { opacity: 0, y: 300, rotation: 0 });
        gsap.set(shape4.current, { opacity: 0, x: -300, rotation: 0 });

        tl.to(headingRef.current, { y: 0, opacity: 1, duration: 0.8 })
            .to(imgRef.current, {
                opacity: 1,
                scale: 1,
                duration: 0.8,
                ease: "back.out(1.2)",
                onComplete: () => startFloat(imgRef.current, 0, 12),
            }, "-=0.4")
            .to(subtitleRef.current, { opacity: 1, y: 0, duration: 0.6 }, "-=0.6");

        tl.to(shape1.current, {
            opacity: 1,
            y: 0,
            rotation: 360,
            duration: 1,
            ease: "back.out(1.3)",
            onComplete: () => startFloat(shape1.current, -10, -10),
        }, "-=0.5");

        tl.to(shape2.current, {
            opacity: 1,
            x: 0,
            rotation: -360,
            duration: 1,
            ease: "back.out(1.3)",
            onComplete: () => startFloat(shape2.current, 10, -15),
        }, "-=0.7");

        tl.to(shape3.current, {
            opacity: 1,
            y: 0,
            rotation: -360,
            duration: 1,
            ease: "back.out(1.3)",
            onComplete: () => startFloat(shape3.current, -12, 12),
        }, "-=0.7");

        tl.to(shape4.current, {
            opacity: 1,
            x: 0,
            rotation: 360,
            duration: 1,
            ease: "back.out(1.3)",
            onComplete: () => startFloat(shape4.current, 15, 10),
        }, "-=0.7");

        const handleMouseMove = (e) => {
            const xPos = (e.clientX - window.innerWidth / 2) / 40;
            const yPos = (e.clientY - window.innerHeight / 2) / 40;
            gsap.to(imgRef.current, { x: xPos, y: yPos, duration: 1.5, ease: "power2.out" });
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    return (
        <section className="hero" id="home">
            <div ref={shape1} className="shape shape--1">
                <div className="shape__inner" />
            </div>
            <div ref={shape2} className="shape shape--2">
                <div className="shape__inner" />
            </div>
            <div ref={shape3} className="shape shape--3">
                <div className="shape__inner" />
            </div>
            <div ref={shape4} className="shape shape--4">
                <div className="shape__inner" />
            </div>

            <div className="hero__content">
                <h1 ref={headingRef} className="hero__heading">
                    <i>NIKE. {"\u00A0"}</i><span>JUST DO IT.</span>
                </h1>

                <div ref={imgRef} className="hero__img-wrapper">
                    <img
                        src="https://i.ibb.co.com/YFh06Tkw/Untitled10-20260508191131.png"
                        className="hero__img"
                    />
                </div>

                <p ref={subtitleRef} className="hero__subtitle"><i>NIKE, </i>INC. <span>SINCE 1972</span></p>
            </div>

            <img className="garis" src="https://i.ibb.co.com/ksRDj95f/Screenshot-2026-05-08-105953.png" alt="" />
            <img className="garis2" src="https://i.ibb.co.com/ksRDj95f/Screenshot-2026-05-08-105953.png" alt="" />
        </section>
    );
}