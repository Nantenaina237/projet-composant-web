import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Check, X, AlertCircle, Lock, User, Eye, EyeOff } from 'lucide-react';
import './Login.css';

const MyLogin = () => {
    const [formData, setFormData] = useState({
        login: '',
        password: ''
    });
    const [errors, setErrors] = useState({});
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const validateForm = () => {
        const newErrors = {};
        
        // Verifier si le champs de your name est vide
        if (!formData.login.trim()) {
            newErrors.login = 'Login is required';
        } else if (formData.login.length < 3) {
            newErrors.login = 'Login must be at least 3 characters';
        } else if (formData.login !== 'nantenaina') {
            newErrors.login = 'Username or password is incorrect';
        }
        
        // Verifier si le champs de password est vide 
        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        } else if (formData.password !== 'nantenaina1234') {
            newErrors.password = 'Username or password is incorrect';
        }
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        if (validateForm()) {
            // Simulate successful login
            console.log('Login successful:', formData);
            navigate('/index'); // Redirect to dashboard or home page
        }
        
        setIsLoading(false);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        
        // Clear error when user types
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    return (
        <div className="login-container">
            {/* Background shapes */}
            <div className="floating-shape shape-1"></div>
            <div className="floating-shape shape-2"></div>
            <div className="floating-shape shape-3"></div>
            
            <div className="login-card">
                {/* Left side - Branding */}
                <div className="login-left">
                    <div className="brand-logo">
                        Tempus<span>Donum</span>
                    </div>
                    <h2 className="welcome-text">Welcome To WEB COMPOSANT !</h2>
                    <p className="welcome-subtext">
                        Sign in to access your personalized dashboard and continue your journey with us.
                    </p>
                    
                    <ul className="feature-list">
                        <li>
                            <div className="feature-icon">
                                <Check size={16} />
                            </div>
                            Secure & reliable authentication
                        </li>
                        <li>
                            <div className="feature-icon">
                                <Check size={16} />
                            </div>
                            Access to all your data
                        </li>
                        <li>
                            <div className="feature-icon">
                                <Check size={16} />
                            </div>
                            Personalized interface
                        </li>
                        <li>
                            <div className="feature-icon">
                                <Check size={16} />
                            </div>
                            24/7 customer support
                        </li>
                    </ul>
                </div>
                
                {/* Right side - Login form */}
                <div className="login-right">
                    <div className="form-header">
                        <h2 className="login-title">Sign In</h2>
                        <p className="login-subtitle">Enter your credentials to access your account</p>
                    </div>
                    
                    <form onSubmit={handleSubmit} className="login-form">
                        {/* Username Field */}
                        <div className="form-group">
                            <div className="input-container">
                                <div className="input-icon">
                                    <User size={18} />
                                </div>
                                <input
                                    type="text"
                                    name="login"
                                    value={formData.login}
                                    onChange={handleChange}
                                    placeholder="Your username"
                                    className={`form-input ${errors.login ? 'error' : ''} ${formData.login && !errors.login ? 'success' : ''}`}
                                    disabled={isLoading}
                                />
                                {errors.login && (
                                    <div className="input-status error">
                                        <AlertCircle size={16} />
                                    </div>
                                )}
                                {formData.login && !errors.login && (
                                    <div className="input-status success">
                                        <Check size={16} />
                                    </div>
                                )}
                            </div>
                            {errors.login && <div className="error-message">{errors.login}</div>}
                        </div>
                        
                        {/* Password Field */}
                        <div className="form-group">
                            <div className="input-container">
                                <div className="input-icon">
                                    <Lock size={18} />
                                </div>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Your password"
                                    className={`form-input ${errors.password ? 'error' : ''} ${formData.password && !errors.password ? 'success' : ''}`}
                                    disabled={isLoading}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="password-toggle"
                                    disabled={isLoading}
                                >
                                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                                {errors.password && (
                                    <div className="input-status error">
                                        <AlertCircle size={16} />
                                    </div>
                                )}
                                {formData.password && !errors.password && (
                                    <div className="input-status success">
                                        <Check size={16} />
                                    </div>
                                )}
                            </div>
                            {errors.password && <div className="error-message">{errors.password}</div>}
                        </div>
                        
                        {/* Remember Me & Forgot Password */}
                        <div className="form-options">
                            <div className="remember-me">
                                <input
                                    type="checkbox"
                                    id="remember"
                                    checked={rememberMe}
                                    onChange={() => setRememberMe(!rememberMe)}
                                    className="checkbox"
                                    disabled={isLoading}
                                />
                                <label htmlFor="remember">Remember me</label>
                            </div>
                            <Link to="/forgot-password" className="forgot-password">
                                Forgot password?
                            </Link>
                        </div>
                        
                        {/* Submit Button */}
                        <button
                            type="submit"
                            className={`login-button ${isLoading ? 'loading' : ''}`}
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <div className="button-loader">
                                    <div className="spinner"></div>
                                    Signing in...
                                </div>
                            ) : (
                                'Sign In'
                            )}
                        </button>
                    </form>
                    
                    {/* Social Login Options */}
                    <div className="social-login">
                        <div className="divider">
                            <span>Or continue with</span>
                        </div>
                        <div className="social-buttons">
                            <button type="button" className="social-button google">
                                <svg width="18" height="18" viewBox="0 0 24 24">
                                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                                </svg>
                                Google
                            </button>
                            <button type="button" className="social-button github">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                                </svg>
                                GitHub
                            </button>
                        </div>
                    </div>
                    
                    {/* Sign Up Link */}
                    <div className="signup-link">
                        Don't have an account? <Link to="/signup">Sign up</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MyLogin;