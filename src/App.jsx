import { useState } from 'react';
import Encabezado from './components/Encabezado';
import TarjetaCafe from './components/TarjetaCafe';
import './App.css';

function App() {

  const [cantidadCafes, setCantidadCafes] = useState('');

  return (
    <div className="contenedor-principal">
      <Encabezado />


<div className="casilla-grupo">
  <label htmlFor="cantidad-input">Cantidad de cafés a pedir:</label>
  <input 
    id="cantidad-input" 
    type="number" 
    min="0"
    value={cantidadCafes}
    onChange={(e) => setCantidadCafes(e.target.value)}
    placeholder="Ej. 3" 
  />
</div>
      
      <TarjetaCafe cantidad={cantidadCafes} />
    </div>
  );
}

export default App;