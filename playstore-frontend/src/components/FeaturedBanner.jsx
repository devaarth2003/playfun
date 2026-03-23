import React from 'react';

const FeaturedBanner = () => {
    return (
        <section className="featured-banner">
            <div className="banner-overlay"></div>
            <div className="banner-content">
                <span className="badge">FEATURED</span>
                <h2>Cyber Odyssey 2077</h2>
                <p>Experience the definitive sci-fi RPG with breathtaking visuals, deep customization, and endless exploration. Available now on all platforms.</p>
                <div className="banner-actions">
                    <button className="btn btn-primary">Play Now - $49.99</button>
                    <button className="btn btn-secondary">+ Wishlist</button>
                </div>
            </div>
        </section>
    );
};

export default FeaturedBanner;
