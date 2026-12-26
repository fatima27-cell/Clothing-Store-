
import { useState } from 'react'

function Cart({ cartItems, onRemove, onUpdateQuantity }) {
  const [customerName, setCustomerName] = useState('')
  const [phone, setPhone] = useState('')
  const [orderMessage, setOrderMessage] = useState('')

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  function handleCheckout(event) {
    event.preventDefault()

    if (customerName.trim() === '' || phone.trim() === '') {
      alert('Please enter your name and phone number.')
      return
    }

    if (!/^[0-9]{11}$/.test(phone.trim())) {
      alert('Please enter a valid 11-digit phone number.')
      return
    }

    setOrderMessage(
      `Thank you, ${customerName}! Your order has been confirmed.`
    )

    setCustomerName('')
    setPhone('')
  }

  return (
    <main
      className="container-fluid py-5"
      style={{ backgroundColor: '#A8B99A', minHeight: '80vh' }}
    >
      <div className="container">
        <h1 className="text-center mb-4">Shopping Cart</h1>

        {cartItems.length === 0 ? (
          <div className="bg-white rounded-3 p-5 text-center">
            <h4>Your cart is empty</h4>
            <p>Add some products to your cart first.</p>
          </div>
        ) : (
          <div className="row g-4">
            <div className="col-lg-8">
              {cartItems.map(item => (
                <div
                  className="card border-0 shadow-sm p-3 mb-3"
                  key={item.id}
                >
                  <div className="row align-items-center g-3">
                    <div className="col-4 col-md-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="img-fluid rounded"
                        style={{
                          width: '100%',
                          height: '130px',
                          objectFit: 'contain'
                        }}
                      />
                    </div>

                    <div className="col-8 col-md-9">
                      <h5>{item.name}</h5>
                      <p>Category: {item.category}</p>
                      <p>Rs. {item.price}</p>

                      <div className="d-flex align-items-center gap-2 flex-wrap">
                        <button
                          className="btn btn-outline-success btn-sm"
                          onClick={() => onUpdateQuantity(item.id, -1)}
                        >
                          −
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          className="btn btn-outline-success btn-sm"
                          onClick={() => onUpdateQuantity(item.id, 1)}
                        >
                          +
                        </button>

                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => onRemove(item.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="col-lg-4">
              <div className="card border-0 shadow-sm p-4">
                <h4>Order Summary</h4>
                <hr />

                <div className="d-flex justify-content-between">
                  <span>Subtotal</span>
                  <span>Rs. {total}</span>
                </div>

                <hr />

                <div className="d-flex justify-content-between fw-bold">
                  <span>Total</span>
                  <span>Rs. {total}</span>
                </div>

                <hr />

                <h5 className="mb-3">Checkout Details</h5>

                <form onSubmit={handleCheckout}>
                  <div className="mb-3">
                    <label className="form-label">Customer Name</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter your name"
                      value={customerName}
                      onChange={e => setCustomerName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Phone Number</label>
                    <input
                      type="tel"
                      className="form-control"
                      placeholder="03XXXXXXXXX"
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      pattern="[0-9]{11}"
                      maxLength="11"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn w-100"
                    style={{
                      backgroundColor: '#52694D',
                      color: '#FFFFFF'
                    }}
                  >
                    Place Order
                  </button>
                </form>

                {orderMessage && (
                  <div className="alert alert-success mt-3 mb-0">
                    {orderMessage}
                  </div>
                )}

                <small className="text-muted mt-3">
                  This is a simulated checkout. No real payment is required.
                </small>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}

export default Cart
