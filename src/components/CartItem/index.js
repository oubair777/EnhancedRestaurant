import {useContext} from 'react'
import {FaTrash} from 'react-icons/fa'
import CartContext from '../../context/CartContext'
import './index.css'

const CartItem = ({cartItemDetails}) => {
  const {
    dishId,
    dishName,
    dishImage,
    dishPrice,
    dishCurrency,
    quantity,
  } = cartItemDetails

  const {
    incrementCartItemQuantity,
    decrementCartItemQuantity,
    removeCartItem,
  } = useContext(CartContext)

  const onIncrement = () => incrementCartItemQuantity(dishId)

  const onDecrement = () => decrementCartItemQuantity(dishId)

  const onRemove = () => removeCartItem(dishId)

  return (
    <li className="cart-item">
      <img src={dishImage} alt={dishName} className="cart-item-image" />

      <div className="cart-item-details">
        <p className="cart-item-name">{dishName}</p>

        <p className="cart-item-price">
          {dishCurrency} {dishPrice * quantity}
        </p>

        <div className="quantity-container">
          <button type="button" onClick={onDecrement} className="quantity-btn">
            -
          </button>

          <p className="cart-item-quantity">{quantity}</p>

          <button type="button" onClick={onIncrement} className="quantity-btn">
            +
          </button>
        </div>
      </div>

      <button type="button" onClick={onRemove} className="remove-btn">
        <FaTrash />
      </button>
    </li>
  )
}

export default CartItem
