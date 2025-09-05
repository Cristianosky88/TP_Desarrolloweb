import React from 'react';

export default function TarjetaDePerfil({ usuario }) {
  // desestructuramos props
  const { nombre, profesion, edad } = usuario;

  return (
    <section className="tarjeta">
      <h2>{nombre}</h2>
      <p><strong>Profesión:</strong> {profesion}</p>
      <p><strong>Edad:</strong> {edad}</p>
    </section>
  );
}
