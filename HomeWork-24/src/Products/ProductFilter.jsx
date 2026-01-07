import React from 'react'

function ProductFilter({setFilter}) {
  return (
 <div className="products-category">
        <select onChange={(e) => setFilter(e.target.value)}>    
            <option value="all">All</option>
            <option value="beauty">Beauty</option>
            <option value="fragrances">Fragrances</option>
            <option value="skincare">Skincare</option>
            <option value="groceries">Groceries</option>
        </select>
          
    </div>
        
  )
      
      }             


export default ProductFilter