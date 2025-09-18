 import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const Edit = () => {
  const { id } = useParams(); // URL mathi product id lese
  const navigate = useNavigate();

  const [item, setItem] = useState({
    name: "",
    price: "",
    category: "",
    image: "",
    description: "",
  });

  // ✅ Fetch product by ID for edit
  useEffect(() => {
    axios
      .get(`http://localhost:5000/products/${id}`)
      .then((res) => {
        setItem(res.data);
      })
      .catch((err) => console.log(err));
  }, [id]);

  // ✅ Handle input change
  const handleChange = (e) => {
    setItem({ ...item, [e.target.name]: e.target.value });
  };

  // ✅ Update product
  const handleSubmit = (e) => {
    e.preventDefault();

    axios
      .put(`http://localhost:5000/products/${id}`, item)
      .then(() => {
        alert("Product Updated Successfully ✅");
        navigate("/"); // back to home page
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <h2 className="text-3xl rounded-3xl border py-3 px-3 text-white bg-black">
        Edit Product
      </h2>
      <br />
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-5 border-2 px-10 py-10 rounded-2xl bg-white shadow-xl"
      >
        <input
          type="text"
          placeholder="Enter Product Name"
          name="name"
          value={item.name}
          onChange={handleChange}
          className="border p-3 rounded-2xl font-semibold"
        />
        <input
          type="text"
          placeholder="Enter Price"
          name="price"
          value={item.price}
          onChange={handleChange}
          className="border p-3 rounded-2xl font-semibold"
        />
        <input
          type="text"
          placeholder="Enter Category"
          name="category"
          value={item.category}
          onChange={handleChange}
          className="border p-3 rounded-2xl font-semibold"
        />
        <input
          type="text"
          placeholder="Enter Image URL"
          name="image"
          value={item.image}
          onChange={handleChange}
          className="border p-3 rounded-2xl font-semibold"
        />
        <input
          type="text"
          placeholder="Enter Description"
          name="description"
          value={item.description}
          onChange={handleChange}
          className="border p-3 rounded-2xl font-semibold"
        />

        <button
          type="submit"
          className="bg-blue-800 py-3 text-white rounded-xl hover:bg-blue-900 transition-all"
        >
          Update Product
        </button>
      </form>
    </div>
  );
};

export default Edit;
