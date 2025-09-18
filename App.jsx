import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Components/Home'
import Addproduct from './Components/Addproduct'
import Showproducts from './Components/Showproducts'


const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/Add' element={<Addproduct />} />
          <Route path='/Show' element={<Showproducts />} />
        </Routes>
      </BrowserRouter>

    </>
  )
}

export default App
