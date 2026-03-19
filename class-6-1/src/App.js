// import React from 'react'
import { useState } from "react"
import "./App.css"
import Cart from "./Cart"
export default function App() {

  const [data,setData]= useState({
    id:12,
    name:"Vishnu mahor",
    age:24
  })
  return (
    <div>
  

      {/* <Cart data={data} changeInfo={setData} /> */}
      <Cart data={data} changeInfo={setData} />
    
    </div>
  )
}







