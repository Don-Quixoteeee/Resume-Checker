


// Review.jsx
// This page displays AI-generated feedback and suggestions for the user's uploaded resume.
import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { aiService } from "../services/ai";
import "../styles/Review.css";

const Review = () => {
    const [feedback, setFeedback] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const location = useLocation();

    useEffect(() => {
        const analyzeResume = async () => {
            if (!location.state?.resumeContent) {
                setError("No resume content found. Please upload a resume first.");
                return;
            }

            setLoading(true);
            try {
                const result = await aiService.analyzeResume(location.state.resumeContent);
                setFeedback(result);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        analyzeResume();
    }, [location.state]);

    return (
        <main className="review-page card">
            <h1>Resume Review</h1>
            
            {loading && (
                <div className="loading">
                    <p>Analyzing your resume...</p>
                </div>
            )}

            {error && (
                <div className="error">
                    <p>{error}</p>
                </div>
            )}

            {feedback && (
                <div className="review-summary">
                    <h2>AI Feedback</h2>
                    <div className="feedback-content">
                        {feedback.choices?.[0]?.message?.content || "No feedback available"}
                    </div>
                </div>
            )}

            <Link to="/dashboard" className="to-dashboard">Back to Dashboard</Link>
        </main>
    );
};

export default Review;
