import { useState } from 'react';
import PropTypes from 'prop-types';
import MenuItem from './MenuItem';
import Filters from './Filters';
import { menuData } from '../data/menuData';
import '../styles/Menu.css';

function MainMenu({ onAddToCart }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [vegFilter, setVegFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'all', name: 'All Items', emoji: '🍽️' },
    { id: 'north-indian', name: 'North Indian', emoji: '🍛' },
    { id: 'south-indian', name: 'South Indian', emoji: '🥘' },
    { id: 'biryani', name: 'Biryani', emoji: '🍚' },
    { id: 'western', name: 'Western', emoji: '🍕' },
    { id: 'desserts', name: 'Desserts', emoji: '🍰' },
    { id: 'drinks', name: 'Drinks', emoji: '🥤' },
    { id: 'ice-cream', name: 'Ice Cream', emoji: '🍦' }
  ];

  const filteredItems = menuData.filter(item => {
    const categoryMatch = selectedCategory === 'all' || item.category === selectedCategory;
    const vegMatch = vegFilter === 'all' || item.isVeg === (vegFilter === 'veg');
    const searchMatch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    return categoryMatch && vegMatch && searchMatch;
  });

  return (
    <div className="main-menu">
      <div className="menu-header">
        <h2>Our Delicious Menu</h2>
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search for dishes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <Filters
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        vegFilter={vegFilter}
        onVegFilterChange={setVegFilter}
      />

      <div className="menu-items">
        {filteredItems.length === 0 ? (
          <div className="no-items">
            <p>No items found matching your criteria</p>
          </div>
        ) : (
          filteredItems.map(item => (
            <MenuItem
              key={item.id}
              item={item}
              onAddToCart={onAddToCart}
            />
          ))
        )}
      </div>
    </div>
  );
}

//  PropTypes validation so lint error is gone
MainMenu.propTypes = {
  onAddToCart: PropTypes.func.isRequired,
};

export default MainMenu;
