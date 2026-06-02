import { useContext } from 'react';
import CartContext from '../../context/CartContext';
import './index.css';
import { Link } from 'react-router';
import { GrFavorite, GrCart } from 'react-icons/gr';

const Header = () => {
    const { cartList, favoritesList } = useContext(CartContext);
    const cartCount = cartList.reduce((acc, item) => acc + item.quantity, 0);

    return (
        <header className="header-container">
            <nav className="nav-container">
                <div className="logo-container">
                    <img src="https://img.freepik.com/premium-vector/book-logo-design-concept_761413-7900.jpg?semt=ais_hybrid&w=740&q=80" alt="Book Logo" />
                    <p className="logo-text">Bookle</p>
                </div>
                <ul className='nav-links'>
                    <li>
                        <Link to="/" className='nav-link'>Home</Link>
                    </li>
                    <li>
                        <Link to="/books" className='nav-link'>Shop</Link>
                    </li>
                    <li>
                        <Link to="/cart" className='nav-link'>Cart</Link>
                    </li>

                </ul>
                <div className='icons-container'>
                    <Link to="/favorites" className='icon-bg-link'>
                        <div className='icon-bg'>
                            <GrFavorite />
                            {favoritesList.length > 0 && <span className="cart-badge">{favoritesList.length}</span>}
                        </div>
                    </Link>

                    <Link to="/cart" className='icon-bg-link'>
                        <div className='icon-bg'>
                            <GrCart />
                            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                        </div>
                    </Link>

                </div>
            </nav>
        </header>
    )
}
export default Header;