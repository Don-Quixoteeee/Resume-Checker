


// Upload.jsx
// This page allows users to upload their resume for analysis.
import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { extractTextFromFile } from "../services/fileParser";
import "../styles/Upload.css";

const Upload = () => {
	const navigate = useNavigate();
	const fileInputRef = useRef();
	const [isProcessing, setIsProcessing] = useState(false);
	const [error, setError] = useState(null);

	// Handle form submission
	const handleSubmit = async (e) => {
		e.preventDefault();
		const file = fileInputRef.current.files[0];
		
		if (!file) {
			setError("Please select a file to upload.");
			return;
		}

		setIsProcessing(true);
		setError(null);

		try {
			const resumeContent = await extractTextFromFile(file);
			navigate('/review', { 
				state: { 
					resumeContent,
					fileName: file.name
				} 
			});
		} catch (err) {
			setError(err.message);
		} finally {
			setIsProcessing(false);
		}
	};

	return (
		// Main container styled as a card
		<main className="upload-page card">
			<h1>Upload Your Resume</h1>
			
			{error && (
				<div className="error-message">
					{error}
				</div>
			)}

			{/* File upload form */}
			<form className="upload-form" onSubmit={handleSubmit}>
				{/* File input for PDF, DOC, DOCX */}
				<input
					type="file"
					accept=".pdf,.doc,.docx"
					ref={fileInputRef}
					aria-label="Upload your resume"
					onChange={() => setError(null)}
					disabled={isProcessing}
				/>
				{/* Button to submit the resume for analysis */}
				<button type="submit" disabled={isProcessing}>
					{isProcessing ? "Processing..." : "Analyze Resume"}
				</button>
			</form>

			{/* Info about supported formats */}
			<p className="muted">Supported formats: PDF, DOC, DOCX (PDF recommended for best results)</p>
		</main>
	);
};

export default Upload;
