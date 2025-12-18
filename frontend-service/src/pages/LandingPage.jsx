import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import './LandingPage.css';

const LandingPage = () => {
    return (
        <div className="landing-page">
            <section className="hero-section">
                <div className="container flex-center flex-col text-center">
                    <div className="hero-badge animate-fade-in">
                        New courses available 🚀
                    </div>

                    <h1 className="hero-title animate-fade-in" style={{ animationDelay: '0.1s' }}>
                        Master <span className="text-gradient">Any Skill</span> <br />
                        From Anywhere
                    </h1>

                    <p className="hero-subtitle animate-fade-in" style={{ animationDelay: '0.2s' }}>
                        Unlock your potential with our immersive e-learning platform.
                        Join millions of learners worldwide.
                    </p>

                    <div className="hero-actions animate-fade-in" style={{ animationDelay: '0.3s' }}>
                        <Link to="/courses">
                            <Button size="lg" variant="primary">Start Learning Now</Button>
                        </Link>
                        <Link to="/courses">
                            <Button size="lg" variant="outline">Browse Courses</Button>
                        </Link>
                    </div>

                    <div className="hero-stats glass-panel animate-fade-in" style={{ animationDelay: '0.5s' }}>
                        <div className="stat-item">
                            <span className="stat-number">10k+</span>
                            <span className="stat-label">Students</span>
                        </div>
                        <div className="stat-divider"></div>
                        <div className="stat-item">
                            <span className="stat-number">500+</span>
                            <span className="stat-label">Instructors</span>
                        </div>
                        <div className="stat-divider"></div>
                        <div className="stat-item">
                            <span className="stat-number">4.9</span>
                            <span className="stat-label">Rating</span>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default LandingPage;
