import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './showcase.css';

gsap.registerPlugin(ScrollTrigger);

export default function Showcase() {
    const sectionRef = useRef(null);
    const containerRef = useRef(null);
    const [activeIndex, setActiveIndex] = useState(0);

    const panelsData = [
        { id: 1, title: "Heritage", desc: "Classic silhouettes that defined generations and lifestyle shoes by NIKE.", img: "https://static.nike.com/a/images/w_1920,c_limit/c4381ecb-a293-4406-895d-3d63e7c9f923/the-best-air-force-1s-to-buy-right-now.jpg" },
        { id: 2, title: "Football", desc: "Precision on the pitch with elite traction with football shoes by NIKE.", img: "https://static.nike.com/a/images/w_1800,h_1000,c_fill,f_auto/c7527e63-a55c-47b7-a07c-b979bf41af13/image.jpg" },
        { id: 3, title: "Basketball", desc: "Defy gravity with ultimate responsiveness and basketball shoes by NIKE.", img: "https://www.intersport.ba/media/cache/1000x500/import/pim//Images/USP/FW/SS25/NIKE/Nike_USP_FW_Basketballl.jpg" },
        { id: 4, title: "Running", desc: "Engineered for speed and endless miles with running shoes by NIKE.", img: "https://hips.hearstapps.com/hmg-prod/images/nike-running-shoes-2026-697a314bbc7a3.jpg?crop=0.668xw:1.00xh;0.332xw,0&resize=640:*" },
        { id: 5, title: "Skateboarding", desc: "The future of rolling sport performance with skateboard shoes by NIKE.", img: "https://static.nike.com/a/images/w_1800,h_1000,c_fill,f_auto/cfd7d8c9-e16e-4f50-867f-f884642c2988/image.jpg" },
    ];

    useEffect(() => {
        let ctx = gsap.context(() => {
            const panels = gsap.utils.toArray(".showcase__panel");
            const totalPanels = panels.length;

            const mainTl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    pin: true,
                    scrub: 1,
                    start: "top top",
                    end: () => "+=" + containerRef.current.offsetWidth,
                    onUpdate: (self) => {
                        const index = Math.round(self.progress * (totalPanels - 1));
                        setActiveIndex(index);
                    },
                    invalidateOnRefresh: true,
                    anticipatePin: 1
                }
            });

            mainTl.to(panels, {
                xPercent: -100 * (totalPanels - 1),
                ease: "none"
            });

            panels.forEach((panel, i) => {
                const content = panel.querySelector(".showcase__content");
                const bg = panel.querySelector(".showcase__bg-image");

                gsap.fromTo(content,
                    { opacity: 0, y: 50 },
                    {
                        opacity: 1, y: 0,
                        scrollTrigger: {
                            trigger: panel,
                            containerAnimation: mainTl,
                            start: "left center",
                            end: "right center",
                            toggleActions: "play reverse play reverse",
                        }
                    }
                );

                if (i === totalPanels - 1) {
                    gsap.fromTo(bg,
                        { scale: 1 },
                        {
                            scale: 1.3,
                            scrollTrigger: {
                                trigger: panel,
                                containerAnimation: mainTl,
                                start: "left center",
                                end: "center center",
                            }
                        }
                    );
                } else {
                    gsap.to(bg, {
                        scale: 1.1,
                        scrollTrigger: {
                            trigger: panel,
                            containerAnimation: mainTl,
                            scrub: true,
                        }
                    });
                }
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id='showcase' className='showcase' ref={sectionRef}>
            <div className='showcase__container' ref={containerRef}>
                {panelsData.map((panel) => (
                    <div key={panel.id} className="showcase__panel">
                        <div
                            className="showcase__bg-image"
                            style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.7)), url(${panel.img})` }}
                        />

                        <div className="showcase__content">
                            <h2 className="showcase__title">{panel.title}</h2>
                            <p className="showcase__desc">{panel.desc}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="showcase__pagination">
                {panelsData.map((_, i) => (
                    <div
                        key={i}
                        className={`showcase__dot ${activeIndex === i ? 'active' : ''}`}
                    />
                ))}
            </div>
        </section>
    );
}