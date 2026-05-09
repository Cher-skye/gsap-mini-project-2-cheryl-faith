import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './statistic.css';

gsap.registerPlugin(ScrollTrigger);

export default function Statistic() {
    const sectionRef = useRef(null);

    const statsData = [
        { id: 1, target: 1000, suffix: "+", label: "Retail Store" },
        { id: 2, target: 150, suffix: "+", label: "Shoe model" },
        { id: 3, target: 95, suffix: "%", label: "Customer Trust" }
    ];

    useEffect(() => {
        const ctx = gsap.context(() => {
            const cards = gsap.utils.toArray(".stat-card");

            cards.forEach((card) => {
                const numElement = card.querySelector(".stat-card__number");
                const targetValue = parseInt(numElement.getAttribute("data-target"));

                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: card,
                        start: "top 85%",
                        toggleActions: "play none none none",
                        onEnter: () => tl.play(0),
                        onLeaveBack: () => {
                            gsap.set(card, { opacity: 0, y: 40 });
                            gsap.set(numElement, { innerText: 0 });
                        }
                    }
                });

                tl.to(card, {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    ease: "expo.out"
                })
                    .to(numElement, {
                        innerText: targetValue,
                        duration: 2,
                        snap: { innerText: 1 },
                        ease: "power4.out"
                    }, "-=0.4");
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id='statistic' className="statistics" ref={sectionRef}>
            <div className="holographic-layer"></div>
            <div className="holographic-noise"></div>

            <div className="statistics__container">
                <div className="statistics__grid">
                    {statsData.map((stat) => (
                        <div key={stat.id} className="stat-card" style={{ opacity: 0 }}>
                            <div className="stat-card__visual">
                                <span className="stat-card__number" data-target={stat.target}>0</span>
                                <span className="stat-card__suffix">{stat.suffix}</span>
                            </div>
                            <div className="stat-card__line"></div>
                            <p className="stat-card__label">{stat.label}</p>
                        </div>
                    ))}
                </div>

                <div className="statistics__cta-wrapper">
                    <button className="nike-stats-btn">
                        <span><a href='#statistic'>View Achievements</a></span>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            </div>

            <img className="line" src="https://i.ibb.co.com/ksRDj95f/Screenshot-2026-05-08-105953.png" alt="" />
            <img className="line2" src="https://i.ibb.co.com/ksRDj95f/Screenshot-2026-05-08-105953.png" alt="" />
        </section>
    );
}