import { useContext } from 'react';
import { Link } from 'react-router';
import CartContext from '../../context/CartContext';
import Header from '../Header';
import { FaPlus, FaMinus, FaTrashAlt } from 'react-icons/fa';
import './index.css';

const Cart = () => {
  const {
    cartList,
    incrementCartItemQuantity,
    decrementCartItemQuantity,
    removeCartItem,
    removeAllCartItems,
  } = useContext(CartContext);

  const cartCount = cartList.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = cartList.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const renderEmptyCart = () => (
    <div className="empty-cart-container" id="emptyCartView">
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-empty-cart-img.png"
        alt="empty cart"
        className="empty-cart-image"
      />
      <h1 className="empty-cart-heading">Your Cart is Empty</h1>
      <p className="empty-cart-description">
        You haven't added any books to your cart yet. Explore our shop to find your next great read!
      </p>
      <Link to="/books">
        <button type="button" className="shop-now-btn">
          Explore Books
        </button>
      </Link>
    </div>
  );

  const renderCartItems = () => (
    <div className="cart-content-container" id="cartContentView">
      <div className="cart-header-row">
        <h1 className="my-cart-heading">My Cart</h1>
        <button
          type="button"
          className="remove-all-btn"
          onClick={removeAllCartItems}
        >
          Remove All
        </button>
      </div>

      <div className="cart-body-layout">
        <ul className="cart-list">
          {cartList.map((eachItem) => {
            const { id, title, price, image, quantity, description } = eachItem;
            const subtotal = (price * quantity).toFixed(2);

            return (
              <li key={id} className="cart-item" id={`cart-item-${id}`}>
                <img src={image} alt={title} className="cart-item-image" />
                <div className="cart-item-info">
                  <h1 className="cart-item-title">{title}</h1>
                  <p className="cart-item-desc">{description}</p>
                  <p className="cart-item-price">${price}</p>
                </div>
                <div className="cart-quantity-container">
                  <button
                    type="button"
                    className="quantity-controller-btn"
                    onClick={() => decrementCartItemQuantity(id)}
                    aria-label="Decrease quantity"
                  >
                    <FaMinus className="quantity-icon" />
                  </button>
                  <span className="cart-quantity-text">{quantity}</span>
                  <button
                    type="button"
                    className="quantity-controller-btn"
                    onClick={() => incrementCartItemQuantity(id)}
                    aria-label="Increase quantity"
                  >
                    <FaPlus className="quantity-icon" />
                  </button>
                </div>
                <div className="cart-subtotal-container">
                  <p className="subtotal-label">Subtotal</p>
                  <p className="subtotal-amount">${subtotal}</p>
                </div>
                <button
                  type="button"
                  className="delete-item-btn"
                  onClick={() => removeCartItem(id)}
                  aria-label="Remove item"
                >
                  <FaTrashAlt />
                </button>
              </li>
            );
          })}
        </ul>

        <div className="cart-summary-card">
          <h2 className="summary-title">Order Summary</h2>
          <hr className="summary-divider" />
          <div className="summary-row">
            <span>Total Items:</span>
            <span className="summary-value">{cartCount}</span>
          </div>
          <div className="summary-row">
            <span>Shipping:</span>
            <span className="summary-value free-text">FREE</span>
          </div>
          <hr className="summary-divider" />
          <div className="summary-row total-row">
            <span>Order Total:</span>
            <span className="total-price-amount">${totalPrice.toFixed(2)}</span>
          </div>
          <button type="button" className="checkout-btn">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="cart-page-bg">
      <Header />
      <div className="cart-responsive-container">
        {cartList.length === 0 ? renderEmptyCart() : renderCartItems()}
      </div>
    </div>
  );
};

export default Cart;
