import {useContext} from 'react'
import Header from '../Header'
import CartItem from '../CartItem'
import CartContext from '../../context/CartContext'
import './index.css'

const Cart = () => {
  const {cartList, removeAllCartItems} = useContext(CartContext)

  const renderEmptyCart = () => (
    <div className="empty-cart-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-empty-cart-img.png"
        alt="empty cart"
        className="empty-cart-img"
      />
      <h2>Your Cart is Empty</h2>
    </div>
  )

  const renderCartItems = () => (
    <div className="cart-container">
      <div className="cart-header">
        <h2>My Cart</h2>
        <button
          type="button"
          className="remove-all-btn"
          onClick={removeAllCartItems}
        >
          Remove All
        </button>
      </div>

      <ul className="cart-list">
        {cartList.map(eachItem => (
          <CartItem key={eachItem.dishId} cartItemDetails={eachItem} />
        ))}
      </ul>
    </div>
  )

  return (
    <>
      <Header />
      {cartList.length === 0 ? renderEmptyCart() : renderCartItems()}
    </>
  )
}

export default Cart
