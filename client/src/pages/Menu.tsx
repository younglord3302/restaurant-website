import React, { useEffect, useState } from 'react';
import { MenuItem } from '../types';
import { menuApi } from '../services/api';

const Menu: React.FC = () => {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [filteredItems, setFilteredItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { value: 'all', label: 'All Items' },
    { value: 'appetizers', label: 'Appetizers' },
    { value: 'mains', label: 'Main Courses' },
    { value: 'desserts', label: 'Desserts' },
    { value: 'drinks', label: 'Drinks' }
  ];

  useEffect(() => {
    loadMenu();
  }, []);

  useEffect(() => {
    filterItems();
  }, [menuItems, selectedCategory, searchTerm]);

  const loadMenu = async () => {
    try {
      const response = await menuApi.getAll();
      setMenuItems(response.data);
    } catch (error) {
      console.error('Error loading menu:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterItems = () => {
    let filtered = menuItems;

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(item => item.category === selectedCategory);
    }

    if (searchTerm) {
      filtered = filtered.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.ingredients.some(ingredient =>
          ingredient.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }

    setFilteredItems(filtered);
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  if (loading) {
    return <div className="loading">Loading menu...</div>;
  }

  return (
    <div className="menu-page">
      <div className="container">
        <h1 className="page-title">Our Menu</h1>

        {/* Search and Filter */}
        <div className="menu-controls">
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search menu items..."
              value={searchTerm}
              onChange={handleSearchChange}
              className="search-input"
            />
          </div>

          <div className="category-filters">
            {categories.map(category => (
              <button
                key={category.value}
                className={`filter-btn ${selectedCategory === category.value ? 'active' : ''}`}
                onClick={() => handleCategoryChange(category.value)}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Items */}
        <div className="menu-grid">
          {filteredItems.length === 0 ? (
            <div className="no-results">
              <p>No menu items found matching your criteria.</p>
            </div>
          ) : (
            filteredItems.map((item) => (
              <div key={item.id} className="menu-card">
                <div className="menu-card-image">
                  <img src={item.image} alt={item.name} />
                  <div className="menu-price">${item.price}</div>
                </div>

                <div className="menu-card-content">
                  <h3 className="menu-item-name">{item.name}</h3>
                  <p className="menu-item-description">{item.description}</p>

                  <div className="menu-item-details">
                    <div className="menu-tags">
                      {item.isVegetarian && <span className="tag vegetarian">Vegetarian</span>}
                      {item.isVegan && <span className="tag vegan">Vegan</span>}
                      {item.spicy && <span className="tag spicy">Spicy</span>}
                    </div>

                    <div className="menu-ingredients">
                      <small>Ingredients: {item.ingredients.join(', ')}</small>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Menu Stats */}
        <div className="menu-stats">
          <p>Showing {filteredItems.length} of {menuItems.length} items</p>
        </div>
      </div>
    </div>
  );
};

export default Menu;
