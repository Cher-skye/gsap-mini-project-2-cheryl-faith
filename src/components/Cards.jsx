import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './cards.css';

gsap.registerPlugin(ScrollTrigger);

export default function Cards() {
    const sectionRef = useRef(null);
    const stackRef = useRef(null);

    const stories = [
        {
            id: 1,
            title: "Philip H. Knight",
            desc: "Chairman Emeritus of NIKE, Inc. he is co-founder of the company, leading Nike from a small partnership to the world’s largest footwear.",
            img: "https://media.about.nike.com/img/0ad495ef-4337-4926-bd22-3baf192fd5fd/nike-inc-leadership-phil-knight-0587-square.jpg?m=eyJlZGl0cyI6eyJqcGVnIjp7InF1YWxpdHkiOjEwMH0sIndlYnAiOnsicXVhbGl0eSI6MTAwfSwiZXh0cmFjdCI6eyJsZWZ0IjowLCJ0b3AiOjAsIndpZHRoIjozMjAwLCJoZWlnaHQiOjMyMDB9LCJyZXNpemUiOnsid2lkdGgiOjY0MH19fQ%3D%3D&s=14e4339c6bcc9a803e47d2b1e4a924231ff5b9403a75e301777a85bc3da945a2",
            color: "#f8f8f8"
        },
        {
            id: 2,
            title: "First Retail Store",
            desc: "At 1990, The first Nike retail store, called Niketown, opened in downtown Portland, Oregon, United States in November of that year.",
            img: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Nike_Campus%2C_Beaverton_-_DPLA_-_ffa63f1bbaf5cd21aeada3d3978db2b0.jpg/1920px-Nike_Campus%2C_Beaverton_-_DPLA_-_ffa63f1bbaf5cd21aeada3d3978db2b0.jpg",
            color: "#ffffff"
        },
        {
            id: 3,
            title: "Who?",
            desc: "NIKE, Inc. is a team comprised of the Nike, Jordan and Converse brands driven by a shared purpose to leave an enduring impact.",
            img: "http://t1.gstatic.com/images?q=tbn:ANd9GcQElfFDJzFAwNSbltExQ3x05AbnB9mxpfH6FodzLtJvD28el6_lSOv9bSmMSK7xbg",
            color: "#f0f0f0"
        }
    ];

    useEffect(() => {
        const ctx = gsap.context(() => {
            const cards = gsap.utils.toArray(".story-card");

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top top",
                    end: "+=300%",
                    pin: true,
                    scrub: 1,
                    invalidateOnRefresh: true,
                }
            });

            cards.forEach((card, i) => {
                if (i !== 0) {
                    tl.fromTo(card,
                        { yPercent: 100, opacity: 0 },
                        {
                            yPercent: 0,
                            opacity: 1,
                            duration: 1,
                            ease: "power2.out"
                        }
                    );
                }

                if (i < cards.length - 1) {
                    tl.to(card, {
                        scale: 0.9,
                        opacity: 0.4,
                        duration: 1,
                        ease: "power2.inOut"
                    }, "+=0.5");
                }
            });

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id='cards' className="story" ref={sectionRef}>
            <div className="story__container">
                <div className="story__stack" ref={stackRef}>
                    {stories.map((item, index) => (
                        <div
                            key={item.id}
                            className="story-card"
                            style={{
                                backgroundColor: item.color,
                                zIndex: index + 1
                            }}
                        >
                            <div className="story-card__inner">
                                <div className="story-card__header">
                                    <img src={item.img} alt="Nike Icon" className="story-card__thumb" />
                                    <span className="story-card__number">0{item.id}</span>
                                </div>
                                <h2 className="story-card__title">{item.title}</h2>
                                <p className="story-card__desc">{item.desc}</p>
                                <button className="story-card__btn">Read Story</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}