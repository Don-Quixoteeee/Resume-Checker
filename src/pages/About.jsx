


// About.jsx
// This page explains the purpose and features of the Resume Checker app.
import React from "react";
import "../styles/About.css";

const About = () => (
	// Main container styled as a card
	<main className="about-page card">
		<h1>About Resume Checker</h1>
		{/* App description */}
		<p>
			Resume Checker is an AI-powered tool designed to help job seekers improve their resumes with instant, actionable feedback. Our mission is to make your job search easier and more successful.
		</p>
		{/* List of key features */}
		<ul>
			<li>AI-driven resume analysis</li>
			<li>Personalized suggestions</li>
			<li>Modern, user-friendly interface</li>
		</ul>
	</main>
);

export default About;
