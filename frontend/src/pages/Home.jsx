import { Link } from "react-router-dom";

export default function Home(){
    return(
        <div className="home-container">
            <h1>Home Page</h1>
            <h4>Welcome! You are on the home page</h4>
            <Link to="/login">Go to Login 👈</Link>
        </div>
    )
}