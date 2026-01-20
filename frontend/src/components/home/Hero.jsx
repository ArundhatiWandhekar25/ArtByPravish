import React from 'react';

const Hero = () => {
    // Placeholder for carousel logic
    return (
        <div style={{ backgroundColor: '#e0e7ff', padding: '4rem 0' }}>
            <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                <h1 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '1rem', color: '#1e3a8a' }}>
                    Discover the Antarpath
                </h1>
                <p style={{ fontSize: '1.25rem', maxWidth: '600px', marginBottom: '2rem', color: '#334155' }}>
                    Premium products curated for your lifestyle. Experience the difference today.
                </p>
                <button className="btn btn-primary" style={{ padding: '0.75rem 2rem', fontSize: '1.125rem' }}>
                    Explore Collection
                </button>
            </div>
        </div>
    );
};

export default Hero;
