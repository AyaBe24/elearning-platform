import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Clock, BookOpen, Star } from 'lucide-react';
import Button from './Button';
import './CourseCard.css';

const CourseCard = ({ id, title, instructor, rating, students, level, image, onEnroll, isEnrolling, isEnrolled }) => {
    const navigate = useNavigate();

    return (
        <div className="course-card glass-panel group">
            <div className="course-image-wrapper">
                <Link to={`/course/${id}`}>
                    <img src={image || "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"} alt={title} className="course-image" />
                </Link>
                <div className="course-overlay">
                    {isEnrolled ? (
                        <Button variant="secondary" size="sm" onClick={() => navigate(`/course/${id}`)}>Continue Learning</Button>
                    ) : (
                        <Button variant="primary" size="sm" onClick={onEnroll} disabled={isEnrolling}>
                            {isEnrolling ? 'Enrolling...' : 'Enroll Now'}
                        </Button>
                    )}
                </div>
            </div>

            <div className="course-content">
                <div className="course-meta">
                    <span className="badge">{level}</span>
                    <div className="rating">
                        <Star size={14} fill="orange" stroke="none" />
                        <span>{rating}</span>
                    </div>
                </div>

                <h3 className="course-title">{title}</h3>
                <p className="course-instructor">by {instructor}</p>

                <div className="course-footer">
                    <div className="course-stat">
                        <Clock size={14} />
                        <span>12h</span>
                    </div>
                    <div className="course-stat">
                        <BookOpen size={14} />
                        <span>24 Lessons</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CourseCard;
