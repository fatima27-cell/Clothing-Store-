import ProductList from '../components/ProductList'

function Products({ onAddToCart }) {
  return (
    <main>
      <ProductList onAddToCart={onAddToCart} />
    </main>
  )
}

export default Products