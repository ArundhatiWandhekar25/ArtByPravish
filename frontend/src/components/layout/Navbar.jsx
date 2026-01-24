import React from 'react';
import { Search, ShoppingCart, User, Menu, Heart } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
    const navigate = useNavigate();
    const [user, setUser] = React.useState(null);

    React.useEffect(() => {
        // Check if user is logged in
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }

        // Listen for storage changes (to update navbar when login/logout happens in other tabs or components)
        const handleStorageChange = () => {
            const updatedUser = localStorage.getItem('user');
            setUser(updatedUser ? JSON.parse(updatedUser) : null);
        };

        window.addEventListener('storage', handleStorageChange);

        // Custom event for same-tab updates
        window.addEventListener('auth-change', handleStorageChange);

        return () => {
            window.removeEventListener('storage', handleStorageChange);
            window.removeEventListener('auth-change', handleStorageChange);
        };
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('user');
        setUser(null);
        // Dispatch event so other components know (if needed)
        window.dispatchEvent(new Event('auth-change'));
        navigate('/');
    };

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
                    <button
                        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '500', background: 'none', border: 'none', cursor: 'pointer' }}
                    >
                        <Heart size={20} />
                        <span style={{ display: 'none', '@media (min-width: 640px)': { display: 'block' } }}>Wishlist</span>
                    </button>

                    {user ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <span style={{ fontWeight: '600', color: '#667eea', display: 'none', '@media (min-width: 768px)': { display: 'block' } }}>
                                Hi, {user.fullName ? user.fullName.split(' ')[0] : 'User'}
                            </span>
                            <button
                                onClick={handleLogout}
                                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '500', background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444' }}
                            >
                                <User size={20} />
                                <span style={{ display: 'none', '@media (min-width: 640px)': { display: 'block' } }}>Logout</span>
                            </button>
                        </div>
                    ) : (
                        <button
                            onClick={() => navigate('/account')}
                            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '500', background: 'none', border: 'none', cursor: 'pointer' }}
                        >
                            <User size={20} />
                            <span style={{ display: 'none', '@media (min-width: 640px)': { display: 'block' } }}>Login</span>
                        </button>
                    )}

                    <button style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '500', background: 'none', border: 'none', cursor: 'pointer' }}>
                        <ShoppingCart size={20} />
                        <span style={{ display: 'none', '@media (min-width: 640px)': { display: 'block' } }}>Cart</span>
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
