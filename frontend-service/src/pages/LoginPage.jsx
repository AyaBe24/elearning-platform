import React, { useState } from 'react';
import Button from '../components/Button';
import Input from '../components/Input';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';
import './LoginPage.css';

const LoginPage = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const response = await authService.login(formData.email, formData.password);
            const user = authService.getCurrentUser();
            if (user && user.role === 'ADMIN') {
                navigate('/admin-dashboard');
            } else {
                navigate('/dashboard');
            }
        } catch (err) {
            setError('Invalid credentials. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    return (
        <div className="login-page flex-center">
            <div className="glass-panel login-card animate-fade-in">
                <h2 className="text-center mb-4">Welcome Back</h2>
                <p className="text-center text-muted mb-8">Sign in to continue your learning journey</p>

                {error && <div className="text-danger text-center mb-4 text-sm" style={{ color: '#ff4d4f' }}>{error}</div>}

                <form className="login-form" onSubmit={handleSubmit}>
                    <Input
                        id="email"
                        label="Email Address"
                        placeholder="john@example.com"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                    <Input
                        id="password"
                        label="Password"
                        placeholder="••••••••"
                        type="password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />

                    <div className="flex justify-between items-center mb-6 text-sm">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input type="checkbox" /> Remember me
                        </label>
                        <a href="#" className="text-primary hover:text-white transition">Forgot Password?</a>
                    </div>

                    <Button variant="primary" size="lg" className="w-full" disabled={loading}>
                        {loading ? 'Signing In...' : 'Sign In'}
                    </Button>
                </form>

                <div className="text-center mt-6 text-sm text-muted">
                    Don't have an account? <Link to="/register" className="text-primary hover:text-white">Register</Link>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
