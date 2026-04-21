import Header from "../Header";
import './index.css'
import BookItem from "../BookItem";
import { useState, useEffect } from 'react';
import {Oval} from 'react-loader-spinner';
import { CiSearch } from "react-icons/ci";
const BookList = () => {
    const [bookDetails, setBookDetails] = useState([]);
    const[isLoading,setIsLoading]=useState(true);
    const[userInput,setUserInput]=useState("");

    useEffect(() => {
        const getBookList = async () => {
            const apiUrl = "https://www.jsonkeeper.com/b/NYVZG";
            const response = await fetch(apiUrl);
            const fetchedData = await response.json();
            setBookDetails(fetchedData);
            setIsLoading(false);
        };            
        getBookList();
    }, []);

    const onChangeSearchInput=(event)=>{
        setUserInput(event.target.value);
    }

    const renderLoadingview=()=>{
        return (
        <div style={{display:"flex", height:"100vh", justifyContent:"center", alignItems:"center"}}>
        <Oval color="blue" secondaryColor="lightblue"/>

        </div>
        )
    };
    const renderBookListView=()=>{
        return(
            <ul>
                {searchBooks.map((eachObj) => (
                    <BookItem key={eachObj.id} bookObj={eachObj} />
                ))}
            </ul>
        )
        
    };
    const searchBooks=bookDetails.filter((eachObj)=>{
        return eachObj.title.toLowerCase().includes(userInput.toLowerCase());
    });
    

    return (
        <div>
            <Header />
            
            <div className="search-input-cont">
            <input type="search" 
            placeholder="Search Books" 
            className="search-input" 
            id="searchInput"
            value={userInput}
            onChange={onChangeSearchInput}/>
            <button className="search-btn">
            <CiSearch className="search-icon"/>
            </button>
            </div>
            {isLoading?renderLoadingview():renderBookListView()}
            
        </div>
    );
};
export default BookList;