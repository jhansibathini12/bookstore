import Header from "../Header";
import './index.css'
import BookItem from "../BookItem";
import { useState, useEffect } from 'react';
import { Oval } from 'react-loader-spinner';

const BookList = () => {
    const [bookDetails, setBookDetails] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [userInput, setUserInput] = useState("");
    const [maxPrice, setMaxPrice] = useState(20);
    const [sortBy, setSortBy] = useState("");

    useEffect(() => {
        const getBookList = async () => {
            const apiUrl = "https://www.jsonkeeper.com/b/WQX3M";
            const response = await fetch(apiUrl);
            const fetchedData = await response.json();
            setBookDetails(fetchedData);
            setIsLoading(false);
        };            
        getBookList();
    }, []);

    const onChangeSearchInput = (event) => {
        setUserInput(event.target.value);
    }

    const onChangePriceRange = (event) => {
        setMaxPrice(parseFloat(event.target.value));
    };

    const onChangeSortBy = (event) => {
        setSortBy(event.target.value);
    };

    const onClickResetFilters = () => {
        setUserInput("");
        setMaxPrice(20);
        setSortBy("");
    };

    const renderLoadingview = () => {
        return (
            <div className="loader-container">
                <Oval color="blue" secondaryColor="lightblue" />
            </div>
        )
    };

    const processedBooks = bookDetails.filter((eachObj) => {
        const matchesSearch = eachObj.title.toLowerCase().includes(userInput.toLowerCase());
        const matchesPrice = parseFloat(eachObj.price) <= maxPrice;
        return matchesSearch && matchesPrice;
    });

    if (sortBy === "low-to-high") {
        processedBooks.sort((a, b) => a.price - b.price);
    } else if (sortBy === "high-to-low") {
        processedBooks.sort((a, b) => b.price - a.price);
    }

    const renderBookListView = () => {
        if (processedBooks.length === 0) {
            return (
                <div className="no-books-container">
                    <img src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-no-products-view.png" alt="no books" className="no-books-image" />
                    <h1 className="no-books-heading">No Books Found</h1>
                    <p className="no-books-description">We couldn't find any books matching your price and search filters. Try adjusting your criteria!</p>
                </div>
            )
        }
        return (
            <ul className="books-grid">
                {processedBooks.map((eachObj) => (
                    <BookItem key={eachObj.id} bookObj={eachObj} />
                ))}
            </ul>
        )
    };

    return (
        <div className="booklist-page-bg">
            <Header />
            <div className="booklist-content-container">
                <div className="filters-sidebar">
                    <h2 className="filters-heading">Filter Books</h2>
                    <hr className="filter-divider" />
                    
                    <div className="filter-group">
                        <label htmlFor="searchInput" className="filter-label">Search Title</label>
                        <input 
                            type="search" 
                            placeholder="Search by title..." 
                            className="search-input-field" 
                            id="searchInput"
                            value={userInput}
                            onChange={onChangeSearchInput}
                        />
                    </div>

                    <div className="filter-group">
                        <div className="price-label-row">
                            <label htmlFor="priceRangeSlider" className="filter-label">Price Range</label>
                            <span className="price-value">Up to ${maxPrice.toFixed(2)}</span>
                        </div>
                        <input 
                            type="range" 
                            min="10" 
                            max="20" 
                            step="0.1" 
                            id="priceRangeSlider"
                            value={maxPrice} 
                            onChange={onChangePriceRange}
                            className="price-slider"
                        />
                        <div className="price-min-max">
                            <span>Min: $10.00</span>
                            <span>Max: $20.00</span>
                        </div>
                    </div>

                    <div className="filter-group">
                        <label htmlFor="sortByPrice" className="filter-label">Sort By Price</label>
                        <select 
                            id="sortByPrice"
                            value={sortBy} 
                            onChange={onChangeSortBy} 
                            className="sort-dropdown"
                        >
                            <option value="">None</option>
                            <option value="low-to-high">Price: Low to High</option>
                            <option value="high-to-low">Price: High to Low</option>
                        </select>
                    </div>

                    <button type="button" className="reset-btn" onClick={onClickResetFilters}>
                        Reset Filters
                    </button>
                </div>
                
                <div className="books-list-container">
                    {isLoading ? renderLoadingview() : renderBookListView()}
                </div>
            </div>
        </div>
    );
};

export default BookList;