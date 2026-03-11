import React, { useState, useEffect } from 'react';
import { useToast } from '../context/ToastContext';
import { useNavigate } from 'react-router-dom';
import './ProductPage.css';
import { HiArrowCircleLeft } from "react-icons/hi";
import { Link } from 'react-router-dom';
import { useParams } from 'react-router-dom';
import { deleteProduct } from '../services/ProductCRUDService';
import { addToCart } from '../services/cartService';

const ProductPage = () => {

    const [product, setProducts] = useState([]);
    const { id } = useParams(); 
    const navigate = useNavigate();

    //load product
    const loadProduct = async () => {
        const data = await fetch(`http://localhost:5000/mockProduct/${id}`);
        const res = await data.json();
        setProducts(res);
    }
    useEffect(() => {
        loadProduct();
    }, [id])

    //delete product
    const onDeleteClick = (id) => {
        const confirm = window.confirm('Are you sure you want to delete this product?');
        if(!confirm) return;

        deleteProduct(id);
        showToast('successfully deleted','success');
        return navigate('/');
    }

    const { showToast } = useToast();
    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState('description');
    const [loading, setLoading] = useState(false);

    if (!product) return <div>Loading product...</div>;

    const incrementQty = () => setQuantity(prev => prev + 1);
    const decrementQty = () => setQuantity(prev => prev > 1 ? prev - 1 : 1);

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

    const handleBuyNow = () => {
        showToast(`Redirecting to checkout with ${product.name}...`, 'info');
        // Logic to redirect to checkout would go here
    };

    return (
    <div className="product-container">
        {/* Left Column: Image Section */}
        <div className="left-bar">
            <div className="product-img-container">
                <img src={product.image} alt={product.name} />
            </div>
        </div>

        {/* Right Column: Information Section */}
        <div className="right-bar">

            <div className="product-header">
                <h1>{product.name}</h1>
            </div>

            <div className="product-price-details">
                <div className="price-row">
                    <span className="current-price">${product.price}</span>
                    <span className="carbon-footprint">{product.carbonFootprint}</span>
                    <span className="carbon-footPrintTag">{product.footPrintTag}</span>
                </div>
            </div>

            <p className="product-description">{product.description}</p>

            <div className="product-buying-actions">
                <div className="quantity-selector">
                    <button className="qty-btn" onClick={decrementQty}>-</button>
                    <input type="text" className="qty-input" value={quantity} readOnly />
                    <button className="qty-btn" onClick={incrementQty}>+</button>
                </div>
                <button className="btn btn-primary" onClick={handleAddToCart}>
                    Add to Cart
                </button>
                <button className="btn btn-secondary" onClick={handleBuyNow}>
                    Buy Now
                </button>
            </div>
        </div>

        {/* Product Tabs Section */}
        <div className="product-tabs">
            <div className="tabs-nav">
                {['description', 'specs', 'reviews'].map((tab) => (
                    <div
                        key={tab}
                        className={`tab-item ${activeTab === tab ? 'active' : ''}`}
                        onClick={() => setActiveTab(tab)}
                    >
                        {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </div>
                ))}
            </div>
            <div className="tab-content">
                {activeTab === 'description' && <p>{product.details?.description}</p>}
                {activeTab === 'specs' && (
                    <ul>
                        {product.details?.specs?.map((spec, index) => (
                            <li key={index}>{spec}</li>
                        ))}
                    </ul>
                )}
                {activeTab === 'reviews' && (
                    <p>{product.details?.reviews || 'No reviews yet. Be the first to review this product!'}</p>
                )}
            </div>
        </div>
        <Link to={`/ProductEditPage/${id}`} className='btn btn-primary'>Edit Product</Link>
        <button onClick={() => onDeleteClick(id)} className='btn btn-danger'>Delete Product</button>
    </div>
    );
};

export default ProductPage;