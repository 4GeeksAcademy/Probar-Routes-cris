import React from "react";

const NavBar = () => {
    return (
        <>

            <nav className="navbar navbar-expand-lg navbar-blur">
                <div className="container-fluid">

                    {/* Botón menú izquierdo */}
                    <button
                        className="btn p-0 me-3 border-0"
                        type="button"
                        data-bs-toggle="offcanvas"
                        data-bs-target="#offcanvasMenu"
                        aria-controls="offcanvasMenu"
                    >
                        <i className="bi bi-list" style={{ fontSize: "1.8rem" }}></i>
                    </button>

                    {/* Logo */}
                    <a className="navbar-brand me-4" href="#">
                        <img
                            src="https://www.elcorteingles.es/informacioncorporativa/download/img-portal-2024-10-17-descarga-logo-eci-triangulo.png"
                            alt="El Corte Inglés"
                            style={{ height: "40px" }}
                        />
                    </a>

                    {/* Barra de búsqueda centrada */}
                    <form className="d-none d-lg-flex flex-grow-1 mx-3">
                        <input
                            className="form-control"
                            type="search"
                            placeholder="Buscar productos, categorías..."
                            aria-label="Search"
                        />
                    </form>

                    {/* Iconos a la derecha */}
                    <div className="d-flex align-items-center gap-3 text-white">

                        <a href="#" className="text-white">
                            <i className="bi bi-person fs-4"></i>
                        </a>

                        <a href="#" className="text-white">
                            <i className="bi bi-gear fs-4"></i>
                        </a>

                        <a href="#" className="text-white position-relative">
                            <i className="bi bi-bag fs-4"></i>
                            {/* Contador de artículos */}
                            <span
                                className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                            >
                                2
                            </span>
                        </a>

                    </div>

                </div>
            </nav>

            <div className="offcanvas offcanvas-start" tabIndex="-1" id="offcanvasMenu" aria-labelledby="offcanvasMenuLabel">
                <div className="offcanvas-header">
                    <h5 className="offcanvas-title" id="offcanvasMenuLabel">Gestiones</h5>
                    <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
                </div>

                <div className="offcanvas-body">

                    <ul className="list-group">
                        <li className="list-group-item">
                            <a href="#" className="text-decoration-none">Nueva Moda</a>
                        </li>
                        <li className="list-group-item">
                            <a href="#" className="text-decoration-none">Ropa Hombre</a>
                        </li>
                        <li className="list-group-item">
                            <a href="#" className="text-decoration-none">Ropa Mujer</a>
                        </li>
                        <li className="list-group-item">
                            <a href="#" className="text-decoration-none">Mis Pedidos</a>
                        </li>
                        <li className="list-group-item">
                            <a href="#" className="text-decoration-none text-danger">Reportar Problema</a>
                        </li>
                    </ul>

                </div>
            </div></>
    )
}

export default NavBar;