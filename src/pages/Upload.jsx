


// Upload.jsx
// This page allows users to upload their resume for analysis.
import React, { useRef } from "react";
import "../styles/Upload.css";

const Upload = () => {
	// Ref for file input
	const fileInputRef = useRef();

	// Handle form submission
	const handleSubmit = (e) => {
		e.preventDefault();
		const file = fileInputRef.current.files[0];
		if (file) {
			// TODO: Implement file upload logic here
			alert(`File '${file.name}' selected for analysis.`);
		} else {
			alert("Please select a file to upload.");
		}
	};

	return (
		// Main container styled as a card
		<main className="upload-page card">
			<h1>Upload Your Resume</h1>
			{/* File upload form */}
			<form className="upload-form" onSubmit={handleSubmit}>
				{/* File input for PDF, DOC, DOCX */}
				<input
					type="file"
					accept=".pdf,.doc,.docx"
					ref={fileInputRef}
					aria-label="Upload your resume"
				/>
				{/* Button to submit the resume for analysis */}
				<button type="submit">Analyze Resume</button>
			</form>
			{/* Info about supported formats */}
			<p className="muted">Supported formats: PDF, DOC, DOCX</p>
		</main>
	);
};

export default Upload;
