import React from 'react';
import { Search, ShoppingCart, User, Menu } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav style={{
            backgroundColor: 'var(--card-bg)',
            borderBottom: '1px solid var(--border-color)',
            position: 'sticky',
            top: 0,
            zIndex: 50,
            padding: '1rem 0'
        }}>
            <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

                {/* Logo */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <Link to="/" style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary-color)' }}>
                        ArtByPravish <span style={{ color: 'var(--text-main)' }}></span>
                    </Link>
                </div>

                {/* Search Bar - Hidden on mobile could be an option, but keeping simple for now */}
                <div style={{ flex: 1, maxWidth: '500px', margin: '0 2rem', position: 'relative', display: 'none', '@media (min-width: 768px)': { display: 'block' } }}>
                    <div className="search-wrapper" style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                        <input
                            type="text"
                            placeholder="Search for products, brands and more"
                            style={{
                                width: '100%',
                                padding: '0.75rem 1rem 0.75rem 2.5rem',
                                borderRadius: '0.5rem',
                                border: '1px solid var(--border-color)',
                                backgroundColor: '#f1f5f9',
                                outline: 'none'
                            }}
                        />
                        <Search size={18} style={{ position: 'absolute', left: '0.75rem', color: 'var(--text-muted)' }} />
                    </div>
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    <button style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '500' }}>
                        <User size={20} />
                        <span style={{ display: 'none', '@media (min-width: 640px)': { display: 'block' } }}>Login</span>
                    </button>
                    <button style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '500' }}>
                        <ShoppingCart size={20} />
                        <span style={{ display: 'none', '@media (min-width: 640px)': { display: 'block' } }}>Cart</span>
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
