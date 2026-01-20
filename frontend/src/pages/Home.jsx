import React from 'react';
import Navbar from '../components/layout/Navbar';
import Hero from '../components/home/Hero';

const Home = () => {
    return (
        <div className="home-container">
            <Navbar />
            <Hero />
            <main className="container" style={{ marginTop: '2rem' }}>
                <section className="categories-section" style={{ marginBottom: '3rem' }}>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>Shop By Category</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1.5rem' }}>
                        {['Electronics', 'Fashion', 'Home & Furniture', 'Antarpath Special', 'Beauty', 'Toys'].map((cat) => (
                            <div key={cat} style={{
                                padding: '2rem',
                                backgroundColor: 'white',
                                borderRadius: '0.5rem',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                boxShadow: 'var(--shadow-sm)',
                                cursor: 'pointer',
                                fontWeight: '500'
                            }}>
                                {cat}
                            </div>
                        ))}
                    </div>
                </section>

                <section className="about-section" style={{ textAlign: 'center', margin: '4rem 0' }}>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>ArtByPravish</h2>
                    <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
                        Discover our exclusive collection of hand-picked artistic masterpieces.
                        Explore our categories to find the perfect piece for you.
                    </p>
                </section>
            </main>
        </div>
    );
};

export default Home;
