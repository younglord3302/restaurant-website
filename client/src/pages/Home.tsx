import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MenuItem, Review } from '../types';
import { menuApi, reviewsApi } from '../services/api';

const Home: React.FC = () => {
  const [featuredItems, setFeaturedItems] = useState<MenuItem[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [menuResponse, reviewsResponse] = await Promise.all([
          menuApi.getAll(),
          reviewsApi.getAll()
        ]);

        // Get featured items (first 3 from different categories)
        const featured = menuResponse.data.slice(0, 3);
        setFeaturedItems(featured);
        setReviews(reviewsResponse.data.slice(0, 3));
      } catch (error) {
        console.error('Error loading data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Welcome to Bella Vista</h1>
          <p className="hero-subtitle">
            Experience authentic Italian cuisine with modern American twists in an elegant atmosphere
          </p>
          <div className="hero-buttons">
            <Link to="/menu" className="btn btn-primary">View Menu</Link>
            <Link to="/reservation" className="btn btn-secondary">Reserve Table</Link>
          </div>
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="featured-section">
        <div className="container">
          <h2 className="section-title">Featured Dishes</h2>
          <div className="featured-grid">
            {featuredItems.map((item) => (
              <div key={item.id} className="featured-card">
                <div className="card-image">
                  <img src={item.image} alt={item.name} />
                  <div className="card-price">${item.price}</div>
                </div>
                <div className="card-content">
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <div className="card-tags">
                    {item.isVegetarian && <span className="tag vegetarian">Vegetarian</span>}
                    {item.isVegan && <span className="tag vegan">Vegan</span>}
                    {item.spicy && <span className="tag spicy">Spicy</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link to="/menu" className="btn btn-outline">View Full Menu</Link>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="reviews-section">
        <div className="container">
          <h2 className="section-title">What Our Guests Say</h2>
          <div className="reviews-grid">
            {reviews.map((review) => (
              <div key={review.id} className="review-card">
                <div className="review-header">
                  <img
                    src={review.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&h=60&fit=crop&crop=face'}
                    alt={review.name}
                    className="review-avatar"
                  />
                  <div className="review-info">
                    <div className="review-rating">
                      {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                    </div>
                    <div className="review-author">
                      <strong>{review.name}</strong>
                      <span>{new Date(review.date).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
                <p className="review-comment">"{review.comment}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to Experience Bella Vista?</h2>
          <p>Book your table now and enjoy an unforgettable dining experience</p>
          <Link to="/reservation" className="btn btn-primary btn-large">Make Reservation</Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
