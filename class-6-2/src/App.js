import React from 'react'
// import { useState } from "react"
import "./App.css"
import CartContainer from './CartContainer';
export default function App() {

  const data = [
    {
      id: 1,
      name: "Laptop",
      price: 50000,
      img: "https://via.placeholder.com/150"
    },

    {
      id: 2,
      name: "Phone",
      price: 20000,
      img: "https://via.placeholder.com/150"
    },

    {
      id: 3,
      name: "Headphones",
      price: 3000,
      img: "https://via.placeholder.com/150"
    },
    {
      id: 4,
      name: "Watch",
      price: 2500,
      img: "https://via.placeholder.com/150"
    },
    {
      id: 5,
      name: "Shoes",
      price: 4000,
      img: "https://via.placeholder.com/150"
    },
    {
      id: 6,
      name: "Bag",
      price: 1500,
      img: "https://via.placeholder.com/150"
    }
  ];

  return (
    <div>
      <CartContainer data={data}/>

    </div>
  )
}







