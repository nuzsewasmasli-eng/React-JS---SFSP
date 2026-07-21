export default function FilterPanel({ 
  selectedCategory, 
  onCategoryChange, 
  minPrice, 
  maxPrice, 
  onPriceChange,
  minRating,
  onRatingChange 
}) {
  const categories = ["Semua", "Elektronik", "Fashion", "Kesehatan"];

  return (
    <div className="filter-panel">
      <h3>Filter</h3>
      
      <div className="filter-group">
        <label>Kategori</label>
        <select 
          value={selectedCategory} 
          onChange={(e) => onCategoryChange(e.target.value)}
          className="filter-select"
        >
          {categories.map(cat => (
            <option key={cat} value={cat === "Semua" ? "" : cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label>Harga: Rp {minPrice.toLocaleString()} - Rp {maxPrice.toLocaleString()}</label>
        <input 
          type="range" 
          min="0" 
          max="20000000" 
          value={maxPrice}
          onChange={(e) => onPriceChange(0, parseInt(e.target.value))}
          className="filter-range"
        />
      </div>

      <div className="filter-group">
        <label>Rating Minimum: {minRating}</label>
        <input 
          type="range" 
          min="0" 
          max="5" 
          step="0.1"
          value={minRating}
          onChange={(e) => onRatingChange(parseFloat(e.target.value))}
          className="filter-range"
        />
      </div>
    </div>
  );
}