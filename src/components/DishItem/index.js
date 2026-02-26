import {useState, useContext} from 'react'
import CartContext from '../../context/CartContext'
import './index.css'

const DishItem = props => {
  const {dishDetails} = props
  const {
    dishId,
    dishName,
    dishPrice,
    dishImage,
    dishCurrency,
    dishAvailability,
    dishDescription,
  } = dishDetails

  const {addCartItem} = useContext(CartContext)

  const [quantity, setQuantity] = useState(0)

  const onIncrease = () => {
    setQuantity(prev => prev + 1)
  }

  const onDecrease = () => {
    if (quantity > 0) {
      setQuantity(prev => prev - 1)
    }
  }

  const onAddToCart = () => {
    if (quantity > 0) {
      addCartItem({...dishDetails, quantity})
    }
  }

  return (
    <li className="dish-item">
      <img src={dishImage} alt={dishName} className="dish-image" />

      <div className="dish-details">
        <h3 className="dish-name">{dishName}</h3>
        <p className="dish-calories">{dishDetails.dishCalories} calories</p>
        <p className="dish-price">
          {dishCurrency} {dishPrice}
        </p>
        <p className="dish-description">{dishDescription}</p>

        {dishAvailability ? (
          <div className="quantity-container">
            <button type="button" className="quantity-btn" onClick={onDecrease}>
              -
            </button>
            <p className="dish-quantity">{quantity}</p>
            <button type="button" className="quantity-btn" onClick={onIncrease}>
              +
            </button>
            {quantity > 0 && (
              <button
                type="button"
                className="add-cart-btn"
                onClick={onAddToCart}
              >
                ADD TO CART
              </button>
            )}
          </div>
        ) : (
          <p className="not-available">Not available</p>
        )}
      </div>
    </li>
  )
}

export default DishItem
