import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";

const ListaProductos = () => {
  const [productos, setProductos] = useState([]);

  const obtenerProductos = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "productos"));
      const lista = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setProductos(lista);
    } catch (error) {
      console.error("Error Firestore:", error);
    }
  };

  useEffect(() => {
    obtenerProductos();
  }, []);

  return (
    <div className="lista-clientes-container">
      <div className="lista-clientes-wrapper">
        <h1 className="lista-clientes-title">Productos</h1>

        <div>
          {productos.map((producto) => (
            <div key={producto.id} className="cliente-card">

              <h2 className="cliente-nombre">
                Producto: {producto.nombre ?? "Sin nombre"}
              </h2>

              <p className="cliente-dato">
                <span>Descripción: </span> {producto.descripcion ?? "Sin descripción"}
              </p>

              <p className="cliente-dato">
                <span>Disponibilidad: </span>
                {producto.disponible ? "Disponible" : "No disponible"}
              </p>

              <p className="cliente-dato">
                <span>Fecha de creación: </span>
                {producto.fechaCreacion
                  ? producto.fechaCreacion.toDate().toLocaleString()
                  : "Sin fecha"}
              </p>

              <p className="cliente-dato">
                <span>Precio: </span> S/ {producto.precio ?? "Sin precio"}
              </p>

              <p className="cliente-dato">
                <span>Stock: </span> {producto.stock ?? "Sin stock"}
              </p>

              {producto.imagenURL && (
                <img
                  src={producto.imagenURL}
                  alt={producto.nombre}
                  className="img"
                />
              )}

            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ListaProductos;
