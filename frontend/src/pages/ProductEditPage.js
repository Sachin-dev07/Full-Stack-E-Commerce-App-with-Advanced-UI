import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useEffect } from 'react';
import { useToast } from '../context/ToastContext';
import { useNavigate } from 'react-router-dom';
import { editProduct } from '../services/ProductCRUDService';
import generateFootPrintTag from '../services/carbonFootPrint';
import './ProductAddPage.css';

const ProductEditPage = () => {

    const [product, setProduct] = useState(null);
    const [name, setName] = useState('');
    const [image, setImage] = useState('');
    const [category, setCategory] = useState('');
    const [price, setPrice] = useState('');
    const [carbonFootprint, setCarbonFootprint] = useState('');
    const [footPrintTag, setFootPrintTag] = useState('');
    const [description, setDescription] = useState('');
    const [ddescription, setdDescription] = useState('');
    const [dspecs, setdSpecs] = useState([]);

    const navigate = useNavigate();
    const { showToast } = useToast();

    const { id } = useParams();
    // const product = fetchProduct(id);
    const loadProduct = async () => {
        const data = await fetch(`http://localhost:5000/mockProduct/${id}`);
        const res = await data.json();
        setProduct(res);
    }

    useEffect(() => {
        loadProduct();
    }, [id]);

    useEffect(() => {
        const tag = generateFootPrintTag(carbonFootprint);
        setFootPrintTag(tag);
    }, [carbonFootprint]);

    //loads after product loads
    useEffect(() => {
        if (product) {
            setName(product.name);
            setImage(product.image );
            setCategory(product.category);
            setPrice(product.price);
            setCarbonFootprint(product.carbonFootprint);
            setFootPrintTag(product.footPrintTags);
            setDescription(product.description);
            setdDescription(product.details?.description);
            setdSpecs(product.details?.specs);
        }
    }, [product]);

    const submitForm = async(e) => {
        e.preventDefault();
        const updatedProduct = {
            id:product.id,
            name,
            image,
            category,
            price,
            carbonFootprint,
            footPrintTag,
            description,
            details: {
                description: ddescription,
                specs: dspecs,
            }
        }
        editProduct(updatedProduct);
        showToast('Product Updated successfully', 'success');
        return navigate(`/ProductPage/${id}`)
    }

    return (
        <>
        <div className="add-product-container">
            <h2>Edit Product</h2>
            
            <form className='add-product-form' onSubmit={submitForm}>
                <input type='text' name='image' placeholder='Enter image url'
                required
                value={image}
                onChange={e => setImage(e.target.value)}
                />
                <label htmlFor='name'>Name: </label>
                <input type='text' name='name'
                required
                value={name}
                onChange={e => setName(e.target.value)}
                />
                <label htmlFor='category'>Category: </label>
                <input type='text' name='category'
                required
                value={category}
                onChange={e => setCategory(e.target.value)}
                />
                <label htmlFor='price'>Price: </label>
                <input type='number' name='price'
                required
                value={price}
                onChange={e => setPrice(e.target.value)} />
                <label>Carbon Footprint (kg CO₂):</label>
                <input
                type="number"
                step="0.1"
                value={carbonFootprint}
                onChange={(e) => setCarbonFootprint(e.target.value)}
                required
                />
                <label>FootPrint Tag:</label>
                <input
                type="text"
                value={footPrintTag}
                readOnly
                />
                <label htmlFor='description'>Description: </label>
                <textarea type='text' name='description'
                required
                value={description}
                onChange={e => setDescription(e.target.value)}
                />
                <label htmlFor='productHighlight'>Product Highlight: </label>
                <textarea type='text' name='productHighlight'
                required
                value={ddescription}
                onChange={e => setdDescription(e.target.value)}
                />
                <label htmlFor='specs'>Specs: </label>
                <textarea type='text' name='specs'
                required
                value={dspecs.join(',')}
                onChange={e => setdSpecs(e.target.value.split(','))}
                />
                <button type='submit'>Update Product</button>
            </form>
        </div>
        </>
    )
}

export default ProductEditPage;