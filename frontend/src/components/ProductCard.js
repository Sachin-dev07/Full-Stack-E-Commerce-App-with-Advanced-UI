import { React, useState } from 'react';
import { addToCart } from '../services/cartService';
import { useToast } from '../context/ToastContext';
import './ProductCard.css'; 
/**
 * Product Card Component
 * Displays individual product with add to cart functionality
 */
function ProductCard({ product }) {
    const { showToast } = useToast();
    const [quantity, setQuantity] = useState(1);
    const [loading, setLoading] = useState(false);

    const handleAddToCart = async () => {
        setLoading(true);
        try {
            await addToCart(product.id, quantity);
            showToast(`Added ${quantity} x ${product.name} to cart!`, 'success');
        } catch (error) {
            showToast('Please login to add items to cart', 'error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="product-card">
            <div className="product-img-container">
                    <img src={product.image} alt={product.name} width='200px'/>
            </div>
            <div className='product-info'>
                <span className="product-category">{product.category}</span>
                <a href={`http://localhost:3000/ProductPage/${product.id}`}><p className={`product-stock ${product.stock < 10 ? 'low-stock' : ''}`}>{product.name}|{product.description}|${product.price}|{product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}</p></a>
                <hr/>
                <span className="carbon-footPrintTag">{product.footPrintTag}</span>
            </div>

            <div className='add-button'>
                <button
                    onClick={handleAddToCart}
                    disabled={loading || product.stock === 0}
                    className="add-to-cart-btn">
                    {loading ? 'Adding...' : 'Add to Cart'}
                </button>
            </div>
        </div>
    );
}

export default ProductCard;
