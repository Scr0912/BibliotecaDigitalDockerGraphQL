import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {

  const [libros, setLibros] = useState([]);

  const cargarLibros = async () => {

    try {

      const respuesta = await axios.post(
        "http://localhost:4000/graphql",
        {
          query: `
            query {
              libros {
                titulo
                autor
                anio
              }
            }
          `
        }
      );

      setLibros(
        respuesta.data.data.libros
      );

    } catch (error) {

      console.error(error);

    }
  };

  useEffect(() => {

    cargarLibros();

  }, []);

  return (
    <div style={{ padding: "20px" }}>

      <h1>Biblioteca Digital</h1>

      <h2>Libros Registrados</h2>

      <ul>

        {libros.map((libro, index) => (

          <li key={index}>

            <strong>{libro.titulo}</strong>
            {" - "}
            {libro.autor}
            {" ("}
            {libro.anio}
            {")"}

          </li>

        ))}

      </ul>

    </div>
  );
}

export default App;