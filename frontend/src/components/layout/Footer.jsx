import React from 'react';
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin, Star } from 'lucide-react';

const Footer = () => {
    const customerReviews = [
        {
            id: 1,
            name: "Priya Sharma",
            rating: 5,
            comment: "Absolutely stunning artwork! The quality exceeded my expectations."
        },
        {
            id: 2,
            name: "Rahul Verma",
            rating: 5,
            comment: "Beautiful pieces and excellent customer service. Highly recommend!"
        },
        {
            id: 3,
            name: "Ananya Patel",
            rating: 5,
            comment: "The attention to detail is incredible. Worth every penny!"
        }
    ];

    return (
        <footer style={{
            backgroundColor: '#1e293b',
            color: '#e2e8f0',
            marginTop: '4rem'
        }}>
            {/* Customer Reviews Section */}
            <div style={{
                backgroundColor: '#334155',
                padding: '3rem 0',
                borderBottom: '1px solid #475569'
            }}>
                <div className="container">
                    <h3 style={{
                        fontSize: '1.75rem',
                        fontWeight: 'bold',
                        marginBottom: '2rem',
                        textAlign: 'center',
                        color: '#fff'
                    }}>
                        What Our Customers Say
                    </h3>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: '2rem'
                    }}>
                        {customerReviews.map((review) => (
                            <div
                                key={review.id}
                                style={{
                                    backgroundColor: '#1e293b',
                                    padding: '1.5rem',
                                    borderRadius: '0.75rem',
                                    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.2)',
                                    border: '1px solid #475569'
                                }}
                            >
                                <div style={{
                                    display: 'flex',
                                    gap: '0.25rem',
                                    marginBottom: '1rem'
                                }}>
                                    {[...Array(review.rating)].map((_, i) => (
                                        <Star
                                            key={i}
                                            size={18}
                                            fill="#fbbf24"
                                            color="#fbbf24"
                                        />
                                    ))}
                                </div>
                                <p style={{
                                    fontSize: '0.95rem',
                                    lineHeight: '1.6',
                                    marginBottom: '1rem',
                                    color: '#cbd5e1'
                                }}>
                                    "{review.comment}"
                                </p>
                                <p style={{
                                    fontWeight: '600',
                                    color: '#f1f5f9'
                                }}>
                                    - {review.name}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Main Footer Content */}
            <div className="container" style={{
                padding: '3rem 0',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '3rem'
            }}>
                {/* About Section */}
                <div>
                    <h4 style={{
                        fontSize: '1.25rem',
                        fontWeight: 'bold',
                        marginBottom: '1.5rem',
                        color: '#fff'
                    }}>
                        ArtByPravish
                    </h4>
                    <p style={{
                        fontSize: '0.95rem',
                        lineHeight: '1.7',
                        color: '#cbd5e1',
                        marginBottom: '1.5rem'
                    }}>
                        Your destination for exquisite handcrafted artworks.
                        We bring beauty and inspiration to your space with our
                        exclusive collection of artistic masterpieces.
                    </p>
                    <div style={{
                        display: 'flex',
                        gap: '1rem'
                    }}>
                        <a
                            href="https://facebook.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                width: '40px',
                                height: '40px',
                                borderRadius: '50%',
                                backgroundColor: '#475569',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                transition: 'all 0.3s ease',
                                cursor: 'pointer'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = '#3b5998';
                                e.currentTarget.style.transform = 'translateY(-3px)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = '#475569';
                                e.currentTarget.style.transform = 'translateY(0)';
                            }}
                        >
                            <Facebook size={20} color="#fff" />
                        </a>
                        <a
                            href="https://instagram.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                width: '40px',
                                height: '40px',
                                borderRadius: '50%',
                                backgroundColor: '#475569',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                transition: 'all 0.3s ease',
                                cursor: 'pointer'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = '#E1306C';
                                e.currentTarget.style.transform = 'translateY(-3px)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = '#475569';
                                e.currentTarget.style.transform = 'translateY(0)';
                            }}
                        >
                            <Instagram size={20} color="#fff" />
                        </a>
                        <a
                            href="https://twitter.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                width: '40px',
                                height: '40px',
                                borderRadius: '50%',
                                backgroundColor: '#475569',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                transition: 'all 0.3s ease',
                                cursor: 'pointer'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = '#1DA1F2';
                                e.currentTarget.style.transform = 'translateY(-3px)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = '#475569';
                                e.currentTarget.style.transform = 'translateY(0)';
                            }}
                        >
                            <Twitter size={20} color="#fff" />
                        </a>
                        <a
                            href="https://youtube.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                width: '40px',
                                height: '40px',
                                borderRadius: '50%',
                                backgroundColor: '#475569',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                transition: 'all 0.3s ease',
                                cursor: 'pointer'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = '#FF0000';
                                e.currentTarget.style.transform = 'translateY(-3px)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = '#475569';
                                e.currentTarget.style.transform = 'translateY(0)';
                            }}
                        >
                            <Youtube size={20} color="#fff" />
                        </a>
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h4 style={{
                        fontSize: '1.25rem',
                        fontWeight: 'bold',
                        marginBottom: '1.5rem',
                        color: '#fff'
                    }}>
                        Quick Links
                    </h4>
                    <ul style={{
                        listStyle: 'none',
                        padding: 0,
                        margin: 0
                    }}>
                        {['About Us', 'Our Collection', 'Artists', 'Blog', 'FAQs'].map((link) => (
                            <li key={link} style={{ marginBottom: '0.75rem' }}>
                                <a
                                    href="#"
                                    style={{
                                        color: '#cbd5e1',
                                        textDecoration: 'none',
                                        fontSize: '0.95rem',
                                        transition: 'color 0.3s ease'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.color = '#667eea';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.color = '#cbd5e1';
                                    }}
                                >
                                    {link}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Legal */}
                <div>
                    <h4 style={{
                        fontSize: '1.25rem',
                        fontWeight: 'bold',
                        marginBottom: '1.5rem',
                        color: '#fff'
                    }}>
                        Legal
                    </h4>
                    <ul style={{
                        listStyle: 'none',
                        padding: 0,
                        margin: 0
                    }}>
                        {[
                            'Terms & Conditions',
                            'Privacy Policy',
                            'Shipping Policy',
                            'Return & Refund',
                            'Cookie Policy'
                        ].map((link) => (
                            <li key={link} style={{ marginBottom: '0.75rem' }}>
                                <a
                                    href="#"
                                    style={{
                                        color: '#cbd5e1',
                                        textDecoration: 'none',
                                        fontSize: '0.95rem',
                                        transition: 'color 0.3s ease'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.color = '#667eea';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.color = '#cbd5e1';
                                    }}
                                >
                                    {link}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Contact Us */}
                <div>
                    <h4 style={{
                        fontSize: '1.25rem',
                        fontWeight: 'bold',
                        marginBottom: '1.5rem',
                        color: '#fff'
                    }}>
                        Contact Us
                    </h4>
                    <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '1rem'
                    }}>
                        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                            <MapPin size={20} color="#667eea" style={{ flexShrink: 0, marginTop: '0.25rem' }} />
                            <p style={{
                                fontSize: '0.95rem',
                                color: '#cbd5e1',
                                margin: 0,
                                lineHeight: '1.6'
                            }}>
                                123 Art Street, Creative District,<br />
                                Mumbai, Maharashtra 400001
                            </p>
                        </div>
                        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                            <Phone size={20} color="#667eea" style={{ flexShrink: 0 }} />
                            <a
                                href="tel:+919876543210"
                                style={{
                                    fontSize: '0.95rem',
                                    color: '#cbd5e1',
                                    textDecoration: 'none',
                                    transition: 'color 0.3s ease'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.color = '#667eea';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.color = '#cbd5e1';
                                }}
                            >
                                +91 98765 43210
                            </a>
                        </div>
                        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                            <Mail size={20} color="#667eea" style={{ flexShrink: 0 }} />
                            <a
                                href="mailto:contact@artbypravish.com"
                                style={{
                                    fontSize: '0.95rem',
                                    color: '#cbd5e1',
                                    textDecoration: 'none',
                                    transition: 'color 0.3s ease'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.color = '#667eea';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.color = '#cbd5e1';
                                }}
                            >
                                contact@artbypravish.com
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div style={{
                borderTop: '1px solid #475569',
                padding: '1.5rem 0',
                backgroundColor: '#0f172a'
            }}>
                <div className="container" style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '1rem'
                }}>
                    <p style={{
                        fontSize: '0.9rem',
                        color: '#94a3b8',
                        margin: 0
                    }}>
                        © 2026 ArtByPravish. All rights reserved.
                    </p>
                    <p style={{
                        fontSize: '0.9rem',
                        color: '#94a3b8',
                        margin: 0
                    }}>
                        Made with ❤️ for Art Lovers
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
