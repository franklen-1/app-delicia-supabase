import { useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "./firebase";

export default function FirestoreTest() {
  useEffect(() => {
    const testFirestore = async () => {
      const ref = collection(db, "clientes");

      try {
        const snapshot = await getDocs(ref);

        console.log("Firestore conectado correctamente");
        console.log("Documentos obtenidos:", snapshot.docs.map(d => d.data()));
        alert("Firestore funciona correctamente. Revisa la consola.");
      } catch (error) {
        console.error("Error Firestore:", error);
        alert("Error Firestore: " + error.message);
      }
    };

    testFirestore();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Prueba de conexión con Firestore</h2>
      <p>Abre la consola del navegador (F12) para ver los resultados.</p>
    </div>
  );
}
