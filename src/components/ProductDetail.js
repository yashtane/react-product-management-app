import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './ProductDetail.css';

const ProductDetail = ({ onLogout }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState({});

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await fetch(`https://fakestoreapi.com/products/${id}`);
      const data = await response.json();
      setProduct(data);
      setEditForm(data);
      setLoading(false);
    } catch (err) {
      setLoading(false);
    }
  };

  const handleEdit = async () => {
    try {
      const response = await fetch(`https://fakestoreapi.com/products/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: editForm.title,
          price: editForm.price,
          description: editForm.description,
          category: editForm.category
        })
      });
      
      if (response.ok) {
        setProduct(editForm);
        setEditing(false);
        alert('Product updated successfully!');
      }
    } catch (err) {
      alert('Failed to update product');
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        const response = await fetch(`https://fakestoreapi.com/products/${id}`, {
          method: 'DELETE'
        });
        
        if (response.ok) {
          alert('Product deleted successfully!');
          navigate('/products');
        }
      } catch (err) {
        alert('Failed to delete product');
      }
    }
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (!product) return <div className="error">Product not found</div>;

  return (
    <div className="product-detail-container">
      <header className="header">
        <button onClick={() => navigate('/products')} className="back-btn">← Back</button>
        <button onClick={onLogout} className="logout-btn">Logout</button>
      </header>

      <div className="product-detail">
        <img src={product.image} alt={product.title} />
        
        <div className="product-info">
          {editing ? (
            <div className="edit-form">
              <input
                value={editForm.title}
                onChange={(e) => setEditForm({...editForm, title: e.target.value})}
                placeholder="Title"
              />
              <input
                type="number"
                value={editForm.price}
                onChange={(e) => setEditForm({...editForm, price: e.target.value})}
                placeholder="Price"
              />
              <textarea
                value={editForm.description}
                onChange={(e) => setEditForm({...editForm, description: e.target.value})}
                placeholder="Description"
              />
              <input
                value={editForm.category}
                onChange={(e) => setEditForm({...editForm, category: e.target.value})}
                placeholder="Category"
              />
              <div className="edit-buttons">
                <button onClick={handleEdit} className="save-btn">Save</button>
                <button onClick={() => setEditing(false)} className="cancel-btn">Cancel</button>
              </div>
            </div>
          ) : (
            <div>
              <h1>{product.title}</h1>
              <p className="price">${product.price}</p>
              <p className="category">Category: {product.category}</p>
              <p className="rating">Rating: {product.rating?.rate} ({product.rating?.count} reviews)</p>
              <p className="description">{product.description}</p>
              
              <div className="action-buttons">
                <button onClick={() => setEditing(true)} className="edit-btn">Edit</button>
                <button onClick={handleDelete} className="delete-btn">Delete Product</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;