import React from 'react';
import CourseCard from '../components/CourseCard';
import './CoursesPage.css';

const CoursesPage = () => {
    // Mock Data using unsplash images
    const courses = [
        { id: 1, title: 'Complete Web Design Course', instructor: 'Sarah Smith', rating: 4.8, level: 'Beginner', image: 'https://images.unsplash.com/photo-1587440871875-191322ee64b0?auto=format&fit=crop&q=80&w=600' },
        { id: 2, title: 'Advanced React Patterns', instructor: 'Mike Johnson', rating: 4.9, level: 'Advanced', image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=600' },
        { id: 3, title: 'Python for Data Science', instructor: 'Emily Chen', rating: 4.7, level: 'Intermediate', image: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&q=80&w=600' },
        { id: 4, title: 'UI/UX Design Masterclass', instructor: 'Alex Turner', rating: 4.9, level: 'All Levels', image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=600' },
        { id: 5, title: 'Machine Learning A-Z', instructor: 'David Miller', rating: 4.6, level: 'Advanced', image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&q=80&w=600' },
        { id: 6, title: 'Digital Marketing 101', instructor: 'Lisa Wang', rating: 4.5, level: 'Beginner', image: 'https://images.unsplash.com/photo-1533750516457-a7f992034fec?auto=format&fit=crop&q=80&w=600' },
    ];

    return (
        <div className="courses-page container">
            <div className="page-header text-center mb-8">
                <h1 className="text-gradient">Explore Courses</h1>
                <p className="text-muted">Discover new skills and passions</p>
            </div>

            <div className="courses-grid">
                {courses.map(course => (
                    <CourseCard key={course.id} {...course} />
                ))}
            </div>
        </div>
    );
};

export default CoursesPage;
