import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";

const test = () => {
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
    <div>
        <h1>test</h1>
    </div>
  );
};

export default test;
