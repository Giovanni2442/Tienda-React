export const FechaRegistro = () => {
  const fecha = Date();
  const horaRegistro = new Date(fecha).toLocaleTimeString();
  const fechaRegistro = new Date(fecha).toLocaleDateString();

  return {
    'fecha' : fechaRegistro,
    'hora' : horaRegistro
  }
}