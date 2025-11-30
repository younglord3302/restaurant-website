import React, { useEffect, useState } from 'react';
import { Restaurant } from '../types';
import { restaurantApi } from '../services/api';

const Contact: React.FC = () => {
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  useEffect(() => {
    const loadRestaurant = async () => {
      try {
        const response = await restaurantApi.getInfo();
        setRestaurant(response.data);
      } catch (error) {
        console.error('Error loading restaurant info:', error);
      } finally {
        setLoading(false);
      }
    };

    loadRestaurant();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus('idle');

    // Simulate form submission
    try {
      // In a real app, this would send to an API
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setSubmitStatus('error');
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="contact-page">
      <div className="container">
        <h1 className="page-title">Contact Us</h1>

        <div className="contact-container">
          <div className="contact-info">
            <h2>Get in Touch</h2>
            <p>We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>

            <div className="contact-details">
              <div className="contact-item">
                <h3>📍 Address</h3>
                <p>{restaurant?.address}</p>
              </div>

              <div className="contact-item">
                <h3>📞 Phone</h3>
                <p>{restaurant?.phone}</p>
              </div>

              <div className="contact-item">
                <h3>📧 Email</h3>
                <p>{restaurant?.email}</p>
              </div>

              <div className="contact-item">
                <h3>🕒 Hours</h3>
                <ul>
                  {restaurant?.hours && Object.entries(restaurant.hours).map(([day, hours]) => (
                    <li key={day}>
                      <strong>{day.charAt(0).toUpperCase() + day.slice(1)}:</strong> {hours}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="social-links">
              <h3>Follow Us</h3>
              <div className="social-buttons">
                <a href={restaurant?.social.facebook} className="social-btn">Facebook</a>
                <a href={restaurant?.social.instagram} className="social-btn">Instagram</a>
                <a href={restaurant?.social.twitter} className="social-btn">Twitter</a>
              </div>
            </div>
          </div>

          <div className="contact-form-container">
            <h2>Send us a Message</h2>

            {submitStatus === 'success' && (
              <div className="success-message">
                <p>✅ Thank you for your message! We'll get back to you soon.</p>
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="error-message">
                <p>❌ Failed to send message. Please try again.</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="Your full name"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject *</label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select a subject</option>
                  <option value="reservation">Reservation Inquiry</option>
                  <option value="private-event">Private Event</option>
                  <option value="catering">Catering</option>
                  <option value="feedback">Feedback</option>
                  <option value="general">General Inquiry</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  placeholder="Tell us how we can help you..."
                  rows={5}
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-large"
                disabled={submitStatus === 'idle' ? false : true}
              >
                {submitStatus === 'idle' ? 'Send Message' : 'Sending...'}
              </button>
            </form>
          </div>
        </div>

        {/* Map Section */}
        <div className="map-section">
          <h2>Find Us</h2>
          <div className="map-placeholder">
            <p>📍 Interactive map would be embedded here</p>
            <p><strong>Address:</strong> {restaurant?.address}</p>
            <p><em>In a real application, this would be replaced with an embedded Google Maps component</em></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
