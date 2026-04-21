import './index.css'
import Header from '../Header'
import {useNavigate} from 'react-router'

const Home = () => {

    const navigate = useNavigate()

    const onClickNavigate = () => {
        navigate("/books");
    }
    return (
        <div className="home-bg">
            <Header />
            <div className="banner">
                <div className="banner-text">
                    <h1>Expand <br/>Your Mind. <br/>Read a Book</h1>
                    <p>Welcome to bookle, the premier acadamic partner engineerd to transform 
                        how to engage with your studies. <br/>Designed specifically for the rigorous demands of student life,
                       Bookle moves beyond simple reading logs to offer a sophisticated suite for personal analysis and precise habit tracking.
                       <br/>Whether you are dissecting complex texts for a thesis or managing a dense semester syllabus, 
                       our platform provides the structural clarity needed to turn every page into a permanent knowledge asset.
                       <br/>Step into a more organized, insightful, and high-performance academic journey with Bookle—where your reading meets its full potential.</p>
                    <button onClick={onClickNavigate}>Explore Now</button>
                </div>

            </div>
        </div>
    )
}
export default Home