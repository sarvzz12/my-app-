import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Card from './Card.jsx' 
import Product from './Product.jsx' 
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Card name={"protector"}/>
    <Product name={"laptop"}
    price={20}
    rating={4}/>
  </StrictMode>
)
