import { useState } from "react";
import RequestService from "../services/RequestService";

export const generateId = async (objId,crud,data) => {
  let elementos = '',
    numId = '',
    numElementos = '',
    id = "",                    //NUMERO ID DEL PRODUCTO                                       
    arrSec = ['0','0','0','0'];   //ARREGLO DE DIGITOS, ALMACENA EL ID DEL PRDCT                                    

  let urlGetAll = `http://127.0.0.1:8080/${crud}/`;
  const rqst = new RequestService();
  elementos = await rqst.Request('',urlGetAll,"getAll");
                                                        
  numElementos = Object.keys(elementos.data).length.toString();        //NUMERO DE PRODUCTOS CONVERTIDA EN STRING
  
  console.log(numElementos);
  
  if(objId.length !== 0){   
    return objId
  }

  for (let i = 0; i < numElementos.length; i++) {                         //RECORRE EL NUMERO DE PRODUCTOS      
    arrSec[arrSec.length - numElementos.length + i] = numElementos[i];    //ALMACENA EN EL ARREGLO EL NUMERO DE ELEMENTOS    
  }

  arrSec.forEach((el) => { numId = numId + el })

  const typeId = {
    'prdct' : () => {
      return id = `PRD${data.carac.categoria[0].toUpperCase()}_${numId}`;
    },
    'usuInvent' : () =>{},
    '' : () =>{},
    
  }

  return typeId[crud]();

}

export default generateId;