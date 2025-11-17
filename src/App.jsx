import ListaClientes from "./components/ListaClientes";
import ListaPedido from "./components/ListaPedido";
import ListaProductos from "./components/ListaProductos";
import "./index.css";
import "./app.css";


function App() {
  return (

    <><div><h1>Pasleria Delicia </h1></div>
    <div className="app-grid">
      <ListaClientes />
      <ListaPedido />
      <ListaProductos />
    </div></>
  );
}

export default App;

