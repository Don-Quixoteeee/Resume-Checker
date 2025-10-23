


// NotFound.jsx
// This page is shown for any route that does not match an existing page (404 error).
import React from "react";
import { Link } from "react-router-dom";
import "../styles/NotFound.css";

const NotFound = () => (
	// Main container centered for 404 message
	<main className="notfound-page">
		<h1>404</h1>
		{/* Message for missing page */}
		<p>Sorry, the page you are looking for does not exist.</p>
		{/* SPA navigation to Home page */}
		<Link to="/" className="back-home">Go to Home</Link>
	</main>
);

export default NotFound;
