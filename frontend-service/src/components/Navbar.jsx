import React from 'react';
import { Link } from 'react-router-dom';
import Button from './Button';
import './Navbar.css';

const Navbar = () => {
    return (
        <nav className="navbar glass-panel">
            <div className="container nav-content">
                <Link to="/" className="logo text-gradient">LMS Platform</Link>

                <div className="nav-links">
                    <Link to="/courses" className="nav-link">Courses</Link>
                    <Link to="/dashboard" className="nav-link">Dashboard</Link>
                    <a href="#" className="nav-link">Community</a>
                </div>

                <div className="nav-actions">
                    <Link to="/login">
                        <Button variant="ghost" size="sm">Sign In</Button>
                    </Link>
                    <Link to="/register">
                        <Button variant="primary" size="sm">Get Started</Button>
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
