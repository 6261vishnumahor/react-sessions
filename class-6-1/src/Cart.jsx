import React from 'react'

function Cart(props) {
    const {id,name,age}=props.data
    const changeInfo= props.changeInfo
  return (
    <div>
      <p> My id :{id}</p>
      <p> My Name :{name}</p>
      <p>My Age :{age}</p>
      <button onClick={()=>{changeInfo({...props.data,name:"rohan"})}}>change</button>
    </div>
  )
}

export default Cart
