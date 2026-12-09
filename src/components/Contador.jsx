import { useState } from 'react';

export const Contador = ({ valor = 5, minimo = -Infinity, maximo = Infinity, paso = 1 }) => {
  // Deja un número dentro de [minimo, maximo]. Sin props de límites no recorta nada (versión 1).
  const limitar = (numero) => Math.min(maximo, Math.max(minimo, numero));

  // El valor de partida también respeta los límites; el Reset vuelve a este mismo valor.
  const inicial = limitar(valor);
  const [contador, setContador] = useState(inicial);

  const handleSaludo = () => {
    console.log(`El valor actual del contador es: ${contador}`);
  };

  const handleDecrementar = () => {
    setContador((anterior) => limitar(anterior - paso));
  };

  const handleIncrementar = () => {
    setContador((anterior) => limitar(anterior + paso));
  };

  const handleReset = () => {
    setContador(inicial);
  };

  return (
    <div>
      <h1>Contador</h1>
      <h2>El valor es: {contador}</h2>
      {/* En el tope, el botón que ya no puede avanzar se deshabilita. Sin props de límites nunca ocurre. */}
      <button onClick={handleDecrementar} disabled={contador <= minimo}>Decrementar</button>
      <button onClick={handleIncrementar} disabled={contador >= maximo}>Incrementar</button>
      <button onClick={handleReset}>Reset</button>
      <button onClick={handleSaludo}>Saludar</button>
    </div>
  );
};
