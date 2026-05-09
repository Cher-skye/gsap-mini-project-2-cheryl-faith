import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import "./navbar.css";

const navLinks = [
    { id: "home", label: "Home", href: "#home" },
    { id: "features", label: "Features", href: "#features" },
    { id: "showcase", label: "Showcase", href: "#showcase" },
    { id: "statistic", label: "Statistic", href: "#statistic" },
    { id: "cards", label: "Story", href: "#cards" },
];

export default function Navbar() {
    const navRef = useRef(null);
    const lastScrollY = useRef(0);
    const [activeId, setActiveId] = useState("home");
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        gsap.fromTo(
            navRef.current,
            { y: -80, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" }
        );

        const onScroll = () => {
            const current = window.scrollY;
            if (current > lastScrollY.current && current > 80) {
                gsap.to(navRef.current, { y: -120, opacity: 0, duration: 0.4 });
                setIsOpen(false);
            } else if (current < lastScrollY.current) {
                gsap.to(navRef.current, { y: 0, opacity: 1, duration: 0.5 });
            }
            lastScrollY.current = current;
        };

        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const handleHover = (e) => {
        const letters = e.currentTarget.querySelectorAll(".letter");
        gsap.fromTo(letters, { y: 0 }, { y: -4, duration: 0.15, stagger: 0.03, yoyo: true, repeat: 1 });
    };

    return (
        <section>
            <nav className="navbar" ref={navRef}>
                <div className="navbar__logo">
                    <div className="navbar__logo-icon">
                        <img src="https://i.ibb.co.com/LDBL19TQ/9676-removebg-preview-1.png" alt="logo" />
                    </div>
                </div>

                <div className="navbar__container">
                    <button className={`navbar__hamburger ${isOpen ? "is-active" : ""}`} onClick={() => setIsOpen(!isOpen)}>
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>

                    <div className={`navbar__menu ${isOpen ? "is-open" : ""}`}>
                        <div className="navbar__links-wrapper">
                            {navLinks.map((link) => (
                                <a
                                    key={link.id}
                                    href={link.href}
                                    className={`navbar__link ${activeId === link.id ? "active" : ""}`}
                                    onClick={() => { setActiveId(link.id); setIsOpen(false); }}
                                    onMouseEnter={handleHover}
                                >
                                    {activeId === link.id && <span className="dot" />}
                                    <span className="text-wrapper">
                                        {link.label.split("").map((char, i) => (
                                            <span key={i} className="letter">{char === " " ? "\u00A0" : char}</span>
                                        ))}
                                    </span>
                                </a>
                            ))}
                        </div>
                        <a href="https://play.google.com/store/apps/details?id=com.nike.omega&hl=id" className="navbar__cta">
                            Shop on App
                        </a>
                    </div>
                </div>
            </nav>
        </section>
    );
}