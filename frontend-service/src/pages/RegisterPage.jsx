import React, { useState } from 'react';
import Button from '../components/Button';
import Input from '../components/Input';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';
// Reusing login styles for consistency
import './LoginPage.css';

const RegisterPage = () => {
    const navigate = useNavigate();
    const [role, setRole] = useState('student'); // 'student' or 'teacher'
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            if (role === 'student') {
                await authService.registerStudent({
                    fullName: formData.name,
                    email: formData.email,
                    password: formData.password
                });
            } else {
                await authService.registerTeacher({
                    fullName: formData.name,
                    email: formData.email,
                    password: formData.password,
                    speciality: formData.speciality || 'General' // Default or required?
                });
            }
            navigate('/login');
        } catch (err) {
            console.error('Registration Error:', err);
            console.error('Registration Error:', err);
            const message = err.response?.data?.message || err.response?.data?.error || err.message || 'Registration failed.';
            setError(typeof message === 'string' ? message : JSON.stringify(message));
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
                <h2 className="text-center mb-4">Create Account</h2>
                <p className="text-center text-muted mb-6">Join our community today</p>

                {/* Role Selection */}
                <div className="flex justify-center gap-4 mb-8">
                    <button
                        type="button"
                        className={`px-4 py-2 rounded-lg transition-all ${role === 'student' ? 'bg-primary text-white shadow-lg' : 'bg-transparent text-muted hover:text-white'}`}
                        onClick={() => setRole('student')}
                    >
                        Student
                    </button>
                    <button
                        type="button"
                        className={`px-4 py-2 rounded-lg transition-all ${role === 'teacher' ? 'bg-secondary text-white shadow-lg' : 'bg-transparent text-muted hover:text-white'}`}
                        onClick={() => setRole('teacher')}
                    >
                        Teacher
                    </button>
                </div>

                {error && <div className="text-danger text-center mb-4 text-sm" style={{ color: '#ff4d4f' }}>{error}</div>}

                <form className="login-form" onSubmit={handleSubmit}>
                    <Input
                        id="name"
                        label="Full Name"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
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

                    {role === 'teacher' && (
                        <Input
                            id="speciality"
                            label="Speciality"
                            placeholder="e.g. Computer Science"
                            value={formData.speciality || ''}
                            onChange={handleChange}
                            required
                        />
                    )}

                    <Button variant={role === 'student' ? 'primary' : 'secondary'} size="lg" className="w-full mt-6" disabled={loading}>
                        {loading ? 'Creating Account...' : `Register as ${role === 'student' ? 'Student' : 'Teacher'}`}
                    </Button>
                </form>

                <div className="text-center mt-6 text-sm text-muted">
                    Already have an account? <Link to="/login" className="text-primary hover:text-white">Sign In</Link>
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;
