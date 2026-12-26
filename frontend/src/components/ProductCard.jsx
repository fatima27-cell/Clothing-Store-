
function ProductCard({ product, onAddToCart }) {
  return (
    <div className="col-md-4 col-lg-3">
      <div className="card h-100 shadow-sm">

        <img
          src={product.image}
          className="card-img-top"
          alt={product.name}
          style={{ height: '250px', objectFit: 'cover' }}
        />

        <div className="card-body">
          <h5 className="card-title">{product.name}</h5>

          <p className="text-muted">
            {product.category}
          </p>

          <h6 className="fw-bold">
            Rs. {product.price}
          </h6>

          <button
            className="btn btn-dark w-100"
            onClick={() => onAddToCart(product)}
          >
            Add to Cart
          </button>
        </div>

      </div>
    </div>
  )
}

export default ProductCard
