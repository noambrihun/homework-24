import react, { useEffect, useState } from 'react'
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

  if(!data) {
    return <div>Loading...</div>
  }

  const filteredProducts = filter === "all" ? data.products : data.products.filter(product => product.category === filter)

  return (
    <>
    <header className="top-bar">
      <h1>Products Category</h1>
      <section className="products-container">
        <ProductFilter setFilter={setFilter} />
        <ProductList products={filteredProducts} />
      </section>
    </header>
    </>
  )
}

export default App
