import {BrowserRouter, Routes, Route} from "react-router-dom";
import Home from "./components/Home";
import BookList from "./components/BookList";
import Cart from "./components/Cart";
import Favorites from "./components/Favorites";
import { CartProvider } from "./context/CartContext";

const App = () => {
    return (
        <CartProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/books" element={<BookList />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/favorites" element={<Favorites />} />
                </Routes>
            </BrowserRouter>
        </CartProvider>
    );
};

export default App