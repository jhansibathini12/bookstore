import {BrowserRouter, Routes, Route} from "react-router-dom";
import Home from "./components/Home";
import BookList from "./components/Booklist";


const App = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/books" element={<BookList />} />
            </Routes>
        </BrowserRouter>
    );
};

export default App