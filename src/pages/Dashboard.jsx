


// Dashboard.jsx
// This page displays user statistics and summary cards for the Resume Checker app.
import React from "react";
import "../styles/Dashboard.css";

const Dashboard = () => (
	// Main dashboard container
	<main className="dashboard-page">
		<h1>Dashboard</h1>
		{/* Cards showing key user stats */}
		<div className="dashboard-cards">
			<div className="dashboard-card" tabIndex={0} aria-label="Resumes Checked">
				<h2>Resumes Checked</h2>
				<p className="stat">24</p>
			</div>
			<div className="dashboard-card" tabIndex={0} aria-label="Feedback Given">
				<h2>Feedback Given</h2>
				<p className="stat">18</p>
			</div>
			<div className="dashboard-card" tabIndex={0} aria-label="Success Rate">
				<h2>Success Rate</h2>
				<p className="stat">92%</p>
			</div>
		</div>
	</main>
);

export default Dashboard;
