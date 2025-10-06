//MODELO JSON DEL PRODUCTO
const mdlProducts = () =>{
  return {
    'idProducto' : '',
    'nombre' : '',
    'precio' : '',
    'stockTotal'  : '',     //HACER LOS CALCULOS PERTINENTES
    'status' : 'Alta',    //MOSTRAR SOLO EN MODIFICACIÓN
    'registro'  : {},
    'color' : {},
    'carac' : {
      'categoria' : '',
      'descuento' : '',
      'marca' : '',
      'material' : '',
      'leyenda' : '',
      'sexo' : '',
      'subcategoria' : '',
      'detalles' : {},
      'tallas' : {}
    }
  }
}

const mdlDtaForm = () => {
  return {
    carac : {                           //PREPARA LOS DATOS PARA ALMACENAR EL DETALLE
      detalles : {
        id : "",
        typeBtn : "AÑADIR",
        value:""
      },
      tallas : {                        //PREPARA LOS DATOS PARA ALMACENAR LA TALLA
        id : "",
        typeBtn : "AÑADIR",
        value:""
      }
    }
  }
}


export {
  mdlProducts,
  mdlDtaForm
}