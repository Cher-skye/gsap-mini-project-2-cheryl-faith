import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './feature.css';

gsap.registerPlugin(ScrollTrigger);

export default function Feature() {
    const sectionRef = useRef(null);
    const cardsRef = useRef([]);

    const features = [
        {
            title: "Air Cushioning Technology",
            desc: "The revolutionary pressurized air inside a flexible bag provides lightweight cushioning that springs back into shape after every impact.",
            category: "Innovation",
            img: "https://static.nike.com/a/images/w_1920,c_limit/faea8091-5862-4b23-87d1-b08d8680b935/what-is-nike-air-nike-help.jpg"
        },
        {
            title: "Flyknit Precision",
            desc: "A featherweight, form-fitting, and virtually seamless upper. The stitch-by-stitch construction reduces waste while maximizing breathability.",
            category: "Material",
            img: "https://images.finncdn.no/dynamic/1280w/item/437304579/4753cdd3-8adb-4c70-aa22-92b54bef42c0"
        },
        {
            title: "Sustainable Move to Zero",
            desc: "Our journey toward zero carbon and zero waste. Using recycled polyester and sustainable materials to protect the future of sport.",
            category: "Nature",
            img: "https://media.about.nike.com/img/c4b767e6-da28-44d6-be67-4c55d4ce540c/mission-sustainability-focus-area.jpg?m=eyJlZGl0cyI6eyJqcGVnIjp7InF1YWxpdHkiOjEwMH0sIndlYnAiOnsicXVhbGl0eSI6MTAwfSwiZXh0cmFjdCI6eyJsZWZ0IjowLCJ0b3AiOjAsIndpZHRoIjoyNzIwLCJoZWlnaHQiOjE1MzB9LCJyZXNpemUiOnsid2lkdGgiOjE5MjB9fX0%3D&s=9c78c3f602260882a969485453b0eaba0eeff03bb29c48081847ec4f7e4be925"
        },
        {
            title: "Ultralight Fast",
            desc: "Experience zero gravity with our latest propulsion plate. Every gram is engineered to maximize energy return while minimizing weight for your fastest mile ever.",
            category: "Speed",
            img: "https://hips.hearstapps.com/hmg-prod/images/nike-vomero-plus-6895b4dea7367.jpg?crop=1.00xw:0.802xh;0,0.123xh&resize=640:*"
        }
    ];

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".features-reveal__header > *", {
                y: 80,
                opacity: 0,
                duration: 1,
                ease: "power3.out",
                stagger: 0.2,
                scrollTrigger: {
                    trigger: ".features-reveal__header",
                    start: "top 85%",
                }
            });

            cardsRef.current.forEach((card, index) => {
                const img = card.querySelector(".feature-item__image-wrapper");
                const content = card.querySelector(".feature-item__content");

                gsap.from(content, {
                    opacity: 0,
                    x: -30,
                    duration: 1,
                    scrollTrigger: {
                        trigger: card,
                        start: "top 80%",
                        toggleActions: "play none none reverse",
                    }
                });

                gsap.from(img, {
                    opacity: 0,
                    scale: 0.9,
                    duration: 1.2,
                    ease: "expo.out",
                    scrollTrigger: {
                        trigger: card,
                        start: "top 80%",
                        toggleActions: "play none none reverse",
                    }
                });
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id='features' className="features-reveal" ref={sectionRef}>
            <div className="features-reveal__container">
                <header className="features-reveal__header">
                    <span className="features-reveal__tag">FEATURES</span>
                    <h2 className="features-reveal__title">Why <span className="NIKE">NIKE</span> ?</h2>
                    <div className="features-reveal__line"></div>
                </header>

                <div className="features-reveal__list">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="feature-item"
                            ref={el => cardsRef.current[index] = el}
                        >
                            <div className="feature-item__meta">
                                <span className="feature-item__number">0{index + 1}</span>
                                <span className="feature-item__cat">{feature.category}</span>
                            </div>

                            <div className="feature-item__content">
                                <h3 className="feature-item__title">{feature.title}</h3>
                                <p className="feature-item__desc">{feature.desc}</p>
                            </div>

                            <div className="feature-item__image-wrapper">
                                <img src={feature.img} alt={feature.title} className="feature-item__img" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}