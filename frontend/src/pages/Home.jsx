import { useNavigate } from 'react-router-dom'
function Home() {
  const navigate = useNavigate()
  return (
    <div style={{ backgroundColor: '#A8B99A' }}>

      {/* Hero Section */}
      <section
        className="container-fluid py-5 px-3"
        style={{ backgroundColor: '#A8B99A' }}
      >
        <div
          className="container text-center py-4 rounded-3"
          style={{ backgroundColor: '#F7F8F4' }}
        >
          {/* Store Logo */}
          <img
            src="/images/storelogo.jpg"
            alt="Clothing Store Logo"
            className="img-fluid mb-4"
            style={{
              width: '100%',
              maxWidth: '450px',
              height: '250px',
              objectFit: 'contain'
            }}
          />

          <h1
            className="mb-3"
            style={{
              color: '#29372B',
              fontFamily: 'Georgia, serif',
              fontWeight: 'bold'
            }}
          >
            Find Your Style
          </h1>

          <p className="mb-4" style={{ color: '#465443' }}>
            Explore our latest clothing collection.
          </p>

          <button
            className="btn px-4 py-2"
            onClick={() => navigate('/products')}
            style={{
              backgroundColor: '#52694D',
              color: '#FFFFFF',
              border: 'none'
            }}
          >
            Shop Now
          </button>
        </div>
      </section>

      {/* Shop By Category */}
      <section className="container py-4">
        <h2
          className="text-center mb-4"
          style={{
            color: '#29372B',
            fontFamily: 'Georgia, serif',
            fontWeight: 'bold'
          }}
        >
          Shop By Category
        </h2>

        <div className="row justify-content-center g-3">

          {/* Men's Category */}
          <div className="col-md-5">
            <div
              className="card text-center h-100 p-4"
              style={{ border: 'none' }}
            >
              <h4 style={{ color: '#29372B' }}>
                Men's Clothing
              </h4>
              <p style={{ color: '#465443' }}>
                Explore men's fashion.
              </p>
              <button
                className="btn mt-auto"
                onClick={() => navigate('/products')}
                style={{
                  backgroundColor: '#52694D',
                  color: '#FFFFFF'
                }}
              >
                Explore
              </button>
            </div>
          </div>

          {/* Women's Category */}
          <div className="col-md-5">
            <div
              className="card text-center h-100 p-4"
              style={{ border: 'none' }}
            >
              <h4 style={{ color: '#29372B' }}>
                Women's Clothing
              </h4>
              <p style={{ color: '#465443' }}>
                Discover women's styles.
              </p>
              <button
                className="btn mt-auto"
                onClick={() => navigate('/products')}
                style={{
                  backgroundColor: '#52694D',
                  color: '#FFFFFF'
                }}
              >
                Explore
              </button>
            </div>
          </div>

        </div>
      </section>

    </div>
  )
}

export default Home
