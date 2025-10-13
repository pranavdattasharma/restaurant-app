import PropTypes from 'prop-types';
import '../styles/Menu.css';

function Filters({ categories, selectedCategory, onCategoryChange, vegFilter, onVegFilterChange }) {
  return (
    <div className="filters">
      <div className="category-filters">
        {categories.map(category => (
          <button
            key={category.id}
            className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
            onClick={() => onCategoryChange(category.id)}
          >
            <span className="category-emoji">{category.emoji}</span>
            {category.name}
          </button>
        ))}
      </div>
      
      <div className="veg-filter">
        <button
          className={`veg-btn ${vegFilter === 'all' ? 'active' : ''}`}
          onClick={() => onVegFilterChange('all')}
        >
          All
        </button>
        <button
          className={`veg-btn ${vegFilter === 'veg' ? 'active' : ''}`}
          onClick={() => onVegFilterChange('veg')}
        >
          🟢 Veg Only
        </button>
        <button
          className={`veg-btn ${vegFilter === 'non-veg' ? 'active' : ''}`}
          onClick={() => onVegFilterChange('non-veg')}
        >
          🔴 Non-Veg
        </button>
      </div>
    </div>
  );
}

// Add PropTypes validation so all lint errors are gone!
Filters.propTypes = {
  categories: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      emoji: PropTypes.string.isRequired,
    })
  ).isRequired,
  selectedCategory: PropTypes.string.isRequired,
  onCategoryChange: PropTypes.func.isRequired,
  vegFilter: PropTypes.string.isRequired,
  onVegFilterChange: PropTypes.func.isRequired,
};

export default Filters;
