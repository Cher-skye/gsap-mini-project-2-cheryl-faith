import React from 'react';
import './footer.css';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer__container">
                <div className="footer__top">
                    <div className="footer__brand">
                        <h2 className="footer__logo"><i>NIKE</i><img className='nike-logoo' src="https://i.ibb.co.com/LDBL19TQ/9676-removebg-preview-1.png" /></h2>
                        <p className="footer__tagline">Just Do It.</p>
                        <p className="call">Call us<br />001-803-65-6453</p>
                    </div>

                    <div className="footer__nav">
                        <div className="footer__column">
                            <h4>Social</h4>
                            <a href="https://instagram.com/nike" target="_blank" rel="noreferrer">Instagram</a>
                            <a href="https://twitter.com/nike" target="_blank" rel="noreferrer">Twitter</a>
                            <a href="https://youtube.com/nike" target="_blank" rel="noreferrer">YouTube</a>
                        </div>
                        <div className="footer__column">
                            <h4>Apps</h4>
                            <a href="https://play.google.com/store/apps/details?id=com.nike.omega&hl=id" className="app-badge">Nike Shop</a>
                            <a href="https://play.google.com/store/apps/details?id=com.nike.plusgps&hl=id" className="app-badge">Nike Run Club</a>
                            <a href="https://play.google.com/store/apps/details?id=com.nike.ntc&hl=id" className="app-badge">Nike Training Club</a>
                        </div>
                    </div>
                </div>

                <div className="footer__divider"></div>

                <div className="footer__bottom">
                    <div className="footer__copyright">
                        <span> © 2026 Nike, Inc. All rights reserved</span>
                    </div>

                    <div className="footer__credits">
                        <span>Made by <span className="credits__name">Cheryl Faith</span></span>
                        <div className="footer__legal">
                            <a href="#">Privacy Policy</a>
                            <img className='ps' src="https://static.vecteezy.com/system/resources/thumbnails/012/871/364/small/google-play-store-download-button-in-white-colors-download-on-the-google-play-store-free-png.png" />
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}