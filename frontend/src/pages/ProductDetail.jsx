import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { ArrowLeft, ShoppingCart, Heart, Share2 } from 'lucide-react';
import { productAPI, cartAPI, wishlistAPI } from '../services/api';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [actionLoading, setActionLoading] = useState(false);
    const [message, setMessage] = useState(null); // Success/Error message

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                setLoading(true);
                const data = await productAPI.getProductById(id);
                setProduct(data);
            } catch (err) {
                setError('Failed to load product details.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchProduct();
        }
    }, [id]);

    const getUser = () => {
        const storedUser = localStorage.getItem('user');
        return storedUser ? JSON.parse(storedUser) : null;
    };

    const handleAddToCart = async () => {
        const user = getUser();
        if (!user) {
            navigate('/account');
            return;
        }

        try {
            setActionLoading(true);
            await cartAPI.addToCart(user.id, product.id);
            setMessage({ type: 'success', text: 'Added to cart!' });
            setTimeout(() => setMessage(null), 3000);
        } catch (err) {
            setMessage({ type: 'error', text: 'Failed to add to cart.' });
        } finally {
            setActionLoading(false);
        }
    };

    const handleToggleWishlist = async () => {
        const user = getUser();
        if (!user) {
            navigate('/account');
            return;
        }

        try {
            setActionLoading(true);
            const result = await wishlistAPI.toggleWishlist(user.id, product.id);
            const text = result.added ? 'Added to wishlist!' : 'Removed from wishlist!';
            setMessage({ type: 'success', text });
            setTimeout(() => setMessage(null), 3000);
        } catch (err) {
            setMessage({ type: 'error', text: 'Failed to update wishlist.' });
        } finally {
            setActionLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="product-detail-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
                <Navbar />
                <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <div className="loading">Loading details...</div>
                </div>
                <Footer />
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className="product-detail-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
                <Navbar />
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '1rem' }}>
                    <h2 style={{ fontSize: '1.5rem', color: '#64748b' }}>Product not found</h2>
                    <button
                        onClick={() => navigate('/')}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            padding: '0.75rem 1.5rem',
                            backgroundColor: '#667eea',
                            color: 'white',
                            borderRadius: '0.5rem',
                            border: 'none',
                            cursor: 'pointer'
                        }}
                    >
                        <ArrowLeft size={20} /> Back to Home
                    </button>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div className="product-detail-container">
            <Navbar />

            <main className="container" style={{ padding: '2rem 1rem', marginTop: '4rem', minHeight: '80vh' }}>

                {/* Feedback Message */}
                {message && (
                    <div style={{
                        position: 'fixed',
                        top: '5rem',
                        right: '2rem',
                        padding: '1rem 2rem',
                        borderRadius: '0.5rem',
                        backgroundColor: message.type === 'success' ? '#10b981' : '#ef4444',
                        color: 'white',
                        fontWeight: '600',
                        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                        zIndex: 100,
                        animation: 'fadeIn 0.3s ease'
                    }}>
                        {message.text}
                    </div>
                )}

                <button
                    onClick={() => navigate('/')}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        marginBottom: '2rem',
                        background: 'none',
                        border: 'none',
                        color: '#64748b',
                        cursor: 'pointer',
                        fontSize: '1rem',
                        fontWeight: '500'
                    }}
                >
                    <ArrowLeft size={20} /> Back to Gallery
                </button>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '4rem',
                    alignItems: 'start'
                }}>
                    {/* Left Column - Image */}
                    <div style={{
                        borderRadius: '1rem',
                        overflow: 'hidden',
                        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                        backgroundColor: '#f8fafc'
                    }}>
                        <img
                            src={product.imageUrl}
                            alt={product.name}
                            style={{
                                width: '100%',
                                height: 'auto',
                                display: 'block',
                                objectFit: 'cover'
                            }}
                        />
                    </div>

                    {/* Right Column - Details */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div>
                            <span style={{
                                display: 'inline-block',
                                padding: '0.25rem 0.75rem',
                                backgroundColor: '#e0e7ff',
                                color: '#4338ca',
                                borderRadius: '9999px',
                                fontSize: '0.875rem',
                                fontWeight: '600',
                                marginBottom: '1rem'
                            }}>
                                {product.category}
                            </span>
                            <h1 style={{
                                fontSize: '2.5rem',
                                fontWeight: 'bold',
                                color: '#1e293b',
                                marginBottom: '0.5rem',
                                lineHeight: '1.2'
                            }}>
                                {product.name}
                            </h1>
                            <p style={{
                                fontSize: '1.1rem',
                                color: '#64748b',
                                marginBottom: '2rem'
                            }}>
                                Created by <span style={{ color: '#667eea', fontWeight: '600' }}>{product.artist}</span>
                            </p>
                        </div>

                        <div style={{
                            padding: '2rem',
                            backgroundColor: 'white',
                            borderRadius: '1rem',
                            border: '1px solid #e2e8f0',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '1.5rem'
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ fontSize: '1.1rem', color: '#64748b' }}>Price</span>
                                <span style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1e293b' }}>
                                    ₹{product.price.toLocaleString()}
                                </span>
                            </div>

                            <button
                                onClick={handleAddToCart}
                                disabled={actionLoading}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '0.75rem',
                                    width: '100%',
                                    padding: '1rem',
                                    backgroundColor: '#667eea',
                                    color: 'white',
                                    borderRadius: '0.75rem',
                                    border: 'none',
                                    fontSize: '1.1rem',
                                    fontWeight: '600',
                                    cursor: actionLoading ? 'not-allowed' : 'pointer',
                                    transition: 'background-color 0.2s',
                                    opacity: actionLoading ? 0.7 : 1
                                }}
                            >
                                <ShoppingCart size={24} />
                                Add to Cart
                            </button>

                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <button
                                    onClick={handleToggleWishlist}
                                    disabled={actionLoading}
                                    style={{
                                        flex: 1,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: '0.5rem',
                                        padding: '0.75rem',
                                        backgroundColor: 'white',
                                        border: '1px solid #e2e8f0',
                                        borderRadius: '0.5rem',
                                        color: '#64748b',
                                        cursor: 'pointer',
                                        fontWeight: '500'
                                    }}
                                >
                                    <Heart size={20} /> Save
                                </button>
                                <button style={{
                                    flex: 1,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '0.5rem',
                                    padding: '0.75rem',
                                    backgroundColor: 'white',
                                    border: '1px solid #e2e8f0',
                                    borderRadius: '0.5rem',
                                    color: '#64748b',
                                    cursor: 'pointer',
                                    fontWeight: '500'
                                }}>
                                    <Share2 size={20} /> Share
                                </button>
                            </div>
                        </div>

                        <div>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#1e293b', marginBottom: '1rem' }}>
                                About the Artwork
                            </h3>
                            <p style={{ fontSize: '1rem', lineHeight: '1.7', color: '#475569' }}>
                                {product.description}
                            </p>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default ProductDetail;
