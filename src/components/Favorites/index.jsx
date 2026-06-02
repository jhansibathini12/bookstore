import { useContext } from 'react';
import { Link } from 'react-router';
import CartContext from '../../context/CartContext';
import Header from '../Header';
import BookItem from '../BookItem';
import './index.css';

const Favorites = () => {
  const { favoritesList } = useContext(CartContext);

  const renderEmptyFavorites = () => (
    <div className="empty-favorites-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-empty-cart-img.png"
        alt="empty favorites"
        className="empty-favorites-image"
      />
      <h1 className="empty-favorites-heading">Your Favorites List is Empty</h1>
      <p className="empty-favorites-description">
        You haven't marked any books as favorites yet. Explore our shop to find something you love!
      </p>
      <Link to="/books">
        <button type="button" className="shop-now-btn">
          Explore Books
        </button>
      </Link>
    </div>
  );

  const renderFavoriteItems = () => (
    <div className="favorites-content-container">
      <h1 className="my-favorites-heading">My Favorites ({favoritesList.length})</h1>
      <ul className="favorites-list">
        {favoritesList.map((eachItem) => (
          <BookItem key={eachItem.id} bookObj={eachItem} />
        ))}
      </ul>
    </div>
  );

  return (
    <div className="favorites-page-bg">
      <Header />
      <div className="favorites-responsive-container">
        {favoritesList.length === 0 ? renderEmptyFavorites() : renderFavoriteItems()}
      </div>
    </div>
  );
};

export default Favorites;
