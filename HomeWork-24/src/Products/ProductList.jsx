import React from 'react'

function ProductList({products}) {
  return (
    <div className="products-category">
      <h1>Products Category</h1>
      
      {products.map((product) => (
            <div key={product.id} className="product-card">
              <h2>{product.title}</h2>
              <p>Category: {product.category}</p>
              <p>Price: ${product.price}</p>
              <img src={product.thumbnail} alt={product.title} />
              <hr />
            </div>
          ))
      }
      
    </div>
  )
}

export default ProductList