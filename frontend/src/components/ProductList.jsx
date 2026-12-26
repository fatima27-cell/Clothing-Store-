
import { useState, useEffect } from 'react'
import ProductCard from './ProductCard'

function ProductList({ onAddToCart }) {

  const [search, setSearch] = useState('')
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {

    async function fetchProducts() {
      try {
        const response = await fetch(
       'https://clothing-store.whf.bz/get_products.php'
        )
        

        if (!response.ok) {
          throw new Error('Failed to fetch products')
        }

        const data = await response.json()

        // Arrange products in alternating Men/Women order
        const productOrder = [1, 6, 2, 7, 3, 8, 4, 9, 5, 10]

        const sortedProducts = productOrder
          .map(id => data.find(product => product.id === id))
          .filter(Boolean)

        const formattedProducts = sortedProducts.map(product => ({
          ...product,
          price: Number(product.price),
          image: product.image_url
        }))

        setProducts(formattedProducts)

      } catch (err) {
        setError('Unable to load products. Please check your connection.')
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()

  }, [])

  const normalizedSearch = search.trim().toLowerCase()

 const filteredProducts = products.filter((product) => {
  const category = product.category.toLowerCase()
  const name = product.name.toLowerCase()
  if (normalizedSearch === 'men' || normalizedSearch === "men's") {
    return category === 'men'
  }
  // Search only Women's products
  if (normalizedSearch === 'women' || normalizedSearch === "women's") {
    return category === 'women'
  }
  // Normal search by product name or category
  return name.includes(normalizedSearch) ||
         category.includes(normalizedSearch)
})
  if (loading) {
    return (
      <p className="text-center py-5">
        Loading products...
      </p>
    )
  }

  if (error) {
    return (
      <p className="text-center text-danger py-5">
        {error}
      </p>
    )
  }

  return (
    <section className="container py-5">

      <h2 className="text-center fw-bold mb-4">
        Our Products
      </h2>

      <input
        type="text"
        className="form-control mb-4"
        placeholder="Search products by name or category..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="row g-4">

        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))
        ) : (
          <p className="text-center">
            No products found.
          </p>
        )}

      </div>
    </section>
  )
}

export default ProductList
