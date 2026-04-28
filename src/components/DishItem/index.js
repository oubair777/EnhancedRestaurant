import {useState, useContext} from 'react'
import CartContext from '../../context/CartContext'
import './index.css'

const DishItem = props => {
  const {dishDetails} = props
  const {
    dishId,
    dishType,
    dishName,
    dishPrice,
    dishImage,
    dishCurrency,
    dishAvailability,
    dishDescription,
    dishCalories,
    addonCat,
  } = dishDetails

  const {addCartItem} = useContext(CartContext)

  const [quantity, setQuantity] = useState(0)

  const onIncrease = () => {
    setQuantity(prev => prev + 1)
  }

  const onDecrease = () =>
    setQuantity(prevState => (prevState > 0 ? prevState - 1 : 0))

  const onAddToCart = () => {
    if (quantity > 0) {
      addCartItem({...dishDetails, quantity})
    }
  }

  return (
    <li className="dish-item">
      <div className={`veg-border ${dishType === 1 ? 'non-veg-border' : ''}`}>
        <div className={`veg-round ${dishType === 1 ? 'non-veg-round' : ''}`} />
      </div>
      <img src={dishImage} alt={dishName} className="dish-image" />

      <div className="dish-details">
        <h3 className="dish-name">{dishName}</h3>
        <p className="dish-calories">{dishCalories} calories</p>
        <p className="dish-price">
          {dishCurrency} {dishPrice}
        </p>
        <p className="dish-description">{dishDescription}</p>

        {dishAvailability ? (
          <>
            <div className="quantity-container">
              <button
                type="button"
                className="quantity-btn"
                onClick={onDecrease}
                data-testid="minus-button"
              >
                -
              </button>
              <p className="dish-quantity">{quantity}</p>
              <button
                type="button"
                className="quantity-btn"
                onClick={onIncrease}
                data-testid="plus-button"
              >
                +
              </button>
            </div>

            {addonCat && addonCat.length > 0 && (
              <p className="menu-list-item-addoncat">
                Customizations available
              </p>
            )}

            {quantity > 0 && (
              <button
                type="button"
                className="add-cart-btn"
                onClick={onAddToCart}
              >
                ADD TO CART
              </button>
            )}
          </>
        ) : (
          <p className="not-available">Not available</p>
        )}
      </div>
    </li>
  )
}

export default DishItem
