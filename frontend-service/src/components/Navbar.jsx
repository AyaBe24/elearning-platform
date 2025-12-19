import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import Button from './Button';
import './Navbar.css';
import { authService } from '../services/authService';

const Navbar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const user = authService.getCurrentUser();

    const handleLogout = () => {
        authService.logout();
        navigate('/login');
    };

    return (
        <nav className="navbar glass-panel">
            <div className="container nav-content">
                <Link to="/" className="logo text-gradient">LMS Platform</Link>

                <div className="nav-links">
                    <Link to="/courses" className="nav-link">Courses</Link>
                    {user && user.role === 'STUDENT' && <Link to="/dashboard" className="nav-link">Student Dashboard</Link>}
                    {user && user.role === 'TEACHER' && <Link to="/teacher-dashboard" className="nav-link">Teacher Dashboard</Link>}
                    {user && user.role === 'ADMIN' && <Link to="/admin-dashboard" className="nav-link">Admin Dashboard</Link>}

                </div>

                <div className="nav-actions">
                    {user ? (
                        <>
                            <span className="text-sm mr-4 text-muted">{user.sub}</span>
                            <Button variant="ghost" size="sm" onClick={handleLogout}>Logout</Button>
                        </>
                    ) : (
                        <>
                            <Link to="/login">
                                <Button variant="ghost" size="sm">Sign In</Button>
                            </Link>
                            <Link to="/register">
                                <Button variant="primary" size="sm">Get Started</Button>
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
