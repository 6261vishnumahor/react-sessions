import React from 'react'
import SingleCart from './SingleCart'

function CartContainer({data}) {

  return (
    <div>
      <SingleCart data={data}></SingleCart>
    </div>
  )
}

export default CartContainer
