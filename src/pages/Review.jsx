


// Review.jsx
// This page displays feedback and suggestions for the user's uploaded resume.
import React from "react";
import { Link } from "react-router-dom";
import "../styles/Review.css";

const Review = () => (
	// Main container styled as a card
	<main className="review-page card">
		<h1>Resume Review</h1>
		{/* Feedback summary section */}
		<div className="review-summary">
			<h2>Feedback</h2>
			<ul>
				<li>Great formatting and structure.</li>
				<li>Consider adding more quantifiable achievements.</li>
				<li>Check for consistent verb tense.</li>
			</ul>
		</div>
		{/* SPA navigation to Dashboard */}
		<Link to="/dashboard" className="to-dashboard">Back to Dashboard</Link>
	</main>
);

export default Review;
