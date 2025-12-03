import React, { useEffect, useState } from "react";
import productos from "../../productos.json";

const ShowProduct = ({ id }) => {
    const [products, setProducts] = useState([])

    useEffect(() => {
        if (productos) return setProducts(productos.productos)
    }, [id])

    if (!products) return <h1>Cargando...</h1>

    return (
        <div className="container pt-3">
            <div className="row gx-2 gy-2">
                {products.map(item => (
                    <div className="col-md-4 col-xl-4 col-sm-12" key={item.id}>
                        <div className="card" style={{ height: "400px", borderRadius: 0, display: "flex", flexDirection: "column" }}>
                            <img
                                src={item.foto}
                                alt={item.descripcion}
                                className="card-img-top"
                                style={{ width: "100%", height: "200px", objectFit: "cover" }}
                            />
                            <div className="card-body" style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                                <div>
                                    <h5 className="card-title">{item.nombre}</h5>
                                    <p className="card-text">{item.descripcion}</p>
                                </div>
                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                    <strong>{item.precio} €</strong>
                                    <button class="btn btn-primary" type="submit">Button</button>
                                </div>

                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ShowProduct;