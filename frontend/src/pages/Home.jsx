import React from 'react';
import Navbar from '../components/layout/Navbar';
import Hero from '../components/home/Hero';
import Footer from '../components/layout/Footer';
import { Palette, Brush, Image, Sparkles } from 'lucide-react';

// Dummy product data
const dummyProducts = [
    {
        id: 1,
        name: "Sunset Dreams",
        artist: "Pravish Kumar",
        price: 12999,
        category: "Oil Painting",
        image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=500&h=500&fit=crop",
        description: "A vibrant oil painting capturing the essence of a golden sunset"
    },
    {
        id: 2,
        name: "Abstract Emotions",
        artist: "Pravish Kumar",
        price: 8999,
        category: "Acrylic Painting",
        image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=500&h=500&fit=crop",
        description: "Bold strokes and vivid colors expressing raw emotions"
    },
    {
        id: 3,
        name: "Serene Landscape",
        artist: "Pravish Kumar",
        price: 15999,
        category: "Watercolor",
        image: "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=500&h=500&fit=crop",
        description: "Peaceful countryside scene in delicate watercolors"
    },
    {
        id: 4,
        name: "Urban Poetry",
        artist: "Pravish Kumar",
        price: 10999,
        category: "Mixed Media",
        image: "https://images.unsplash.com/photo-1549887534-1541e9326642?w=500&h=500&fit=crop",
        description: "Contemporary urban art with mixed media techniques"
    },
    {
        id: 5,
        name: "Floral Symphony",
        artist: "Pravish Kumar",
        price: 9999,
        category: "Oil Painting",
        image: "https://images.unsplash.com/photo-1578926288207-a90a5366759d?w=500&h=500&fit=crop",
        description: "Beautiful floral composition in rich oil colors"
    },
    {
        id: 6,
        name: "Mystic Mountains",
        artist: "Pravish Kumar",
        price: 13999,
        category: "Acrylic Painting",
        image: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=500&h=500&fit=crop",
        description: "Majestic mountain range with dramatic lighting"
    },
    {
        id: 7,
        name: "Ocean Whispers",
        artist: "Pravish Kumar",
        price: 11999,
        category: "Watercolor",
        image: "https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?w=500&h=500&fit=crop",
        description: "Tranquil ocean waves in soothing watercolor tones"
    },
    {
        id: 8,
        name: "Golden Hour",
        artist: "Pravish Kumar",
        price: 14999,
        category: "Oil Painting",
        image: "https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=500&h=500&fit=crop",
        description: "Captivating golden hour landscape with warm hues"
    }
];

const artCategories = [
    { name: 'Oil Paintings', icon: Palette, color: '#FF6B6B' },
    { name: 'Watercolors', icon: Brush, color: '#4ECDC4' },
    { name: 'Acrylic Art', icon: Sparkles, color: '#FFE66D' },
    { name: 'Mixed Media', icon: Image, color: '#A8E6CF' }
];

