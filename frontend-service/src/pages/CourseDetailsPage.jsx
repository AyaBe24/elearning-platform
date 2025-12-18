import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { courseService } from '../services/courseService';
import { videoService } from '../services/videoService';
import { enrollmentService } from '../services/enrollmentService';
import { studentService } from '../services/studentService';
import { authService } from '../services/authService';
import Button from '../components/Button';
import { PlayCircle, Lock } from 'lucide-react';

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
        <div className="container" style={{ paddingTop: '100px' }}>
            <Button variant="ghost" onClick={() => navigate('/courses')} className="mb-4">
                ← Back to Courses
            </Button>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content Area */}
                <div className="lg:col-span-2">
                    {/* Video Player */}
                    <div className="glass-panel overflow-hidden aspect-video mb-6 relative bg-black">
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
                            <div className="flex flex-col items-center justify-center h-full text-center p-8">
                                {isEnrolled ? (
                                    <p>Select a video to start watching</p>
                                ) : (
                                    <>
                                        <Lock size={48} className="mb-4 text-white/50" />
                                        <h3 className="text-xl font-bold mb-2">Enroll to Watch</h3>
                                        <p className="text-muted mb-4">Join this course to access all video content.</p>
                                        <Button variant="primary" onClick={handleEnroll}>Enroll Now</Button>
                                    </>
                                )}
                            </div>
                        )}
                    </div>

                    <div className="glass-panel p-8">
                        <h1 className="text-3xl font-bold mb-4">{course.title}</h1>
                        <p className="text-muted leading-relaxed">{course.description}</p>
                    </div>
                </div>

                {/* Sidebar / Playlist */}
                <div className="lg:col-span-1">
                    <div className="glass-panel p-6 h-full">
                        <h3 className="text-xl font-bold mb-4">Course Content</h3>
                        <div className="space-y-2">
                            {videos.map((video, index) => (
                                <button
                                    key={video.id}
                                    onClick={() => isEnrolled && setActiveVideo(video)}
                                    disabled={!isEnrolled}
                                    className={`w-full text-left p-4 rounded transition-all flex items-center gap-3
                                        ${activeVideo?.id === video.id ? 'bg-primary/20 border-primary/50' : 'bg-white/5 hover:bg-white/10'}
                                        ${!isEnrolled && 'opacity-50 cursor-not-allowed'}
                                    `}
                                >
                                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-sm">
                                        {index + 1}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="font-medium truncate">{video.title}</p>
                                        <span className="text-xs text-muted">{video.duration} mins</span>
                                    </div>
                                    {activeVideo?.id === video.id && <PlayCircle size={16} className="text-primary" />}
                                    {!isEnrolled && <Lock size={14} className="text-muted" />}
                                </button>
                            ))}
                            {videos.length === 0 && <p className="text-muted text-sm">No videos available.</p>}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CourseDetailsPage;
