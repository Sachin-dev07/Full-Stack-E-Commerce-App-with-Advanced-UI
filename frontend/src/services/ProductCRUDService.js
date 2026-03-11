const fetchProduct = async(id) => {
    const data = await fetch(`http://localhost:5000/mockProduct/${id}`);
    const res = data.json();
    return res;
}

const addProduct = async(newProduct) => {
    const data = await fetch('http://localhost:5000/mockProduct',{
        method: 'POST',
        headers: {
            'Content-Type' : 'application/json'
        },
        body: JSON.stringify(newProduct)
    })
}

const editProduct = async(updatedProduct) => {
    const data = await fetch(`http://localhost:5000/mockProduct/${updatedProduct.id}`,{
        method: 'PUT',
        headers: {
            'Content-Type' : 'application/json'
        },
        body: JSON.stringify(updatedProduct),
    });
}

const deleteProduct = async(id) => {
    const data = await fetch(`http://localhost:5000/mockProduct/${id}`,{
        method: 'DELETE',
        headers: {
            'Content-Type' : 'application/json'
        },
    });
}

export {editProduct, addProduct, fetchProduct as default, deleteProduct};