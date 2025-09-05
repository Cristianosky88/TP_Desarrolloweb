import React, { useState } from 'react';
import Titulo from './components/Titulo';
import TarjetaDePerfil from './components/TarjetaDePerfil';
import ListaDeHabilidades from './components/ListaDeHabilidades';

function App() {
  // Datos de ejemplo
  const usuario = {
    nombre: 'Cristian Parraga',
    profesion: 'Desarrollador Web, Frontend',
    edad: 37
  };

  const habilidades = ['React', 'JavaScript', 'HTML', "css", 'Git', 'GitHub'];

  // Estado para mostrar/ocultar la lista
  const [mostrarLista, setMostrarLista] = useState(true);

  const toggleMostrarLista = () => {
    setMostrarLista(prev => !prev);
  };

  //  Nuevo estado para el contador
  const [contador, setContador] = useState(0);

  const incrementar = () => setContador(prev => prev + 1);
  const decrementar = () => setContador(prev => prev - 1);
  const resetear = () => setContador(0);

  return (
    <div className="app">
      <Titulo />
      <TarjetaDePerfil usuario={usuario} />

      {/* Botón mostrar/ocultar habilidades */}
      <button onClick={toggleMostrarLista}>
        {mostrarLista ? 'Ocultar habilidades' : 'Mostrar habilidades'}
      </button>

      {mostrarLista && <ListaDeHabilidades habilidades={habilidades} />}

      {/*  Sección del contador */}
      <section className="tarjeta">
        <h2>Contador</h2>
        <p>Valor actual: <strong>{contador}</strong></p>
        <div>
          <button onClick={incrementar}>➕ Incrementar</button>
          <button onClick={decrementar}>➖ Decrementar</button>
          <button onClick={resetear}>🔄 Resetear</button>
        </div>
      </section>
    </div>
  );
}

export default App;
