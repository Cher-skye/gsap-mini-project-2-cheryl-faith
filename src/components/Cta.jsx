import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './cta.css';

gsap.registerPlugin(ScrollTrigger);

export default function Cta() {
    const sectionRef = useRef(null);
    const headingRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top top",
                    end: "+=200%",
                    pin: true,
                    scrub: 1,
                }
            });

            tl.to(sectionRef.current, {
                backgroundColor: "#ffffff",
                duration: 1
            })
                .to(headingRef.current, {
                    scale: 0.7,
                    y: -60,
                    color: "#000000",
                    duration: 1
                }, 0)
                .fromTo(".cta__content-inner",
                    { opacity: 0, y: 40, scale: 0.9 },
                    {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        duration: 1,
                        ease: "power3.out"
                    }, "-=0.5")


        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section className="cta" ref={sectionRef}>
            <div className="cta__container">
                <h2 className="cta__heading" ref={headingRef}>
                    Let’s Create<br />Something Amazing
                </h2>

                <div className="cta__content">
                    <div className="cta__content-inner">
                        <p className="cta__subtitle">
                            Inspiring the world's athletes*, <i>NIKE</i> delivers innovative products, experiences and services.<br /><span>*If you have a body, you are an athlete.</span>
                        </p>
                        <button className="cta__button">
                            <span><a href='#home'>Get Started Now</a></span>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}