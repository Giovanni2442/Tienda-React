import { vldFrm } from "../../../../validaciónes/validaForm/vldFrm";

// --- VALIDACIÓN DE ERRORES PARA EL FORMULARIO DE PRODUCTOS --- 
export function vldPrdctFrm(){
  //BANDERIN      
  let errVoid = true;             //CAMPOS VACIOS

  //  --- VALIDA LA CANTIDAD DE IMAGENES ---
  const vldObjClrs = (prdct) => {
    //SIN IMAGENES EN EL PRODUCTO
    if(Object.keys(prdct.color).length === 0){
      console.log("Imagenes");
      throw new Object([
        'Imagenes Insuficientes!',
        'Se requiere al menos una Imagen!...'
      ]);
    }
  }


  // --- VALIDACIÓN PARA EL OBJETO 'CARAC' --- 
  const vldObjCarac = (prdct,refe) => {
    let slct = refe.current.querySelectorAll(`select`); 

    if(slct[0].value === ''){
      //InptError('Campo Vacio!',el.name);
      slct[0].style = `border : 2px solid red;`;
      errVoid = false;
      throw new Object([
        'error categoria!',
        'Se requiere ingresar una categoria!...'
      ]);
    }

    slct.forEach((el) => {            //RECORRE LOS 'SELECT' DEL FORMULARIO
      if(el.value === ''){            //VERIFICA EL VALOR DEL SELECT
        el.style = `border : 2px solid red;`;   //PINTA EL BORDE DEL SELECT VACIO
        errVoid = false;                        //BANDERIN 
      }
    });

    if(!errVoid){                               //VERIFICA EL BANDERIN SI HAY SELECT VACIOS
      throw new Object([                        //ATRAPA LA EXCEPCIÓN
        'Existen campos vaciós!',
        'Uno de los campos esta vacio...'
      ]);
    }
      
    if(Object.keys(prdct.carac.tallas).length === 0){
      throw new Object([
        'Tallas Insuficientes!',
        'Se requiere al menos una Talla!...'
      ]);
      
    }
  }

  return{
    vldObjClrs,
    vldObjCarac
  }

}