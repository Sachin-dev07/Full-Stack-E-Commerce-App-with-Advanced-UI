import { useState } from 'react';
import './ProductAddPage.css';

const ProductAddPage = () => {
    // {
    // "id": 1,
    // "name": "Eco-Smart Pro Watch",
    // "image": "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&q=80&w=1000",
    // "category": "Watches",
    // "price": 199.99,
    // "description": "Sustainable smartwatch with advanced health tracking and premium design.",
    // "details": {
    //     "description": "AMOLED display, 7-day battery life, heart rate & SpO2 monitoring.",
    //     "specs": [
    //     "Display: 1.4\" AMOLED",
    //     "Battery: 300mAh",
    //     "Water Resistance: 5ATM",
    //     "Bluetooth 5.0",
    //     "GPS Enabled"
    //     ],
    //     "reviews": "Excellent battery backup! (User: Alex)"
    // }
    // },
    const [name, setName] = useState();
    const [category, setcategory] = useState();
    const [price, setprice] = useState();
    const [description, setdescription] = useState();
    const [ddescription, setddescription] = useState();
    const [dspecs, setdspecs] = useState([]);

    const submitForm = async(e) => {
        e.preventDefault();
        const newProduct = {
            name,
            category,
            price,
            description,
            details: {
                description: ddescription,
                specs: dspecs,
            }
        }
        const data = await fetch('/mockProduct',{
            method: 'POST',
            headers: {
                'Content-Type' : 'application/json'
            },
            body: JSON.stringify(newProduct)
        })
    }

    return (
        <>
        <div className="add-product-container">
            <form className='add-product-form'>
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