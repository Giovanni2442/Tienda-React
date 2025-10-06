/*
  ARCHIVO QUE CONTIENE METODOS DE VALIDACIÓN
  PARA LAS ENTRADAS DE TEXTO Ó BOTONES
*/

import Swal from "sweetalert2";
import { useEffect, useState } from "react";
export function vldFrm(prdct){
  //let inptsAdd = refe.current.querySelectorAll(`input`);            //ENTRADAS DEL FORMULARIO
  //let slct = refe.current.querySelectorAll(`select`);               //BLOQUE DE OPCIÓNES
  const [error,setError] = useState({});                            //ERRORES EN EL FORMULARIO
  let arrErr = [];                                                  //ARREGLO AUXILIAR AGREGA INPTS VACIÓS

  //BANDERIN      
  let errVoid = true;             //CAMPOS VACIOS

  const showMdl = (title,text) => {
    Swal.fire({
      icon : 'error',
      title : title,
      text : text
    });
  }

  //CONTROLADOR HOOK ERRORES
  let InptError = (msgErr,e) => {
    if(typeof e !== 'string'){                //SI 'e' ES DIFERENTE A UN MENSAJE "STRING" , AGREGA EL ARREGLO CON LO ERRORES ALMACENADOS
      setError(err => {
        let newErr = {...err}
        e.forEach(element => {                //RECORRE EL ARREGLO CON LOS ERRORES RECOLECTADOS
          newErr[element] = msgErr  
        });
        return newErr;
      })
      return;
    }

    setError({...error,
      [e] : msgErr,
    });    
  }

  const vldInptVoid = (e) => {
    let name = e.name;
    let value = e.value;

    //INPUT VACIO
    if(value == ''){
      console.log("vacio!");  
      InptError('Campo Vacio!',name);
      e.style = `
        border : 2px solid red`;      
    }

  }

  // --- VERIFICA ENTRADAS VACIAS --- 
  const vldInpt = (e,regex) => {
    let name = e.target.name;
    let value = e.target.value;
      
    //INPUT VACIO
    if(value == ''){
      console.log("vacio!");  
      InptError('Campo Vacio!',name);
      e.target.style = `
        border : 2px solid red`;
      throw new Error;
    }

    if(regex !== ''){
      //ERROR DE VALIDACIÓN
      if(!regex(value)){
        InptError('Error de Validación!',name);
        e.target.style = `
          border : 2px solid red; `;
        throw new Error;
      }
    }

    //ELIMINA EL ERROR SI ES QUE ESTA
    setError(err =>{                
      const newErr = {...err};
      delete newErr[name];
      return newErr;
    });
  }

  //  --- VERIFICA SI EXISTEN DATOS ERRONEOS --- 
  const vldDtaErr = () => {
    if(Object.keys(error).length !== 0){
      console.log("Campos errorneos!");
      throw new Object([
       'Campos erroneos!',
        'Existen campos erroneos en el formulario...'
      ]);
    }
  }

  //  --- VALIDA LAS ENTRADAS PRINCIPALES DEL FORMULARIO ---- 
  const vldObjPrdct = (refe) => {    
    let inptsAdd = refe.current.querySelectorAll(`input`);            //ENTRADAS DEL FORMULARIO
        
    //--VERIFICA CAMPOS VACIOS ANTES DE INSERTAR--  
      //EVITA EL USO DEL INPT FILE OCULTO
    for (let i = 0; i < inptsAdd.length; i++) {
      if(inptsAdd[i].id === 'inptFile'
      ){ continue; }
      
      //VERIFICA ENTRADAS VACIAS EN PRODUCTO
      if(inptsAdd[i].value === ''
        && inptsAdd[i].id !== 'inptMiniFrm'){
        arrErr.push(inptsAdd[i].name);                      //ALMACENA EL NOMBRE DEL INPUT VACIO EN EL HOOK
                
        inptsAdd[i].style = `border : 2px solid red;`;
        errVoid = false;
      }
    }

    //AGREGA EL ARREGLO CON LOS ERRORES AL HOOK
    if(arrErr !== 0){
      InptError('Formulario Vacio!',arrErr);
    }

    //CAMPOS VACIÓS
    if (!errVoid) {
     throw new Object([
      "Campos vaciós!",
      "Favor de llenar los campos del formulario..."
    ]);
    }
  }


  const vdlSelect = (refe) => { 
    console.log("hola");
       
    let slct = refe.current.querySelectorAll(`select`); 

    slct.forEach((slc) => {
      if(slc.value === ''){            //VERIFICA EL VALOR DEL SELECT
        slc.style = `border : 2px solid red;`;   //PINTA EL BORDE DEL SELECT VACIO
        errVoid = false;                        //BANDERIN 
      }      
    })

    if(!errVoid){                               //VERIFICA EL BANDERIN SI HAY SELECT VACIOS
      throw new Object([                        //ATRAPA LA EXCEPCIÓN
        'Existen campos vaciós!',
        'Uno de los campos esta vacio...'
      ]);
    }
  }

  return {
    showMdl,
    vldInpt,
    vldDtaErr,
    vldObjPrdct,
    vdlSelect,
    vldInptVoid,
    setError,
    error
  }
}