import { useContext } from 'react';
import CartContext from '../../context/CartContext';
import './index.css'
import { FaStar } from 'react-icons/fa'
import { MdFavoriteBorder, MdFavorite } from "react-icons/md";
import { FaStarHalfStroke } from "react-icons/fa6";
import { IoMdShuffle } from "react-icons/io";
import { FaEye } from "react-icons/fa";
import { Link } from 'react-router';

const BookItem = (props) => {
    const { bookObj } = props;
    const { price, description, image, title } = bookObj;
    const { addCartItem, favoritesList, toggleFavorite } = useContext(CartContext);
    const isFavorite = favoritesList.some((item) => item.id === bookObj.id);

    const onClickAddToCart = (event) => {
        event.preventDefault();
        event.stopPropagation();
        addCartItem(bookObj);
    };

    const onClickFavorite = (event) => {
        event.preventDefault();
        event.stopPropagation();
        toggleFavorite(bookObj);
    };

    return (
        <li>
            <Link className="link">
                <article className="card">
                    <img src={image} className="Book-img" alt={title} />
                    <div className="card-text">
                        <h1>{title}</h1>
                        <h3>${price}</h3>
                        <div className="stars-count">
                            <FaStar className="stars" />
                            <FaStar className="stars" />
                            <FaStar className="stars" />
                            <FaStarHalfStroke className="stars" />
                        </div>
                        <p>{description}</p>
                        <div className="btn-icon-container">
                            <button type="button" className="add-to-cart-btn" onClick={onClickAddToCart}>
                                Add to Cart
                            </button>
                            <span className="icons-cont">
                                <span className="icons-bg" onClick={onClickFavorite}>
                                    {isFavorite ? (
                                        <MdFavorite className="icon" style={{ color: 'red' }} />
                                    ) : (
                                        <MdFavoriteBorder className="icon" />
                                    )}
                                </span>
                                <span className="icons-bg">
                                    <IoMdShuffle className="icon" />
                                </span>
                                <span className="icons-bg">
                                    <FaEye className="icon" />
                                </span>
                            </span>
                        </div>
                    </div>
                </article>
            </Link>
        </li>
    );
}

export default BookItem;