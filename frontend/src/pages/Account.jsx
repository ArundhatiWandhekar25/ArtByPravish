import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { Mail, Lock, User as UserIcon, ArrowRight } from 'lucide-react';
import { userAPI } from '../services/api';

const Account = () => {
    const navigate = useNavigate();
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        // Clear error when user types
        if (error) setError(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            if (isLogin) {
                // Login API call
                const user = await userAPI.login({
                    email: formData.email,
                    password: formData.password
                });

                // Save user to localStorage (simple session management)
                localStorage.setItem('user', JSON.stringify(user));

                // Notify Navbar to update
                window.dispatchEvent(new Event('auth-change'));

                // Redirect to home
                navigate('/');
            } else {
                // Register API call
                await userAPI.register({
                    fullName: formData.fullName,
                    email: formData.email,
                    password: formData.password
                });

                // Auto login after register or ask to login? 
                // Let's ask to login for now or auto-switch to login tab
                setIsLogin(true);
                setError('Account created successfully! Please log in.');
                // Clear form
                setFormData({ fullName: '', email: '', password: '' });
            }
        } catch (err) {
            setError(err.message || 'Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="account-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Navbar />

            <main style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '4rem 1rem',
                backgroundColor: '#f8fafc'
            }}>
                <div style={{
                    backgroundColor: 'white',
                    padding: '2.5rem',
                    borderRadius: '1.5rem',
                    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                    width: '100%',
                    maxWidth: '450px'
                }}>
                    <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                        <h1 style={{
                            fontSize: '2rem',
                            fontWeight: 'bold',
                            color: '#1e293b',
                            marginBottom: '0.5rem'
                        }}>
                            {isLogin ? 'Welcome Back' : 'Create Account'}
                        </h1>
                        <p style={{ color: '#64748b' }}>
                            {isLogin ? 'Please enter your details to sign in' : 'Join us to start collecting art'}
                        </p>
                    </div>

                    {/* Toggle Buttons */}
                    <div style={{
                        display: 'flex',
                        backgroundColor: '#f1f5f9',
                        padding: '0.25rem',
                        borderRadius: '0.75rem',
                        marginBottom: '2rem'
                    }}>
                        <button
                            onClick={() => { setIsLogin(true); setError(null); }}
                            style={{
                                flex: 1,
                                padding: '0.75rem',
                                borderRadius: '0.5rem',
                                border: 'none',
                                cursor: 'pointer',
                                fontWeight: '600',
                                backgroundColor: isLogin ? 'white' : 'transparent',
                                color: isLogin ? '#1e293b' : '#64748b',
                                boxShadow: isLogin ? '0 1px 3px 0 rgba(0, 0, 0, 0.1)' : 'none',
                                transition: 'all 0.2s'
                            }}
                        >
                            Login
                        </button>
                        <button
                            onClick={() => { setIsLogin(false); setError(null); }}
                            style={{
                                flex: 1,
                                padding: '0.75rem',
                                borderRadius: '0.5rem',
                                border: 'none',
                                cursor: 'pointer',
                                fontWeight: '600',
                                backgroundColor: !isLogin ? 'white' : 'transparent',
                                color: !isLogin ? '#1e293b' : '#64748b',
                                boxShadow: !isLogin ? '0 1px 3px 0 rgba(0, 0, 0, 0.1)' : 'none',
                                transition: 'all 0.2s'
                            }}
                        >
                            Register
                        </button>
                    </div>

                    {error && (
                        <div style={{
                            padding: '1rem',
                            borderRadius: '0.5rem',
                            backgroundColor: error.includes('success') ? '#dcfce7' : '#fee2e2',
                            color: error.includes('success') ? '#166534' : '#ef4444',
                            marginBottom: '1.5rem',
                            textAlign: 'center',
                            fontSize: '0.875rem'
                        }}>
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                        {!isLogin && (
                            <div style={{ position: 'relative' }}>
                                <UserIcon size={20} style={{
                                    position: 'absolute',
                                    left: '1rem',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    color: '#94a3b8'
                                }} />
                                <input
                                    type="text"
                                    name="fullName"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    placeholder="Full Name"
                                    required={!isLogin}
                                    style={{
                                        width: '100%',
                                        padding: '0.875rem 1rem 0.875rem 3rem',
                                        borderRadius: '0.75rem',
                                        border: '1px solid #e2e8f0',
                                        outline: 'none',
                                        fontSize: '1rem',
                                        transition: 'border-color 0.2s'
                                    }}
                                    onFocus={(e) => e.target.style.borderColor = '#667eea'}
                                    onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                                />
                            </div>
                        )}

                        <div style={{ position: 'relative' }}>
                            <Mail size={20} style={{
                                position: 'absolute',
                                left: '1rem',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                color: '#94a3b8'
                            }} />
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Email Address"
                                required
                                style={{
                                    width: '100%',
                                    padding: '0.875rem 1rem 0.875rem 3rem',
                                    borderRadius: '0.75rem',
                                    border: '1px solid #e2e8f0',
                                    outline: 'none',
                                    fontSize: '1rem',
                                    transition: 'border-color 0.2s'
                                }}
                                onFocus={(e) => e.target.style.borderColor = '#667eea'}
                                onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                            />
                        </div>

                        <div style={{ position: 'relative' }}>
                            <Lock size={20} style={{
                                position: 'absolute',
                                left: '1rem',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                color: '#94a3b8'
                            }} />
                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Password"
                                required
                                style={{
                                    width: '100%',
                                    padding: '0.875rem 1rem 0.875rem 3rem',
                                    borderRadius: '0.75rem',
                                    border: '1px solid #e2e8f0',
                                    outline: 'none',
                                    fontSize: '1rem',
                                    transition: 'border-color 0.2s'
                                }}
                                onFocus={(e) => e.target.style.borderColor = '#667eea'}
                                onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                            />
                        </div>

                        {isLogin && (
                            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                                <a href="#" style={{ fontSize: '0.875rem', color: '#667eea', fontWeight: '500' }}>
                                    Forgot Password?
                                </a>
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '0.5rem',
                                padding: '1rem',
                                backgroundColor: loading ? '#94a3b8' : '#667eea',
                                color: 'white',
                                borderRadius: '0.75rem',
                                border: 'none',
                                fontSize: '1rem',
                                fontWeight: '600',
                                cursor: loading ? 'not-allowed' : 'pointer',
                                transition: 'background-color 0.2s',
                                marginTop: '0.5rem'
                            }}
                            onMouseEnter={(e) => !loading && (e.currentTarget.style.backgroundColor = '#5568d3')}
                            onMouseLeave={(e) => !loading && (e.currentTarget.style.backgroundColor = '#667eea')}
                        >
                            {loading ? 'Please wait...' : (isLogin ? 'Sign In' : 'Create Account')}
                            {!loading && <ArrowRight size={20} />}
                        </button>
                    </form>

                    <div style={{ marginTop: '2rem', textAlign: 'center' }}>
                        <p style={{ color: '#64748b', fontSize: '0.875rem' }}>
                            {isLogin ? "Don't have an account? " : "Already have an account? "}
                            <button
                                onClick={() => { setIsLogin(!isLogin); setError(null); }}
                                style={{
                                    color: '#667eea',
                                    fontWeight: '600',
                                    background: 'none',
                                    border: 'none',
                                    cursor: 'pointer'
                                }}
                            >
                                {isLogin ? 'Sign up' : 'Log in'}
                            </button>
                        </p>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Account;
