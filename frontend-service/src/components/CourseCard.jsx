import React from 'react';
import { Clock, BookOpen, Star } from 'lucide-react';
import Button from './Button';
import './CourseCard.css';

const CourseCard = ({ title, instructor, rating, students, level, image }) => {
    return (
        <div className="course-card glass-panel group">
            <div className="course-image-wrapper">
                <img src={image} alt={title} className="course-image" />
                <div className="course-overlay">
                    <Button variant="primary" size="sm">Preview</Button>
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
