import {useContext} from 'react'
import {Link, withRouter} from 'react-router-dom'
import {AiOutlineShoppingCart} from 'react-icons/ai'
import Cookies from 'js-cookie'

import CartContext from '../../context/CartContext'

import './index.css'

const Header = props => {
  const {cartList, restaurantName} = useContext(CartContext)
  const {history} = props

  const onLogout = () => {
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  const getCartItemsCount = () =>
    cartList.reduce(
      (acc, eachItem) => acc + (eachItem.cartCount || eachItem.quantity || 0),
      0,
    )

  return (
    <nav className="nav-header">
      <Link to="/" className="logo-link">
        <h1 className="logo-heading">{restaurantName || 'Restaurant'}</h1>
      </Link>

      <div className="nav-right-section">
        <Link to="/" className="logo-link">
          <p className="my-orders-text">Home</p>
        </Link>
        <Link to="/cart" className="cart-link">
          <p className="my-orders-text">My Orders</p>
        </Link>

        <Link to="/cart" className="cart-link">
          <button
            type="button"
            data-testid="cart"
            className="cart-icon-container"
          >
            <AiOutlineShoppingCart className="cart-icon" />
            <span className="cart-count-badge">{getCartItemsCount()}</span>
          </button>
        </Link>

        <button type="button" className="logout-button" onClick={onLogout}>
          Logout
        </button>
      </div>
    </nav>
  )
}

export default withRouter(Header)
