import { useState } from "react"
import "./App.css"
import productsData from "./product"

function App() {
  const [products] = useState(productsData)
  const [cart, setCart] = useState([])
  const [wishlist, setWishlist] = useState([])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [productQuantity, setProductQuantity] = useState(1)
  const [showWishlist, setShowWishlist] = useState(false)
  const [showCart, setShowCart] = useState(false)
  const [showCheckout, setShowCheckout] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [orderId, setOrderId] = useState("")
  const [paymentMethod, setPaymentMethod] = useState("UPI")

  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  })

  const categories = [
    "All",
    "Audio",
    "Smart Watch",
    "Footwear",
    "Bags",
    "Fashion",
    "Gaming",
    "Accessories",
    "Electronics",
    "Lifestyle",
    "Computer",
  ]

  // =========================
  // SEARCH + FILTER
  // =========================

  const filteredProducts = products.filter((product) => {
    const search = searchTerm.trim().toLowerCase()

    const searchMatch =
      search === "" ||
      product.name.toLowerCase().includes(search) ||
      product.category.toLowerCase().includes(search) ||
      product.description.toLowerCase().includes(search)

    const categoryMatch =
      selectedCategory === "All" ||
      product.category === selectedCategory

    const wishlistMatch =
      !showWishlist || wishlist.includes(product.id)

    return searchMatch && categoryMatch && wishlistMatch
  })

  // =========================
  // CART
  // =========================

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  )

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  const addToCart = (product, quantity = 1) => {
    setCart((currentCart) => {
      const existingProduct = currentCart.find(
        (item) => item.id === product.id
      )

      if (existingProduct) {
        return currentCart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + quantity,
              }
            : item
        )
      }

      return [
        ...currentCart,
        {
          ...product,
          quantity,
        },
      ]
    })
  }

  const increaseQuantity = (id) => {
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    )
  }

  const decreaseQuantity = (id) => {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    )
  }

  const removeFromCart = (id) => {
    setCart((currentCart) =>
      currentCart.filter((item) => item.id !== id)
    )
  }

  // =========================
  // WISHLIST
  // =========================

  const toggleWishlist = (id) => {
    setWishlist((currentWishlist) =>
      currentWishlist.includes(id)
        ? currentWishlist.filter(
            (itemId) => itemId !== id
          )
        : [...currentWishlist, id]
    )
  }

  // =========================
  // PRODUCT DETAILS
  // =========================

  const openProduct = (product) => {
    setSelectedProduct(product)
    setProductQuantity(1)
    setShowCart(false)
    setShowWishlist(false)
    setShowCheckout(false)

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }

  const closeProduct = () => {
    setSelectedProduct(null)
    setProductQuantity(1)
  }

  // =========================
  // CUSTOMER
  // =========================

  const handleCustomerChange = (event) => {
    const { name, value } = event.target

    setCustomer((currentCustomer) => ({
      ...currentCustomer,
      [name]: value,
    }))
  }

  // =========================
  // ORDER
  // =========================
