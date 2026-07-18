import React, { useState } from 'react';
import { Send, CheckCircle, AlertCircle, RefreshCw } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success

  const validate = (name, value) => {
    let err = '';
    if (!value || value.trim() === '') {
      err = `${name.charAt(0).toUpperCase() + name.slice(1)} is required`;
    } else if (name === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        err = 'Please enter a valid email address';
      }
    }
    return err;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validate(name, value) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validate(name, value) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate all fields
    const newErrors = {};
    Object.keys(formData).forEach((key) => {
      const err = validate(key, formData[key]);
      if (err) newErrors[key] = err;
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setTouched({ name: true, email: true, subject: true, message: true });
      return;
    }

    // Trigger sending simulation
    setStatus('sending');
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTouched({});
    }, 2000);
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container contact-container">
        {/* Header */}
        <div className="section-header reveal active">
          <span className="subtitle">GET IN TOUCH</span>
          <h2 className="title gradient-text">Contact Me</h2>
        </div>

        <div className="contact-grid">
          {/* Left Side: Contact Info */}
          <div className="contact-info-panel reveal active">
            <h3 className="contact-panel-title">Let's build something <span className="gradient-text-accent">extraordinary</span></h3>
            
            <p className="contact-panel-desc">
              Have an idea, project, or opportunity you'd like to discuss? Drop me a message, and let's turn your vision into a premium, interactive web application. I am always open to exploring new engineering challenges and learning opportunities.
            </p>

            <div className="info-directory">
              <div className="info-directory-item">
                <span className="info-label">Email Directory</span>
                <a href="mailto:shariquewadood@gmail.com" className="info-value text-glow">shariquewadood@gmail.com</a>
              </div>
              <div className="info-directory-item">
                <span className="info-label">University Location</span>
                <span className="info-value">Maharishi Dayanand University, Rohtak</span>
              </div>
              <div className="info-directory-item">
                <span className="info-label">Operating Hours</span>
                <span className="info-value">Mon - Sat: 9:00 AM - 8:00 PM (IST)</span>
              </div>
            </div>

            {/* Availability Status Card */}
            <div className="availability-card glass-panel">
              <div className="availability-pulse-dot" />
              <div className="availability-info">
                <span className="availability-status">Available for Internships, Freelance, & Collaborations</span>
                <span className="availability-response">Average response time: &lt; 2 hours</span>
              </div>
            </div>
          </div>

          {/* Right Side: Form Display */}
          <div className="contact-form-panel glass-panel reveal active">
            {status === 'success' ? (
              <div className="form-success-message">
                <div className="success-icon-wrapper">
                  <CheckCircle size={60} className="success-icon" />
                </div>
                <h4 className="success-title">Message Sent!</h4>
                <p className="success-desc">
                  Thank you for reaching out. Sharique Wadood will review your message and get back to you shortly.
                </p>
                <button
                  className="btn btn-secondary btn-reset"
                  onClick={() => setStatus('idle')}
                >
                  <RefreshCw size={16} /> Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form" noValidate>
                {/* Name */}
                <div className={`form-group ${formData.name ? 'has-val' : ''} ${errors.name ? 'has-error' : ''}`}>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className="form-input"
                    required
                  />
                  <label htmlFor="name" className="form-label">Full Name</label>
                  {errors.name && (
                    <span className="error-message">
                      <AlertCircle size={12} /> {errors.name}
                    </span>
                  )}
                </div>

                {/* Email */}
                <div className={`form-group ${formData.email ? 'has-val' : ''} ${errors.email ? 'has-error' : ''}`}>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className="form-input"
                    required
                  />
                  <label htmlFor="email" className="form-label">Email Address</label>
                  {errors.email && (
                    <span className="error-message">
                      <AlertCircle size={12} /> {errors.email}
                    </span>
                  )}
                </div>

                {/* Subject */}
                <div className={`form-group ${formData.subject ? 'has-val' : ''} ${errors.subject ? 'has-error' : ''}`}>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className="form-input"
                    required
                  />
                  <label htmlFor="subject" className="form-label">Subject</label>
                  {errors.subject && (
                    <span className="error-message">
                      <AlertCircle size={12} /> {errors.subject}
                    </span>
                  )}
                </div>

                {/* Message */}
                <div className={`form-group ${formData.message ? 'has-val' : ''} ${errors.message ? 'has-error' : ''}`}>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className="form-input form-textarea"
                    rows={4}
                    required
                  />
                  <label htmlFor="message" className="form-label">Your Message</label>
                  {errors.message && (
                    <span className="error-message">
                      <AlertCircle size={12} /> {errors.message}
                    </span>
                  )}
                </div>

                {/* Send Button */}
                <button
                  type="submit"
                  className={`btn btn-primary form-submit-btn ${status === 'sending' ? 'loading' : ''}`}
                  disabled={status === 'sending'}
                >
                  {status === 'sending' ? (
                    <>
                      <RefreshCw size={16} className="spinner-icon" /> Sending...
                    </>
                  ) : (
                    <>
                      Send Message <Send size={16} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
