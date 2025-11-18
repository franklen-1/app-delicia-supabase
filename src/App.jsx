import { useEffect, useState } from "react";
import supabase from "./config/supabaseClient"; 
import './App.css'; 

const App = () => {
    //  carga de datos
    const [loading, setLoading] = useState(false);
    //  error de la petición
    const [fetchError, setFetchError] = useState(null);
    //  almacenar los datos
    const [productos, setProductos] = useState([]);

    useEffect(() => {
        const fetchProductos = async () => {
            setLoading(true); 
            setFetchError(null); 

      
            const { data, error } = await supabase
                .from('productos_pasteleria') 
                .select('*') 
                .order('nombre', { ascending: true }); 

            if (error) {
                setFetchError('Error al cargar los productos: ' + error.message);
                setProductos([]);
                console.error('Error de Supabase:', error);
            } else {
               
                setProductos(data);
                setFetchError(null);
            }
            
            setLoading(false); 
        };

        fetchProductos();
    }, []);


    return (
        <div className="app-container"> 
            <header>
                <h1>Pastelería Delicia</h1>
                <p>Datos obtenidos de Supabase</p>
            </header>
            
        
            {loading && (
                <div className="status-message loading">
                    <p> Cargando productos...</p>
                </div>
            )}

            {fetchError && (
                <div className="status-message error">
                    <p> Error de Conexión o Permisos: {fetchError}</p>
                </div>
            )}

 
            {!loading && !fetchError && productos.length > 0 && (
                <section className="product-list-section">
                    <h2>Productos Disponibles ({productos.length})</h2>
                  
                    <table className="product-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Nombre</th>
                                <th>Categoría</th>
                                <th>Precio</th>
                                <th>Disponible</th>
                            </tr>
                        </thead>
                        <tbody>
                       
                            {productos.map(producto => (
                                <tr key={producto.id} className={!producto.disponible ? 'out-of-stock-row' : ''}>
                                    <td>{producto.id}</td>
                                    <td>{producto.nombre}</td>
                                    <td>{producto.categoria}</td>
                                    <td className="price">${producto.precio ? producto.precio.toFixed(2) : 'N/A'}</td>
                                    <td className="availability">
                                        <span className={producto.disponible ? 'disponible' : 'agotado'}>
                                            {producto.disponible ? ' Sí' : ' No'}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </section>
            )}

  
            {!loading && !fetchError && productos.length === 0 && (
                <div className="status-message no-data">
                    <p>
                        ¡No se encontraron productos! 
                    </p>
                </div>
            )}
        </div>
    );
}

export default App;