const placeOrder = async () => {
 if (
  !customer.name.trim() ||
  !customer.email.trim() ||
  !customer.phone.trim() ||
  !customer.address.trim()
) {
  alert("Please fill all customer details.")
  return
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

if (!emailPattern.test(customer.email)) {
  alert("Please enter a valid email address.")
  return
}

const phonePattern = /^[6-9]\d{9}$/

if (!phonePattern.test(customer.phone)) {
  alert("Please enter a valid 10-digit Indian phone number.")
  return
}

  const orderData = {
    customerName: customer.name,
    email: customer.email,
    phone: customer.phone,
    address: customer.address,
    paymentMethod: paymentMethod,
    totalAmount: cartTotal,
  }

  try {
    const response = await fetch("http://localhost:8080/api/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(orderData),
    })

    if (!response.ok) {
      throw new Error("Failed to place order")
    }

    const savedOrder = await response.json()

    setOrderId(`JARVIS-${savedOrder.id}`)
    setOrderPlaced(true)
    setShowCheckout(false)
    setShowCart(false)
    setCart([])

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  } catch (error) {
    console.error("Order error:", error)
    alert("Failed to place order. Please try again.")
  }
}

  // =========================
  // NAVIGATION
  // =========================

  const goHome = () => {
    setOrderPlaced(false)
    setSelectedProduct(null)
    setShowCart(false)
    setShowCheckout(false)
    setShowWishlist(false)
    setSearchTerm("")
    setSelectedCategory("All")

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }

  const goToProducts = () => {
    setOrderPlaced(false)
    setSelectedProduct(null)
    setShowCart(false)
    setShowCheckout(false)
    setShowWishlist(false)

    setTimeout(() => {
      document
        .getElementById("products")
        ?.scrollIntoView({
          behavior: "smooth",
        })
    }, 100)
  }

  const openCart = () => {
    setOrderPlaced(false)
    setSelectedProduct(null)
    setShowWishlist(false)
    setShowCheckout(false)
    setShowCart(true)

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }

  const openWishlist = () => {
    setOrderPlaced(false)
    setSelectedProduct(null)
    setShowCart(false)
    setShowCheckout(false)
    setShowWishlist(true)

    setTimeout(() => {
      document
        .getElementById("products")
        ?.scrollIntoView({
          behavior: "smooth",
        })
    }, 100)
  }

  const addProductFromCard = (product) => {
    addToCart(product)
    alert(`${product.name} added to cart!`)
  }

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800">

      {/* =========================
          NAVBAR
      ========================= */}

      <nav className="premium-navbar shadow-md px-6 md:px-10 py-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">

          <button
            type="button"
            onClick={goHome}
            className="jarvis-logo text-2xl font-bold text-blue-600 cursor-pointer"
          >
            JARVIS
          </button>

          <div className="hidden md:flex items-center gap-8">

            <button
              type="button"
              onClick={goHome}
              className="nav-link text-gray-700 cursor-pointer"
            >
              Home
            </button>

            <button
              type="button"
              onClick={goToProducts}
              className="nav-link text-gray-700 cursor-pointer"
            >
              Products
            </button>

            <button
              type="button"
              onClick={openWishlist}
              className="nav-link text-gray-700 cursor-pointer"
            >
              ❤️ Wishlist ({wishlist.length})
            </button>

            <button
              type="button"
              onClick={openCart}
              className="nav-link text-gray-700 cursor-pointer"
            >
              🛒 Cart ({cartCount})
            </button>

          </div>

          <button
            type="button"
            onClick={openCart}
            className="md:hidden bg-blue-600 text-white px-4 py-2 rounded-lg cursor-pointer"
          >
            🛒 {cartCount}
          </button>

        </div>
      </nav>

      {/* =========================
          ORDER SUCCESS
      ========================= */}

      {orderPlaced && (
        <section className="min-h-[85vh] flex items-center justify-center px-6">

          <div className="bg-white rounded-3xl shadow-2xl p-10 md:p-14 max-w-xl w-full text-center fade-in">

            <div className="success-icon text-7xl mb-6">
              🎉
            </div>

            <p className="text-blue-600 font-semibold tracking-widest">
              JARVIS
            </p>

            <h2 className="text-4xl font-bold text-green-600 mt-3">
              Order Placed!
            </h2>

            <p className="text-gray-500 mt-4">
              Your order has been successfully placed.
            </p>

            <div className="bg-gray-50 rounded-2xl p-6 mt-8">

              <p className="text-gray-400 text-sm">
                ORDER ID
              </p>

              <p className="text-xl font-bold text-blue-600 mt-2">
                {orderId}
              </p>

              <div className="border-t my-5" />

              <p className="text-gray-400 text-sm">
                PAYMENT METHOD
              </p>

              <p className="font-semibold mt-2">
                {paymentMethod}
              </p>

            </div>

            <button
              type="button"
              onClick={goHome}
              className="premium-button mt-8 bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold cursor-pointer"
            >
              Continue Shopping
            </button>

          </div>

        </section>
      )}

      {/* =========================
          PRODUCT DETAILS
      ========================= */}

      {!orderPlaced && selectedProduct && (
        <section className="px-6 py-12">

          <div className="max-w-6xl mx-auto">

            <button
              type="button"
              onClick={closeProduct}
              className="mb-8 bg-white shadow-sm px-5 py-3 rounded-xl hover:shadow-md cursor-pointer"
            >
              ← Back to Products
            </button>

            <div className="bg-white rounded-3xl shadow-xl p-6 md:p-10 grid md:grid-cols-2 gap-10 fade-in">

              <div className="overflow-hidden rounded-2xl">

                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="detail-image w-full h-[450px] object-cover rounded-2xl"
                  onError={(event) => {
                    event.currentTarget.style.display = "none"
                  }}
                />

              </div>

              <div className="flex flex-col justify-center">

                <span className="text-blue-600 font-semibold">
                  {selectedProduct.category}
                </span>

                <h2 className="text-4xl font-bold mt-3">
                  {selectedProduct.name}
                </h2>

                <p className="text-3xl font-bold text-blue-600 mt-6">
                  ₹{selectedProduct.price.toLocaleString("en-IN")}
                </p>

                <p className="text-gray-500 leading-7 mt-6">
                  {selectedProduct.description}
                </p>

                <div className="mt-8">

                  <p className="font-semibold mb-3">
                    Quantity
                  </p>

                  <div className="flex items-center gap-4">

                    <button
                      type="button"
                      onClick={() =>
                        setProductQuantity((q) =>
                          q > 1 ? q - 1 : 1
                        )
                      }
                      className="bg-gray-100 hover:bg-gray-200 w-11 h-11 rounded-xl text-xl cursor-pointer"
                    >
                      −
                    </button>

                    <span className="text-xl font-bold min-w-[30px] text-center">
                      {productQuantity}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        setProductQuantity((q) => q + 1)
                      }
                      className="bg-blue-600 text-white w-11 h-11 rounded-xl text-xl cursor-pointer"
                    >
                      +
                    </button>

                  </div>

                </div>

                <div className="border-t mt-8 pt-6 flex justify-between items-center">

                  <span className="font-semibold">
                    Total
                  </span>

                  <span className="text-2xl font-bold text-blue-600">
                    ₹
                    {(
                      selectedProduct.price *
                      productQuantity
                    ).toLocaleString("en-IN")}
                  </span>

                </div>

                <button
                  type="button"
                  onClick={() => {
                    addToCart(
                      selectedProduct,
                      productQuantity
                    )

                    alert("Product added to cart!")
                  }}
                  className="premium-button w-full mt-7 bg-blue-600 text-white py-4 rounded-xl font-semibold cursor-pointer"
                >
                  🛒 Add to Cart
                </button>

              </div>

            </div>

          </div>

        </section>
      )}

      {/* =========================
          CART
      ========================= */}

      {!orderPlaced &&
        !selectedProduct &&
        showCart && (

          <section className="px-6 py-12 fade-in">

            <div className="max-w-6xl mx-auto">

              <button
                type="button"
                onClick={goToProducts}
                className="mb-8 bg-white shadow-sm px-5 py-3 rounded-xl cursor-pointer"
              >
                ← Continue Shopping
              </button>

              <h2 className="text-4xl font-bold mb-10">
                Shopping Cart 🛒
              </h2>

              {cart.length === 0 ? (

                <div className="bg-white rounded-3xl shadow-md p-14 text-center">

                  <div className="text-7xl">
                    🛒
                  </div>

                  <h3 className="text-2xl font-bold mt-5">
                    Your cart is empty
                  </h3>

                  <p className="text-gray-500 mt-2">
                    Add something you love.
                  </p>

                  <button
                    type="button"
                    onClick={goToProducts}
                    className="premium-button mt-7 bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold cursor-pointer"
                  >
                    Shop Now
                  </button>

                </div>

              ) : (

                <div className="grid lg:grid-cols-3 gap-8">

                  <div className="lg:col-span-2 space-y-5">

                    {cart.map((item) => (

                      <div
                        key={item.id}
                        className="cart-item bg-white rounded-2xl shadow-md p-5 flex flex-col sm:flex-row items-center gap-5"
                      >

                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-28 h-28 object-cover rounded-xl"
                          onError={(event) => {
                            event.currentTarget.style.display = "none"
                          }}
                        />

                        <div className="flex-1 text-center sm:text-left">

                          <span className="text-xs text-blue-600 font-semibold">
                            {item.category}
                          </span>

                          <h3 className="font-bold text-lg mt-1">
                            {item.name}
                          </h3>

                          <p className="text-blue-600 font-bold mt-2">
                            ₹{item.price.toLocaleString("en-IN")}
                          </p>

                        </div>

                        <div className="flex items-center gap-3">

                          <button
                            type="button"
                            onClick={() =>
                              decreaseQuantity(item.id)
                            }
                            className="bg-gray-100 hover:bg-gray-200 w-9 h-9 rounded-lg cursor-pointer"
                          >
                            −
                          </button>

                          <span className="font-bold">
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            onClick={() =>
                              increaseQuantity(item.id)
                            }
                            className="bg-blue-600 text-white w-9 h-9 rounded-lg cursor-pointer"
                          >
                            +
                          </button>

                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            removeFromCart(item.id)
                          }
                          className="text-red-500 hover:text-red-700 cursor-pointer"
                        >
                          Remove
                        </button>

                      </div>

                    ))}

                  </div>

                  <div className="checkout-card bg-white rounded-2xl shadow-md p-7 h-fit">

                    <h3 className="text-2xl font-bold">
                      Order Summary
                    </h3>

                    <div className="flex justify-between mt-7 text-gray-600">
                      <span>Items</span>
                      <span>{cartCount}</span>
                    </div>

                    <div className="flex justify-between mt-4 text-gray-600">
                      <span>Subtotal</span>
                      <span>
                        ₹{cartTotal.toLocaleString("en-IN")}
                      </span>
                    </div>

                    <div className="flex justify-between mt-4 text-gray-600">
                      <span>Delivery</span>
                      <span className="text-green-600 font-semibold">
                        FREE
                      </span>
                    </div>

                    <div className="border-t mt-6 pt-6 flex justify-between text-xl font-bold">

                      <span>Total</span>

                      <span className="text-blue-600">
                        ₹{cartTotal.toLocaleString("en-IN")}
                      </span>

                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setShowCart(false)
                        setShowCheckout(true)

                        window.scrollTo({
                          top: 0,
                          behavior: "smooth",
                        })
                      }}
                      className="premium-button w-full bg-blue-600 text-white py-4 rounded-xl mt-7 font-semibold cursor-pointer"
                    >
                      Proceed to Checkout
                    </button>

                  </div>

                </div>

              )}

            </div>

          </section>
        )}

      {/* =========================
          CHECKOUT
      ========================= */}

      {!orderPlaced &&
        !selectedProduct &&
        showCheckout && (

          <section className="px-6 py-12 fade-in">

            <div className="max-w-5xl mx-auto">

              <button
                type="button"
                onClick={() => {
                  setShowCheckout(false)
                  setShowCart(true)
                }}
                className="mb-8 bg-white shadow-sm px-5 py-3 rounded-xl cursor-pointer"
              >
                ← Back to Cart
              </button>

              <div className="grid lg:grid-cols-2 gap-8">

                <div className="checkout-card bg-white rounded-2xl shadow-md p-8">

                  <h2 className="text-3xl font-bold mb-7">
                    Delivery Details
                  </h2>

                  <div className="space-y-5">

                    <input
                      type="text"
                      name="name"
                      value={customer.name}
                      onChange={handleCustomerChange}
                      placeholder="Full Name"
                      className="premium-search w-full border border-gray-200 rounded-xl px-4 py-4 outline-none"
                    />

                    <input
                      type="email"
                      name="email"
                      value={customer.email}
                      onChange={handleCustomerChange}
                      placeholder="Email Address"
                      className="premium-search w-full border border-gray-200 rounded-xl px-4 py-4 outline-none"
                    />

                    <input
                      type="tel"
                      name="phone"
                      value={customer.phone}
                      onChange={handleCustomerChange}
                      placeholder="Phone Number"
                      className="premium-search w-full border border-gray-200 rounded-xl px-4 py-4 outline-none"
                    />

                    <textarea
                      name="address"
                      value={customer.address}
                      onChange={handleCustomerChange}
                      placeholder="Delivery Address"
                      rows="5"
                      className="premium-search w-full border border-gray-200 rounded-xl px-4 py-4 outline-none resize-none"
                    />

                  </div>

                </div>

                <div className="checkout-card bg-white rounded-2xl shadow-md p-8">

                  <h2 className="text-3xl font-bold mb-7">
                    Payment
                  </h2>

                  <div className="space-y-4">

                    {[
                      "UPI",
                      "Credit / Debit Card",
                      "Cash on Delivery",
                    ].map((method) => (

                      <button
                        key={method}
                        type="button"
                        onClick={() =>
                          setPaymentMethod(method)
                        }
                        className={`payment-option w-full text-left p-5 rounded-xl border-2 cursor-pointer ${
                          paymentMethod === method
                            ? "border-blue-600 bg-blue-50 text-blue-600"
                            : "border-gray-200 bg-white"
                        }`}
                      >
                        {method}
                      </button>

                    ))}

                  </div>

                  <div className="border-t mt-7 pt-6 flex justify-between text-xl font-bold">

                    <span>Total</span>

                    <span className="text-blue-600">
                      ₹{cartTotal.toLocaleString("en-IN")}
                    </span>

                  </div>

                  <button
                    type="button"
                    onClick={placeOrder}
                    className="premium-button w-full bg-green-600 text-white py-4 rounded-xl mt-7 font-semibold cursor-pointer"
                  >
                    Place Order
                  </button>

                </div>

              </div>

            </div>

          </section>
        )}

      {/* =========================
          HOME + PRODUCTS
      ========================= */}

      {!orderPlaced &&
        !selectedProduct &&
        !showCart &&
        !showCheckout && (

          <>

            {/* HERO */}

            <section className="hero-section px-6 py-28 md:py-36 text-center">

              <div className="relative z-10">

                <p className="text-blue-600 font-bold tracking-[0.3em] text-sm">
                  JARVIS E-COMMERCE
                </p>

                <h1 className="hero-title text-5xl md:text-7xl font-bold mt-6 leading-tight">

                  Smart Shopping.
                  <br />

                  <span className="text-blue-600">
                    Better Choices.
                  </span>

                </h1>

                <p className="text-gray-500 text-lg md:text-xl mt-7 max-w-2xl mx-auto leading-8">
                  Discover premium products, modern technology
                  and everyday essentials — all in one place.
                </p>

                <button
                  type="button"
                  onClick={goToProducts}
                  className="premium-button mt-10 bg-blue-600 text-white px-9 py-4 rounded-xl font-semibold text-lg cursor-pointer"
                >
                  Explore Products →
                </button>

              </div>

            </section>

            {/* PRODUCTS */}

            <section
              id="products"
              className="px-6 py-20"
            >

              <div className="max-w-7xl mx-auto">

                <div className="text-center mb-12">

                  <p className="text-blue-600 font-semibold tracking-widest text-sm">
                    OUR COLLECTION
                  </p>

                  <h2 className="text-4xl md:text-5xl font-bold mt-3">
                    {showWishlist
                      ? "Your Wishlist ❤️"
                      : "Featured Products"}
                  </h2>

                  <p className="text-gray-500 mt-4">
                    Premium products selected for you.
                  </p>

                  <p className="text-sm text-gray-400 mt-2">
                    {products.length} products available
                  </p>

                </div>

                {/* SEARCH */}

                {!showWishlist && (
                  <>

                    <div className="max-w-2xl mx-auto mb-7">

                      <input
                        type="text"
                        value={searchTerm}
                        onChange={(event) =>
                          setSearchTerm(event.target.value)
                        }
                        placeholder="🔍  Search products..."
                        className="premium-search w-full bg-white border border-gray-200 rounded-2xl px-6 py-4 outline-none shadow-sm"
                      />

                    </div>

                    {/* CATEGORY */}

                    <div className="flex flex-wrap justify-center gap-3 mb-14">

                      {categories.map((category) => (

                        <button
                          key={category}
                          type="button"
                          onClick={() =>
                            setSelectedCategory(category)
                          }
                          className={`category-button px-6 py-3 rounded-xl font-semibold cursor-pointer ${
                            selectedCategory === category
                              ? "bg-blue-600 text-white shadow-lg"
                              : "bg-white text-gray-700"
                          }`}
                        >
                          {category}
                        </button>

                      ))}

                    </div>

                  </>
                )}

                {showWishlist && (

                  <div className="text-center mb-10">

                    <button
                      type="button"
                      onClick={() =>
                        setShowWishlist(false)
                      }
                      className="bg-blue-600 text-white px-6 py-3 rounded-xl cursor-pointer"
                    >
                      Show All Products
                    </button>

                  </div>

                )}

                {/* PRODUCT GRID */}

                {filteredProducts.length === 0 ? (

                  <div className="bg-white rounded-3xl shadow-md p-14 text-center">

                    <div className="text-5xl">
                      🔍
                    </div>

                    <p className="text-gray-500 text-lg mt-4">
                      No products found.
                    </p>

                  </div>

                ) : (

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                    {filteredProducts.map((product) => (

                      <div
                        key={product.id}
                        className="product-card"
                      >

                        {/* IMAGE */}

                        <div className="product-image-container h-60">

                          <img
                            src={product.image}
                            alt={product.name}
                            className="product-image"
                            onError={(event) => {
                              event.currentTarget.style.display = "none"
                            }}
                          />

                          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1.5 rounded-full text-xs font-bold text-blue-600">
                            {product.category}
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              toggleWishlist(product.id)
                            }
                            className="wishlist-button absolute top-4 right-4 bg-white/95 w-11 h-11 rounded-full shadow-md text-xl cursor-pointer"
                          >
                            {wishlist.includes(product.id)
                              ? "❤️"
                              : "🤍"}
                          </button>

                        </div>

                        {/* CONTENT */}

                        <div className="p-6">

                          <h3 className="product-title text-xl font-bold">
                            {product.name}
                          </h3>

                          <p className="text-gray-500 mt-3 leading-6">
                            {product.description}
                          </p>

                          <div className="flex items-center justify-between mt-6">

                            <span className="product-price text-2xl font-bold text-blue-600">
                              ₹{product.price.toLocaleString("en-IN")}
                            </span>

                          </div>

                          <div className="grid grid-cols-2 gap-3 mt-6">

                            <button
                              type="button"
                              onClick={() =>
                                openProduct(product)
                              }
                              className="premium-button bg-gray-900 text-white py-3 rounded-xl font-semibold cursor-pointer"
                            >
                              View Details
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                addProductFromCard(product)
                              }
                              className="premium-button bg-blue-600 text-white py-3 rounded-xl font-semibold cursor-pointer"
                            >
                              Add to Cart
                            </button>

                          </div>

                        </div>

                      </div>

                    ))}

                  </div>

                )}

              </div>

            </section>

            {/* FOOTER */}

            <footer className="bg-gray-900 text-white px-6 py-14">

              <div className="max-w-7xl mx-auto">

                <div className="grid md:grid-cols-3 gap-10">

                  <div>

                    <h3 className="text-2xl font-bold text-blue-400">
                      JARVIS
                    </h3>

                    <p className="text-gray-400 mt-4 leading-7">
                      Smart shopping made simple,
                      modern and premium.
                    </p>

                  </div>

                  <div>

                    <h4 className="font-bold text-lg">
                      Quick Links
                    </h4>

                    <div className="flex flex-col gap-3 mt-4 text-gray-400">

                      <button
                        type="button"
                        onClick={goHome}
                        className="text-left hover:text-white cursor-pointer"
                      >
                        Home
                      </button>

                      <button
                        type="button"
                        onClick={goToProducts}
                        className="text-left hover:text-white cursor-pointer"
                      >
                        Products
                      </button>

                      <button
                        type="button"
                        onClick={openCart}
                        className="text-left hover:text-white cursor-pointer"
                      >
                        Cart
                      </button>

                    </div>

                  </div>

                  <div>

                    <h4 className="font-bold text-lg">
                      JARVIS
                    </h4>

                    <p className="text-gray-400 mt-4">
                      Premium products.
                      <br />
                      Better experience.
                    </p>

                  </div>

                </div>

                <div className="border-t border-gray-700 mt-12 pt-7 text-center text-gray-500">
                  © 2026 JARVIS. All rights reserved.
                </div>

              </div>

            </footer>

          </>

        )}

    </div>
  )
}

export default App