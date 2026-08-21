import { useState, useMemo, useEffect } from 'react';
import { fetchProducts } from './data/products';
import SearchBar from './components/SearchBar';
import FilterPanel from './components/filterPanel';
import ProductTable from './components/ProductTable';
import Pagination from './components/Pagination';
import './App.css';

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(20000000);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState({ field: 'nama', order: 'asc' });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Fetch products on mount
  useEffect(() => {
    fetchProducts().then(data => {
      setProducts(data);
      const maxHarga = Math.max(...data.map(p => p.harga));
       setMaxPrice(maxHarga * 1.1);
      setLoading(false);
    }).catch(err => {
      setError('Gagal load data produk');
      setLoading(false);
    });
  }, []);

  // Filter dan Search
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchSearch = 
        product.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.deskripsi.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchCategory = !selectedCategory || product.kategori === selectedCategory;
      const matchPrice = product.harga >= minPrice && product.harga <= maxPrice;
      const matchRating = product.rating >= minRating;

      return matchSearch && matchCategory && matchPrice && matchRating;
    });
  }, [searchTerm, selectedCategory, minPrice, maxPrice, minRating]);

  // Sorting
  const sortedProducts = useMemo(() => {
    const sorted = [...filteredProducts];
    sorted.sort((a, b) => {
      let aValue = a[sortBy.field];
      let bValue = b[sortBy.field];

      if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }

      if (sortBy.order === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });
    return sorted;
  }, [filteredProducts, sortBy]);

  // Pagination
  const totalPages = Math.ceil(sortedProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = sortedProducts.slice(startIndex, startIndex + itemsPerPage);

  const handlePriceChange = (min, max) => {
    setMinPrice(min);
    setMaxPrice(max);
    setCurrentPage(1);
  };

  const handleSearchChange = (term) => {
    setSearchTerm(term);
    setCurrentPage(1);
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  const handleRatingChange = (rating) => {
    setMinRating(rating);
    setCurrentPage(1);
  };

  const handleSortChange = (field, order) => {
    setSortBy({ field, order });
  };

  if (loading) {
    return (
      <div className="app-container">
        <header className="app-header">
          <h1>Toko Produk</h1>
          <p>Cari dan filter produk favorit kamu</p>
        </header>
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <p>Memuat data produk...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app-container">
        <header className="app-header">
          <h1>Toko Produk</h1>
          <p>Cari dan filter produk favorit kamu</p>
        </header>
        <div style={{ textAlign: 'center', padding: '2rem', color: 'red' }}>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Toko Produk</h1>
        <p>Cari dan filter produk favorit kamu</p>
      </header>

      <div className="app-main">
        <aside className="sidebar">
          <FilterPanel 
            selectedCategory={selectedCategory}
            onCategoryChange={handleCategoryChange}
            minPrice={minPrice}
            maxPrice={maxPrice}
            onPriceChange={handlePriceChange}
            minRating={minRating}
            onRatingChange={handleRatingChange}
          />
        </aside>

        <main className="content">
          <SearchBar 
            searchTerm={searchTerm}
            onSearchChange={handleSearchChange}
          />

          <div className="results-info">
            <p>Menampilkan {paginatedProducts.length} dari {sortedProducts.length} produk</p>
          </div>

          {paginatedProducts.length > 0 ? (
            <>
              <ProductTable 
                products={paginatedProducts}
                sortBy={sortBy}
                onSortChange={handleSortChange}
              />
              <Pagination 
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            </>
          ) : (
            <div className="no-results">
              <p>Tidak ada produk yang sesuai dengan filter kamu</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}