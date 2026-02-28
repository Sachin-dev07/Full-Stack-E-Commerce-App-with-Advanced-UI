import { useState, useEffect } from 'react';
import './ProductAddPage.css';
import { useToast } from '../context/ToastContext';
import { useNavigate } from 'react-router-dom';
import generateFootPrintTag from '../services/carbonFootPrint';

const ProductAddPage = () => {

    const [image, setImage] = useState();
    const [name, setName] = useState();
    const [category, setcategory] = useState();
    const [price, setprice] = useState();
    const [carbonFootprint, setCarbonFootprint] = useState('');
    const [footPrintTag, setFootPrintTag] = useState('');
    const [description, setdescription] = useState();
    const [ddescription, setddescription] = useState();
    const [dspecs, setdspecs] = useState([]);

    const { showToast } = useToast();
    const navigate = useNavigate();

    const submitForm = async(e) => {
        e.preventDefault();
        const newProduct = {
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
        const data = await fetch('http://localhost:5000/mockProduct',{
            method: 'POST',
            headers: {
                'Content-Type' : 'application/json'
            },
            body: JSON.stringify(newProduct)
        })
        showToast('New Product created','success');
        return navigate('/')
    }

    useEffect(() => {
        const tag = generateFootPrintTag(carbonFootprint);
        setFootPrintTag(tag);
    }, [carbonFootprint]);

    return (
        <>
        <div className="add-product-container">
            <h2>Create New Product</h2>
            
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
                onChange={e => setcategory(e.target.value)}
                />
                <label htmlFor='price'>Price: </label>
                <input type='number' name='price'
                required
                value={price}
                onChange={e => setprice(e.target.value)} />
                <label>Carbon Footprint (kg CO₂):</label>
                <input
                type="number"
                step="0.1"
                value={carbonFootprint}
                onChange={(e) => setCarbonFootprint(e.target.value)}
                required
                />
                <label htmlFor='description'>Description: </label>
                <textarea type='text' name='description'
                required
                value={description}
                onChange={e => setdescription(e.target.value)}
                />
                <label htmlFor='productHighlight'>Product Highlight: </label>
                <textarea type='text' name='productHighlight'
                required
                value={ddescription}
                onChange={e => setddescription(e.target.value)}
                />
                <label htmlFor='specs'>Specs: </label>
                <textarea type='text' name='specs'
                required
                value={dspecs}
                onChange={e => setdspecs(e.target.value.split(','))}
                />
                <button type='submit'>Add Product</button>
            </form>
        </div>
        </>
    )
}

export default ProductAddPage