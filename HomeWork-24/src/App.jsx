import { useEffect, useState ,useMemo} from 'react'
import ProductFilter from './Products/ProductFilter'
import ProductList from './Products/ProductList'
import './App.css'

function App() {
  const[data,setData] = useState(null)
  const[filter,setFilter] = useState("all")

  useEffect(() => {
    const fetchData = async () => {
        const response = await fetch('https://dummyjson.com/products')
        const json = await response.json()
        setData(json)
        console.log(json)
    }
    fetchData()
  }, [])

  useEffect(() =>{
console.log(data);

  },[data])


 const filteredProducts = useMemo(() => {
  if (!data) return [];

  return filter === "all"
    ? data.products
    : data.products.filter(
        product => product.category === filter
      );
}, [data, filter]);


  return (
    <div className='page'>
    <header className="top-bar">
      <h1>Products Category</h1>
      <div className='filter-row'>
        <ProductFilter setFilter={setFilter} />
        <ProductList products={filteredProducts} />
        </div>
   </header>
    </div>
  )
}

export default App
