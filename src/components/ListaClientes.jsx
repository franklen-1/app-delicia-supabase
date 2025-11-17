

import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";



const ListaClientes = () => {
  const [clientes, setClientes] = useState([]);

  const obtenerClientes = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "clientes"));
      const lista = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setClientes(lista);
    } catch (error) {
      console.error("Error Firestore:", error);
    }
  };

  useEffect(() => {obtenerClientes(); }, []);

  return (
  <div className="lista-clientes-container">
  <div className="lista-clientes-wrapper">
    <h1 className="lista-clientes-title">Lista de Clientes</h1>

    {clientes.length === 0 ? (
      <p className="loading-text">Cargando clientes...</p>
    ) : (
      <div>
        {clientes.map((cliente) => (
          <div key={cliente.id} className="cliente-card">
            <h2 className="cliente-nombre">{cliente?.nombre ?? "Sin nombre"}</h2>


            <p className="cliente-dato">
              <span>Apellido:</span> {cliente?.apellido ?? "Sin apellido"}
            </p>

            <p className="cliente-dato">
              <span>Email:</span> {cliente?.email ?? "Sin email"}
            </p>

            <p className="cliente-dato">
              <span>Teléfono:</span> {cliente?.telefono ?? "Sin teléfono"}
            </p>

            <p className="cliente-dato">
              <span>Calle:</span> {cliente?.direccion?.calle ?? "Sin calle"}
            </p>

            <p className="cliente-dato">
              <span>Dirección:</span> {cliente?.direccion?.direccion ?? "Sin dirección"}
            </p>

            {/* <button className="btn-detalles">Ver Detalles</button> */}
          </div>
        ))}
      </div>
    )}
  </div>
</div>

  );
};

export default ListaClientes;
