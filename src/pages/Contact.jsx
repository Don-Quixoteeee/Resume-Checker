


// Contact.jsx
// This page provides a contact form for users to reach out for support or feedback.
import React, { useRef } from "react";
import "../styles/Contact.css";

const Contact = () => {
	// Refs for form fields (could be used for validation or submission)
	const nameRef = useRef();
	const emailRef = useRef();
	const messageRef = useRef();

	// Handle form submission
	const handleSubmit = (e) => {
		e.preventDefault();
		// Example: show alert with entered values
		alert(`Thank you, ${nameRef.current.value}! We'll get back to you soon.`);
	};

	return (
		// Main container styled as a card
		<main className="contact-page card">
			<h1>Contact Us</h1>
			{/* Contact form with name, email, and message fields */}
			<form className="contact-form" onSubmit={handleSubmit}>
				<label htmlFor="name">Name</label>
				<input id="name" name="name" type="text" placeholder="Your Name" required ref={nameRef} />

				<label htmlFor="email">Email</label>
				<input id="email" name="email" type="email" placeholder="you@email.com" required ref={emailRef} />

				<label htmlFor="message">Message</label>
				<textarea id="message" name="message" rows="4" placeholder="How can we help?" required ref={messageRef} />

				{/* Submit button for the form */}
				<button type="submit">Send Message</button>
			</form>
		</main>
	);
};

export default Contact;
