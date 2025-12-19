import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { courseService } from '../services/courseService';
import { videoService } from '../services/videoService';
import { enrollmentService } from '../services/enrollmentService';
import { studentService } from '../services/studentService';
import { authService } from '../services/authService';
import Button from '../components/Button';
import { PlayCircle, Lock } from 'lucide-react';
import './CourseDetailsPage.css';

const CourseDetailsPage = () => {
    const { courseId } = useParams();
    const [course, setCourse] = useState(null);
    const [videos, setVideos] = useState([]);
    const [isEnrolled, setIsEnrolled] = useState(false);
    const [loading, setLoading] = useState(true);
    const [activeVideo, setActiveVideo] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        loadPageData();
    }, [courseId]);

    const loadPageData = async () => {
        try {
            const courseData = await courseService.getCourseById(courseId);
            setCourse(courseData);

            const videosData = await videoService.getVideosByCourse(courseId);
            setVideos(videosData);
            if (videosData.length > 0) setActiveVideo(videosData[0]);

            // Check enrollment
            const user = authService.getCurrentUser();
            if (user) {
                const student = await studentService.getStudentByEmail(user.sub);
                if (student) {
                    const enrollment = await enrollmentService.checkEnrollment(student.id, courseId);
                    setIsEnrolled(!!enrollment);
                }
            }
        } catch (error) {
            console.error("Failed to load course details", error);
        } finally {
            setLoading(false);
        }
    };

    const handleEnroll = async () => {
        const user = authService.getCurrentUser();
        if (!user) {
            navigate('/login');
            return;
        }

        if (user.role !== 'STUDENT') {
            alert("Only students can enroll in courses. Please register as a student.");
            return;
        }

        try {
            let student;
            try {
                student = await studentService.getStudentByEmail(user.sub);
            } catch (err) {
                if (err.response && err.response.status === 404) {
                    alert("Student profile not found. Please register as a student.");
                    return;
                }
                throw err;
            }

            if (student) {
                await enrollmentService.enrollStudent(student.id, courseId);
                setIsEnrolled(true);
                alert("Enrolled successfully!");
            }
        } catch (error) {
            console.error("Enrollment failed", error);
            const message = error.response?.data?.message || error.response?.data?.message || "Enrollment failed. Please try again.";
            const displayMsg = typeof error.response?.data === 'string' ? error.response.data : message;
            alert(displayMsg);
        }
    };

    const getVideoId = (url) => {
        // Extract video ID from YouTube URL
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
        const match = url.match(regExp);
        return (match && match[2].length === 11) ? match[2] : null;
    };

    if (loading) return <div className="text-center mt-20">Loading...</div>;
    if (!course) return <div className="text-center mt-20">Course not found</div>;

    return (
        <div className="course-details-page">
            <div className="container">
                <Button variant="ghost" onClick={() => navigate('/courses')} className="back-button">
                    ← Back to Courses
                </Button>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content Area */}
                    <div className="lg:col-span-2">
                        {/* Video Player */}
                        <div className="video-player-container glass-panel aspect-video">
                            {isEnrolled && activeVideo ? (
                                <iframe
                                    width="100%"
                                    height="100%"
                                    src={`https://www.youtube.com/embed/${getVideoId(activeVideo.url)}`}
                                    title={activeVideo.title}
                                    frameBorder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                ></iframe>
                            ) : (
                                <div className="video-locked" style={{
                                    backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(${course.image || "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"})`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center'
                                }}>
                                    {isEnrolled ? (
                                        <p>Select a video to start watching</p>
                                    ) : (
                                        <>
                                            <Lock size={48} />
                                            <h3>Enroll to Watch</h3>
                                            <p>Join this course to access all video content.</p>
                                            <Button variant="primary" onClick={handleEnroll}>Enroll Now</Button>
                                        </>
                                    )}
                                </div>
                            )}
                        </div>

                        <div className="course-info glass-panel">
                            <h1>{course.title}</h1>
                            <p>{course.description}</p>
                        </div>
                    </div>

                    {/* Sidebar / Playlist */}
                    <div className="lg:col-span-1">
                        <div className="video-playlist glass-panel">
                            <h3>Course Content</h3>
                            <div>
                                {videos.map((video, index) => (
                                    <button
                                        key={video.id}
                                        onClick={() => isEnrolled && setActiveVideo(video)}
                                        disabled={!isEnrolled}
                                        className={`video-item ${activeVideo?.id === video.id ? 'active' : ''} ${!isEnrolled ? 'opacity-50 cursor-not-allowed' : ''}`}
                                    >
                                        <div className="video-number">{index + 1}</div>
                                        <div className="video-content">
                                            <p>{video.title}</p>
                                            <span>{video.duration} mins</span>
                                        </div>
                                        {activeVideo?.id === video.id && <PlayCircle size={16} className="video-icon" style={{ color: 'var(--color-primary)' }} />}
                                        {!isEnrolled && <Lock size={14} style={{ color: 'var(--color-text-muted)' }} />}
                                    </button>
                                ))}
                                {videos.length === 0 && <p className="text-muted text-sm">No videos available.</p>}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CourseDetailsPage;
