import React from 'react'

function SingleCart({data}) {
    console.log(data)
  return (
    <div>
       <div className="card">
      <h3>{data[0].id}</h3>
      <img src={data.img} alt='' />
      <h3>{data[0].name}</h3>
      <p>₹{data[0].price}</p>
      <button>Add to Cart</button>
    </div>
    </div>
  )
}

export default SingleCart
