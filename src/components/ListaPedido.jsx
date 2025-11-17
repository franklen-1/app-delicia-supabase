import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";

const ListaPedido = () => {
  const [pedido, setPedido] = useState([]);

  const obtenerPedido = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "pedido"));
      const lista = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setPedido(lista);
    } catch (error) {
      console.error("Error Firestore:", error);
    }
  };

  useEffect(() => {
    obtenerPedido();
  }, []);

  return (
    <div className="lista-clientes-container">
      <div className="lista-clientes-wrapper">
        <h1 className="lista-clientes-title">Pedidos</h1>

        <div>
          {pedido.map((pedidos) => (
            <div key={pedidos.id} className="cliente-card">
              
              <h2 className="cliente-nombre"> Pedido de  {" "}
                {pedidos.cliente ?? "Sin cliente"}
              </h2>

              <p className="cliente-dato">
                <span>Productos:</span> {pedidos.productos ?? "Sin productos"}
              </p>

              <p className="cliente-dato">
                <span>Fecha del pedido:</span>{" "}
                {pedidos["fecha de pedido"]
                  ? pedidos["fecha de pedido"].toDate().toLocaleString()
                  : "Sin fecha"}
              </p>

            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ListaPedido;
