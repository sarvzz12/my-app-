import React from 'react'

function product({name,price,rating}) {
  return (
    <div>
      <h2>{name}</h2>
      <p>Price: ${price}</p>
      <p>Rating: {rating}</p>
    </div>
  )
}

export default product