const Home = () => {
    return (
        <div className="home-container">
            <Navbar />
            <Hero />

            <main className="container" style={{ marginTop: '2rem', paddingBottom: '4rem' }}>
                {/* Art Categories Menu */}
                <section className="categories-section" style={{ marginBottom: '3rem' }}>
                    <h2 style={{
                        fontSize: '2rem',
                        fontWeight: 'bold',
                        marginBottom: '2rem',
                        textAlign: 'center',
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text'
                    }}>
                        Explore Art Categories
                    </h2>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                        gap: '1.5rem'
                    }}>
                        {artCategories.map((category) => {
                            const IconComponent = category.icon;
                            return (
                                <div
                                    key={category.name}
                                    style={{
                                        padding: '2rem',
                                        backgroundColor: 'white',
                                        borderRadius: '1rem',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: '1rem',
                                        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                                        cursor: 'pointer',
                                        transition: 'all 0.3s ease',
                                        border: '2px solid transparent'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.transform = 'translateY(-8px)';
                                        e.currentTarget.style.boxShadow = '0 12px 24px rgba(0, 0, 0, 0.15)';
                                        e.currentTarget.style.borderColor = category.color;
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.transform = 'translateY(0)';
                                        e.currentTarget.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
                                        e.currentTarget.style.borderColor = 'transparent';
                                    }}
                                >
                                    <div style={{
                                        width: '60px',
                                        height: '60px',
                                        borderRadius: '50%',
                                        backgroundColor: category.color + '20',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}>
                                        <IconComponent size={30} color={category.color} />
                                    </div>
                                    <span style={{ fontWeight: '600', fontSize: '1.1rem' }}>
                                        {category.name}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </section>

                {/* Featured Products */}
                <section className="products-section" style={{ marginBottom: '3rem' }}>
                    <h2 style={{
                        fontSize: '2rem',
                        fontWeight: 'bold',
                        marginBottom: '2rem',
                        textAlign: 'center',
                        background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text'
                    }}>
                        Featured Artworks
                    </h2>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                        gap: '2rem'
                    }}>
                        {dummyProducts.map((product) => (
                            <div
                                key={product.id}
                                style={{
                                    backgroundColor: 'white',
                                    borderRadius: '1rem',
                                    overflow: 'hidden',
                                    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s ease'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-8px)';
                                    e.currentTarget.style.boxShadow = '0 12px 24px rgba(0, 0, 0, 0.2)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
                                }}
                            >
                                <div style={{
                                    width: '100%',
                                    height: '280px',
                                    backgroundColor: '#f1f5f9',
                                    position: 'relative',
                                    overflow: 'hidden'
                                }}>
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        style={{
                                            width: '100%',
                                            height: '100%',
                                            objectFit: 'cover'
                                        }}
                                    />
                                    <div style={{
                                        position: 'absolute',
                                        top: '1rem',
                                        right: '1rem',
                                        backgroundColor: 'rgba(255, 255, 255, 0.95)',
                                        padding: '0.5rem 1rem',
                                        borderRadius: '2rem',
                                        fontSize: '0.875rem',
                                        fontWeight: '600',
                                        color: '#667eea'
                                    }}>
                                        {product.category}
                                    </div>
                                </div>
                                <div style={{ padding: '1.5rem' }}>
                                    <h3 style={{
                                        fontSize: '1.25rem',
                                        fontWeight: 'bold',
                                        marginBottom: '0.5rem',
                                        color: '#1e293b'
                                    }}>
                                        {product.name}
                                    </h3>
                                    <p style={{
                                        fontSize: '0.875rem',
                                        color: '#64748b',
                                        marginBottom: '0.5rem'
                                    }}>
                                        by {product.artist}
                                    </p>
                                    <p style={{
                                        fontSize: '0.875rem',
                                        color: '#475569',
                                        marginBottom: '1rem',
                                        lineHeight: '1.5'
                                    }}>
                                        {product.description}
                                    </p>
                                    <div style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center'
                                    }}>
                                        <span style={{
                                            fontSize: '1.5rem',
                                            fontWeight: 'bold',
                                            color: '#667eea'
                                        }}>
                                            ₹{product.price.toLocaleString()}
                                        </span>
                                        <button style={{
                                            backgroundColor: '#667eea',
                                            color: 'white',
                                            padding: '0.75rem 1.5rem',
                                            borderRadius: '0.5rem',
                                            fontWeight: '600',
                                            border: 'none',
                                            cursor: 'pointer',
                                            transition: 'all 0.3s ease'
                                        }}
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.backgroundColor = '#5568d3';
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.backgroundColor = '#667eea';
                                            }}
                                        >
                                            View Details
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* About Section */}
                <section className="about-section" style={{
                    textAlign: 'center',
                    margin: '4rem 0',
                    padding: '3rem 2rem',
                    backgroundColor: 'white',
                    borderRadius: '1rem',
                    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                }}>
                    <h2 style={{
                        fontSize: '2rem',
                        fontWeight: 'bold',
                        marginBottom: '1rem',
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text'
                    }}>
                        Welcome to ArtByPravish
                    </h2>
                    <p style={{
                        color: '#64748b',
                        maxWidth: '700px',
                        margin: '0 auto',
                        fontSize: '1.1rem',
                        lineHeight: '1.8'
                    }}>
                        Discover our exclusive collection of hand-crafted artistic masterpieces.
                        Each piece is carefully created with passion and dedication to bring beauty
                        and inspiration to your space. Explore our diverse categories and find the
                        perfect artwork that speaks to your soul.
                    </p>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default Home;
