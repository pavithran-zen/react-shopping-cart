// import React, { useContext } from "react";
// import { CartContext } from "../context/CartContext";

// const Cart = () => {
//   const { cart } = useContext(CcartContext);

//   return (
//     <div>
//       <h2>Shopping Cart</h2>

//       {cart.map((item) => (
//         <div key={item.id}>
//           <h3>{item.name}</h3>
//           <p>${item.price}</p>
//         </div>
//       ))}

//       <h3>Total: ${cart.reduce((total, item) => total + item.price, 0)}</h3>
//     </div>
//   );
// };

// export default Cart;






import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Cart = () => {

  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart
  } = useContext(CartContext);

  // Calculate total items
  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  // Calculate total price
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-page">

      <h1>Shopping Cart</h1>

      {cart.length === 0 ? (

        <div className="empty-cart">
          <h2>Your cart is empty!</h2>
          <p>Add some products to continue shopping.</p>
        </div>

      ) : (

        <div className="cart-container">

          {/* Cart Items */}
          <div className="cart-items">

            {cart.map((item) => (

              <div className="cart-item" key={item.id}>

                <img
                  src={item.thumbnail}
                  alt={item.title}
                />

                <div className="cart-item-details">

                  <h3>{item.title}</h3>

                  <p>Price: ₹{item.price}</p>

                  {/* Quantity Controls */}
                  <div className="quantity-controls">

                    <button
                      onClick={() => decreaseQuantity(item.id)}
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => increaseQuantity(item.id)}
                    >
                      +
                    </button>

                  </div>

                  <h4>
                    Subtotal: ₹{item.price * item.quantity}
                  </h4>

                  {/* Remove Individual Product */}
                  <button
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>

                </div>

              </div>

            ))}

          </div>

          {/* Order Summary */}
          <div className="cart-summary">

            <h2>Order Summary</h2>

            <p>Total Items: {totalItems}</p>

            <p>Subtotal: ₹{total}</p>

            <p>Delivery: Free</p>

            <h2>Total: ₹{total}</h2>

            {/* Clear Entire Cart */}
            <button onClick={() => {
              if (window.confirm("Are you sure you want to clear your cart?")) {
                clearCart();
              }
            }}>
              Clear Cart
            </button>

            <button>
              Proceed to Checkout
            </button>

          </div>

        </div>

      )}

    </div>
  );
};

export default Cart;
