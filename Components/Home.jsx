import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
    return (
        <>

            <div className='min-h-screen bg-teal-800  flex items-center justify-center'>
                <div className='flex gap-6 text-2xl '>
                    <button>
                        <Link to={"/Add"} className='bg-sky-600  px-4 py-5 rounded-2xl text-white  hover:bg-sky-900 '>
                            Add Product
                        </Link></button>
                    
                    <button></button>

                    <Link to={"/Show"} className='bg-green-500 px-4 py-5  text-white rounded-2xl hover:bg-green-900'>  Show Product</Link>
                </div>
            </div>
        </>
 );
};

export default Home;