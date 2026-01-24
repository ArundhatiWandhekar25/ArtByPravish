import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Hero from '../components/home/Hero';
import Footer from '../components/layout/Footer';
import { Palette, Brush, Image, Sparkles } from 'lucide-react';
import { productAPI } from '../services/api';

const artCategories = [
    { name: 'Oil Paintings', icon: Palette, color: '#FF6B6B' },
    { name: 'Watercolors', icon: Brush, color: '#4ECDC4' },
    { name: 'Acrylic Art', icon: Sparkles, color: '#FFE66D' },
    { name: 'Mixed Media', icon: Image, color: '#A8E6CF' }
];

const Home = () => {
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch products from API when component mounts
    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const data = await productAPI.getAllProducts();
            setProducts(data);
            setError(null);
        } catch (err) {
            setError('Failed to load products. Please make sure the backend is running.');
            console.error('Error fetching products:', err);
        } finally {
            setLoading(false);
        }
    };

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

                    {/* Loading State */}
                    {loading && (
                        <div style={{
                            textAlign: 'center',
                            padding: '3rem',
                            fontSize: '1.2rem',
                            color: '#64748b'
                        }}>
                            Loading artworks...
                        </div>
                    )}

                    {/* Error State */}
                    {error && (
                        <div style={{
                            textAlign: 'center',
                            padding: '3rem',
                            backgroundColor: '#fee',
                            borderRadius: '1rem',
                            color: '#c33'
                        }}>
                            <p style={{ marginBottom: '1rem' }}>{error}</p>
                            <button
                                onClick={fetchProducts}
                                style={{
                                    backgroundColor: '#667eea',
                                    color: 'white',
                                    padding: '0.75rem 1.5rem',
                                    borderRadius: '0.5rem',
                                    border: 'none',
                                    cursor: 'pointer',
                                    fontWeight: '600'
                                }}
                            >
                                Retry
                            </button>
                        </div>
                    )}

                    {/* Products Grid */}
                    {!loading && !error && (
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                            gap: '2rem'
                        }}>
                            {products.map((product) => (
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
                                    onClick={() => navigate(`/product/${product.id}`)}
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
                                            src={product.imageUrl}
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
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    navigate(`/product/${product.id}`);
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
                    )}

                    {/* No Products Message */}
                    {!loading && !error && products.length === 0 && (
                        <div style={{
                            textAlign: 'center',
                            padding: '3rem',
                            fontSize: '1.2rem',
                            color: '#64748b'
                        }}>
                            No artworks found. Please add some products to the database.
                        </div>
                    )}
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
