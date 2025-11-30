import React, { useEffect, useState } from 'react';
import { Restaurant } from '../types';
import { restaurantApi } from '../services/api';

const About: React.FC = () => {
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [loading, setLoading] = useState(true);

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

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="about-page">
      <div className="container">
        <h1 className="page-title">About Bella Vista</h1>

        <div className="about-content">
          <section className="about-story">
            <h2>Our Story</h2>
            <p>
              {restaurant?.description}
            </p>
            <p>
              Since our founding, we've been committed to providing an exceptional dining experience
              that combines traditional Italian cooking techniques with innovative modern presentations.
              Our chefs source the finest ingredients from local farmers and purveyors to ensure
              that every dish tells a story of quality and passion.
            </p>
          </section>

          <section className="about-values">
            <h2>Our Values</h2>
            <div className="values-grid">
              <div className="value-card">
                <h3>Quality Ingredients</h3>
                <p>We believe that great food starts with exceptional ingredients. We work closely with local farmers and suppliers to bring you the freshest, highest quality products available.</p>
              </div>

              <div className="value-card">
                <h3>Authentic Experience</h3>
                <p>From the moment you walk through our doors, we strive to transport you to the heart of Italy with our authentic recipes, warm hospitality, and elegant ambiance.</p>
              </div>

              <div className="value-card">
                <h3>Community Focus</h3>
                <p>We're proud to be part of this community and believe in giving back. We support local charities and initiatives that make our neighborhood a better place to live.</p>
              </div>

              <div className="value-card">
                <h3>Sustainable Practices</h3>
                <p>We're committed to environmentally responsible practices, from our ingredient sourcing to our waste reduction efforts and energy-efficient operations.</p>
              </div>
            </div>
          </section>

          <section className="about-team">
            <h2>Meet Our Team</h2>
            <div className="team-grid">
              <div className="team-member">
                <div className="member-image">
                  <img src="https://images.unsplash.com/photo-1583394838336-acd977736f90?w=300&h=300&fit=crop&crop=face" alt="Chef Marco" />
                </div>
                <h3>Chef Marco Rossi</h3>
                <p className="member-title">Executive Chef</p>
                <p>With over 20 years of experience in Italian cuisine, Chef Marco brings authentic flavors from Tuscany to your table.</p>
              </div>

              <div className="team-member">
                <div className="member-image">
                  <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop&crop=face" alt="Maria" />
                </div>
                <h3>Maria Giovanni</h3>
                <p className="member-title">Restaurant Manager</p>
                <p>Maria ensures every guest receives exceptional service and creates memorable dining experiences for all our patrons.</p>
              </div>

              <div className="team-member">
                <div className="member-image">
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face" alt="Luca" />
                </div>
                <h3>Luca Bianchi</h3>
                <p className="member-title">Sommelier</p>
                <p>Luca's expertise in wine pairing complements our culinary creations, ensuring the perfect harmony of flavors.</p>
              </div>

              <div className="team-member">
                <div className="member-image">
                  <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face" alt="Sofia" />
                </div>
                <h3>Sofia Romano</h3>
                <p className="member-title">Pastry Chef</p>
                <p>Sofia creates our exquisite desserts, bringing traditional Italian pastry techniques to modern presentations.</p>
              </div>

              <div className="team-member">
                <div className="member-image">
                  <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face" alt="Antonio" />
                </div>
                <h3>Antonio Ferrara</h3>
                <p className="member-title">Sous Chef</p>
                <p>Antonio oversees our kitchen operations and ensures every dish meets our exacting standards of quality and presentation.</p>
              </div>

              <div className="team-member">
                <div className="member-image">
                  <img src="https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=300&h=300&fit=crop&crop=face" alt="Giulia" />
                </div>
                <h3>Giulia Martini</h3>
                <p className="member-title">Head Server</p>
                <p>Giulia leads our exceptional service team, ensuring every guest feels welcomed and cared for throughout their dining experience.</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default About;
