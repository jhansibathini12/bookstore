import './index.css'
import {FaStar} from 'react-icons/fa'
import { MdFavoriteBorder } from "react-icons/md";
import { FaStarHalfStroke } from "react-icons/fa6";
import { IoMdShuffle } from "react-icons/io";
import { FaEye } from "react-icons/fa";
import { Link } from 'react-router';

const BookItem=(props)=>{
    const{bookObj}=props;
    const{price, description, image, title}=bookObj;
    return(
        <li>
        <Link className="link">
        <article className="card">
            <img src={image} className="Book-img"/>
            <div className="card-text">
                <h1>{title}</h1>

                <h3>${price}</h3>
            
            <div className="stars-count">
                <FaStar className="stars"/>
                <FaStar className="stars"/>
                <FaStar className="stars"/>
                <FaStarHalfStroke className="stars"/>
            
                
            </div>
            <p>{description}</p>
            <div className="btn-icon-container">
            <button className="add-to-cart-btn">Add to Cart </button>
            <span className="icons-cont">
                <span className="icons-bg" >
                    <MdFavoriteBorder className="icon"/>
                </span>
                <span className="icons-bg" >
                    <IoMdShuffle className="icon"/>
                </span>
                <span className="icons-bg">
                    <FaEye className="icon"/>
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