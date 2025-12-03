import { BrowserRouter, Routes, Router } from "react-router";
import '../../styles/index.css'
import NavBar from "./Navbar";
import ShowProduct from "./ShowProduct";
const Productos = () => {
    return (
        <>
            <NavBar />
            <ShowProduct />
        </>
    )
}

export default Productos;