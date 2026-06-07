import { Link, useNavigate } from "react-router-dom";
import "./navbar.css"

export default function Navbar({crrUser ,clearUserData}) {
    const navigate = useNavigate()
    function logoutUser(){
        clearUserData();
        navigate("/login")
    }

    return <>
        <nav className="navbar navbar-expand-lg ">
            <div className="container-fluid">
                <Link to={"/home"}>
                    <h2 className="navbar-brand fw-bold fs-2 me-5 ps-2" >
                    <img className="me-2 rounded-2" src={require("../../images/23-320x391.jpg")} alt="head" />
                    eCommerce
                    </h2>
                </Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="">MENU <i class="fa open-close-icon fa-align-justify"></i></span>
                </button>
                <div className="collapse navbar-collapse mt-2 text-black fw-semibold mb-3 " id="navbarNav">
                    <ul className="navbar-nav me-auto  ">
                        <li className="nav-item  ">
                            <Link className="nav-link" to={"/home"}>Home</Link>
                        </li>
                        <li className="nav-item  ">
                            <Link className="nav-link" to={"/brands"}>Brands</Link>
                        </li>
                        <li className="nav-item  ">
                            <Link className="nav-link" to={"/cart"}>Cart</Link>
                        </li>
                        <li className="nav-item  ">
                            <Link className="nav-link" to={"/allorders"}>All Orders</Link>
                        </li>
                    </ul>
                    <ul className="navbar-nav ms-auto  ">
                        {crrUser?<>
                            <li className="nav-item  ">
                            <Link className="nav-link" to={"/profile"}>Profile</Link>
                        </li>
                        <li className="nav-item cursor-pointer">
                            <span onClick={logoutUser} className="nav-link" to={"/logout"}>Logout</span>
                        </li>
                        </>:<>
                            <li className="nav-item  ">
                            <Link className="nav-link" to={"/login"}>Login</Link>
                        </li>
                        <li className="nav-item  ">
                            <Link className="nav-link" to={"/register"}>Register</Link>
                        </li>
                        </>}
                    </ul>
                </div>
            </div>
        </nav>
    </>
}
