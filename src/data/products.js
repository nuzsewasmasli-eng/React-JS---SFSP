// Fetch products from JSON Server
export async function fetchProducts() {
  try {
    const response = await fetch('https://toko-produk-api.onrender.com/products');
    if (!response.ok) throw new Error('Failed to fetch products');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
}