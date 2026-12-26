
import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Home from './pages/Home'
import Products from './pages/Products'
import Cart from './pages/Cart'

function App() {

  // Load saved cart data
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem('cartItems')
    return savedCart ? JSON.parse(savedCart) : []
  })

  // Save cart data
  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems))
  }, [cartItems])

  // Add product to cart
  function handleAddToCart(product) {
    const existingProduct = cartItems.find(
      (item) => item.id === product.id
    )

    if (existingProduct) {
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      )
    } else {
      setCartItems([
        ...cartItems,
        { ...product, quantity: 1 }
      ])
    }
  }

  // Remove product
  function handleRemove(id) {
    setCartItems(
      cartItems.filter((item) => item.id !== id)
    )
  }

  // Update quantity
  function handleUpdateQuantity(id, change) {
    setCartItems(
      cartItems.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: Math.max(1, item.quantity + change)
            }
          : item
      )
    )
  }

  // Calculate cart count
  const cartCount = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  )

  return (
    <>
      <Navbar cartCount={cartCount} />

      <Routes>

        {/* Home Page */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* Products Page */}
        <Route
          path="/products"
          element={
            <Products onAddToCart={handleAddToCart} />
          }
        />

        {/* Cart Page */}
        <Route
          path="/cart"
          element={
            <Cart
              cartItems={cartItems}
              onRemove={handleRemove}
              onUpdateQuantity={handleUpdateQuantity}
            />
          }
        />

      </Routes>
    </>
  )
}

export default App
