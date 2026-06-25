
function TarjetaCafe({ cantidad }) {
  const precioUnitario = 2500;
  
  const cantidadNumerica = Number(cantidad) || 0;
  
  const totalAPagar = precioUnitario * cantidadNumerica;

  return (
    <div className="tarjeta-cafe">
      <h3>Capuchino</h3>
  
      <div className="contenedor-imagen">
        <img 
          src="https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=1037&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
      
          alt="Taza de Capuchino" 
          className="imagen-cafe"
        />
      </div>

      <div className="datos-compra">
        <p><strong>Precio unitario:</strong> ${precioUnitario.toLocaleString('es-CL')}</p>
        <p><strong>Cantidad solicitada:</strong> {cantidadNumerica} unidades</p>
        <hr />
        <h4>Total a Pagar: ${totalAPagar.toLocaleString('es-CL')}</h4>
      </div>
    </div>
  );
}

export default TarjetaCafe;