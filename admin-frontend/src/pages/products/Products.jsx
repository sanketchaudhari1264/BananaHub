import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Products.css';

const API = 'http://localhost:5000/api/products';

function Products() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteProduct, setDeleteProduct] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('adminToken');
      const res = await fetch(API, { headers: { Authorization: `Bearer ${token}` } });
      const data = await res.json();
      if (data.success) setProducts(data.data);
    } catch {}
    setLoading(false);
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleToggleStatus = async (product) => {
    try {
      const token = localStorage.getItem('adminToken');
      await fetch(`${API}/${product._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ isActive: !product.isActive }),
      });
      fetchProducts();
    } catch {}
  };

  const handleConfirmDelete = async () => {
    setDeleting(true);
    try {
      const token = localStorage.getItem('adminToken');
      await fetch(`${API}/${deleteProduct._id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
      setDeleteProduct(null);
      fetchProducts();
    } catch {}
    setDeleting(false);
  };

  return (
    <div className="products-page">
      <div className="products-header">
        <div>
          <h1>Products</h1>
          <p>Manage fertilizer products and Q&A displayed on BananaHub</p>
        </div>
        <button type="button" className="add-product-button" onClick={() => navigate('/products/add')}>+ Add Product</button>
      </div>

      {loading ? (
        <div className="products-loading">Loading products...</div>
      ) : (
        <div className="products-table-container">
          <table className="products-table">
            <thead>
              <tr>
                <th>Product</th><th>Brand</th><th>Category</th><th>Q&As</th><th>Status</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.length === 0 ? (
                <tr><td colSpan={6} style={{textAlign:'center',padding:'40px',color:'#6a8060'}}>No products yet. Click "Add Product" to get started.</td></tr>
              ) : products.map((product) => (
                <tr key={product._id}>
                  <td className="product-name">
                    {product.mainImage && <img src={product.mainImage} alt={product.nameMr} className="product-thumb" />}
                    <span>{product.nameMr}{product.nameEn && <small> / {product.nameEn}</small>}</span>
                  </td>
                  <td>{product.brand || '—'}</td>
                  <td><span className="product-category-tag">{product.category}</span></td>
                  <td><span className="qa-count-badge">💬 {product.questions?.length || 0}</span></td>
                  <td>
                    <button type="button" className={product.isActive ? 'status-active' : 'status-inactive'} onClick={() => handleToggleStatus(product)}>
                      {product.isActive ? '● Active' : '○ Inactive'}
                    </button>
                  </td>
                  <td>
                    <div className="product-actions">
                      <button type="button" className="product-view-button" onClick={() => navigate(`/products/view/${product._id}`)}>View</button>
                      <button type="button" className="product-edit-button" onClick={() => navigate(`/products/edit/${product._id}`)}>Edit</button>
                      <button type="button" className="product-delete-button" onClick={() => setDeleteProduct(product)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {deleteProduct && (
        <div className="product-modal-overlay">
          <div className="product-delete-modal">
            <h2>Delete Product</h2>
            <p>Are you sure you want to delete this product and all its Q&A?</p>
            <div className="delete-product-info"><strong>{deleteProduct.nameMr}</strong><span>{deleteProduct.brand}</span></div>
            <div className="product-modal-actions">
              <button type="button" className="product-cancel-button" onClick={() => setDeleteProduct(null)}>Cancel</button>
              <button type="button" className="product-confirm-delete-button" onClick={handleConfirmDelete} disabled={deleting}>{deleting ? 'Deleting...' : 'Yes, Delete'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Products;