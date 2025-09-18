import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Showproducts = () => {
    const [product, setProduct] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = () => {
        axios.get("http://localhost:5000/Product")
            .then((res) => {
                setProduct(res.data);
            })
            .catch((err) => {
                console.error("Error fetching products:", err);
            });
    };

    const deleteProduct = async (id) => {
        if (window.confirm("Are you sure you want to delete this product?")) {
            try {
                await axios.delete(`http://localhost:5000/Product/${id}`);
                fetchProducts();
            } catch (error) {
                console.error("Error deleting product:", error);
            }
        }
    };

    return (
        <>
            <div className='min-h-screen bg-red-800 p-6'>
                <h2 className='text-center font-semibold text-2xl text-white mb-6'>Product List</h2>

                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>
                    {product.map((p, i) => (
                        <div key={i} className='bg-white shadow-2xl rounded-2xl overflow-hidden'>
                            <img
                                src={p.image}
                                alt={p.name}
                                className="w-full h-48 object-cover"
                            />
                            <div className="p-4">
                                <h3 className="font-bold text-lg">{p.name}</h3>
                                <p className="text-gray-700">
                                    <b>Category: </b>{p.category}
                                </p>
                                <p className="text-green-600 font-bold mt-2">₹{p.price}</p>
                                <p className="font-semibold mt-2">
                                    <b>Description: </b>{p.description}
                                </p>


                                <div className="flex justify-between mt-4">

                                    <button
                                        onClick={() => deleteProduct(p.id)}
                                        className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-all"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <Link
                    to={"/"}
                    className='bg-teal-500 mt-6 inline-block text-white px-6 py-3 rounded-xl hover:bg-yellow-800 transition-all'
                >
                    Back
                </Link>
            </div>
        </>
    );
};

export default Showproducts;
