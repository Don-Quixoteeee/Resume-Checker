


// Home.jsx
// This is the landing page for the Resume Checker app.
// It introduces the app and provides a call-to-action button to start uploading a resume.
import React from "react";
import { Link } from "react-router-dom";
import "../styles/Home.css";

const Home = () => (
	// Main container for the home page
	<main className="home-page">
		{/* Hero section with title, description, and CTA button */}
		<section className="hero">
			<h1>Welcome to Resume Checker</h1>
			<p className="muted">Get instant feedback and improve your resume with AI-powered analysis.</p>
			{/* SPA navigation to Upload page */}
			<Link to="/upload" className="cta-btn">Get Started</Link>
		</section>
	</main>
);

export default Home;
