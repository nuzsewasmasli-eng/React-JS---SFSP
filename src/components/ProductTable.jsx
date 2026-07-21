export default function ProductTable({ 
  products, 
  sortBy, 
  onSortChange 
}) {
  const handleSort = (field) => {
    if (sortBy.field === field) {
      onSortChange(field, sortBy.order === 'asc' ? 'desc' : 'asc');
    } else {
      onSortChange(field, 'asc');
    }
  };

  return (
    <div className="table-container">
      <table className="products-table">
        <thead>
          <tr>
            <th onClick={() => handleSort('nama')} style={{ cursor: 'pointer' }}>
              Produk {sortBy.field === 'nama' && (sortBy.order === 'asc' ? '↑' : '↓')}
            </th>
            <th>Kategori</th>
            <th onClick={() => handleSort('harga')} style={{ cursor: 'pointer' }}>
              Harga {sortBy.field === 'harga' && (sortBy.order === 'asc' ? '↑' : '↓')}
            </th>
            <th onClick={() => handleSort('rating')} style={{ cursor: 'pointer' }}>
              Rating {sortBy.field === 'rating' && (sortBy.order === 'asc' ? '↑' : '↓')}
            </th>
            <th>Stok</th>
            <th>Deskripsi</th>
          </tr>
        </thead>
        <tbody>
          {products.map(product => (
            <tr key={product.id}>
              <td>{product.nama}</td>
              <td>{product.kategori}</td>
              <td>Rp {product.harga.toLocaleString()}</td>
              <td>{product.rating} ★</td>
              <td>{product.stok}</td>
              <td className="description">{product.deskripsi}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}