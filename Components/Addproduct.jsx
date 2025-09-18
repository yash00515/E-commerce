import axios from 'axios';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Addproduct = () => {
  const [Item, SetItem] = useState({
    name: "",
    price: "",
    category: "",
    image: "",
    description: "",
  });

  const HandleChange = (e) => {
    SetItem({ ...Item, [e.target.name]: e.target.value });
  };

  const HandleSubmit = (e) => {
    e.preventDefault();

    if (!Item.name || !Item.price || !Item.category || !Item.image || !Item.description) {
      alert("Fill all Data");
      return;
    }

    axios.post("http://localhost:5000/Product", Item)
      .then(() => {
        alert("Product Added Successfully");
        SetItem({
          name: "",
          price: "",
          category: "",
          image: "",
          description: ""
        });
      })
      .catch((err) => {
        console.error("Error adding product:", err);
      });
  };

  return (
    <div className='min-h-screen flex flex-col items-center justify-center bg-gray-100'>
      <h2 className='text-3xl rounded-3xl border py-3 px-3 text-white bg-black hover:bg-blue-950 transition duration-1000 cursor-pointer'>
        Add new Product
      </h2>
      <br />
      <form onSubmit={HandleSubmit} className='flex flex-col gap-5 border-2 px-10 py-10 bg-white rounded-2xl shadow-xl w-full max-w-lg'>

        <input type="text" placeholder='Enter Product Name' name='name' value={Item.name} onChange={HandleChange} className='border p-3 rounded-2xl font-semibold' />

        <input type="text" placeholder='Enter Price' name='price' value={Item.price} onChange={HandleChange} className='border p-3 rounded-2xl font-semibold' />

        <input type="text" placeholder='Enter Category' name='category' value={Item.category} onChange={HandleChange} className='border p-3 rounded-2xl font-semibold' />

        <input type="text" placeholder='Enter Image URL' name='image' value={Item.image} onChange={HandleChange} className='border p-3 rounded-2xl font-semibold' />

        {Item.image && (
          <div className="flex justify-center">
            <img src={Item.image} alt="Preview" className="w-64 h-64 object-cover rounded-xl shadow-md" />
          </div>
        )}

        <textarea placeholder='Enter Description' name='description' value={Item.description} onChange={HandleChange} className='border p-3 rounded-2xl font-semibold'></textarea>

        <button type='submit' className='bg-blue-800 py-3 text-white rounded-xl hover:bg-blue-900 transition-all'>Add Product</button>
        <Link to={"/"} className='bg-green-800 py-3 text-white text-center rounded-xl hover:bg-green-900 transition-all'>Back to Home</Link>
      </form>
    </div>
  );
};

export default Addproduct;
