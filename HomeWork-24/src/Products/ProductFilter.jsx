import {useEffect,useRef} from 'react'

function ProductFilter({setFilter}) {
  const selectRef = useRef(null);
  useEffect(() => {
    selectRef.current.focus();
  }, []); 
  return (
 <div className="products-category">
        <select
         ref={selectRef}
         onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All</option>
            <option value="beauty">Beauty</option>
            <option value="fragrances">Fragrances</option>
            <option value="groceries">Groceries</option>
        </select>
          
    </div>
        
  )
      
      }             


export default ProductFilter