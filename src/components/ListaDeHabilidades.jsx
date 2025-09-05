import React from 'react';

export default function ListaDeHabilidades({ habilidades = [] }) {
  // Renderizado condicional *dentro* del componente con ternario
  return (
    <div className="lista-habilidades">
      {habilidades.length > 0 ? (
        <ul>
          {habilidades.map((hab, index) => (
            // key único por item: aquí uso string + index
            <li key={`${hab}-${index}`}>{hab}</li>
          ))}
        </ul>
      ) : (
        <p>No hay habilidades</p>
      )}
    </div>
  );
}
