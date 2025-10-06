/* 
  ARCHIVO QUE CONTIENE MANEJADORES DE EVENTOS
  PARA LOS MINI FORMULARIOS QUE CONTIENE EL APARTADO
  DE  "CARACTERISTICAS" DEL PRODUCTO
*/

import { useEffect, useState } from "react";
import { mdlDtaForm } from "../../../utils(Auxiliares)/modelCrud";

export function miniForm(handlePrdct,refe,typeCarac){
  let bnd1 = 0;
  let renderDtls = {};

  const [typBtn,setTypBtn] = useState('');


  // --- HANDLE ELIMINA ELEMENTOS DEL FORM ---
  const DltElement = (id) => {
    console.log("ELIMINAR!",typeCarac);
    console.log(handlePrdct);
    
    const newDltElmnts = (lstElmnts) => {
      const newClrs = {...lstElmnts.carac[typeCarac]}
      delete newClrs[id]  
      
      //RECORRE LA COPIA Y REASIGNA EL NUEVO ID PARA LAS IMAGENES
      Object.entries(newClrs).forEach(([key,value]) =>{
        //console.log(bnd1,key,value);
        renderDtls[`${typeCarac}_${bnd1}`] = value;
        bnd1 ++;
      })

      return {
        ...lstElmnts,
        carac: {
          ...lstElmnts.carac,
          [typeCarac] : renderDtls
        }
      }
    }

    //ACTUALIZA EL JSON 'CARAC' CON EL ELEMENTO ELIMINADO
    handlePrdct.prdct.setPrdct(lstElmnts => newDltElmnts(lstElmnts))
  }

  // --- HANDLE ACTUALIZA EL ELEMENTO TRAIDO DESDE LA BD --- 
  const UpdtElement = (id,value) => {
        
    let typeInpt = typeCarac === 'tallas' ? 'input' : 'textarea';     //VERIFICA SI ES UN TEXTAREA O UN INPUT
    let inptDtls = refe.current.querySelectorAll(`${`.frm_${typeCarac}`} ${typeInpt}`);
    console.log(inptDtls);
    
    
    setTypBtn(id);

    if (inptDtls.length !== 2) {
      inptDtls[0].value = value
      return;
    }
    
    inptDtls[0].value = value.talla;
    inptDtls[1].value = value.stock;
    return;
    
  }

  // --- ENTRADA DE TEXTO PARA LOS DETALLES --- 
  const AddElmnts = () =>{
    
    let error = handlePrdct.vld.error;                              //HOOK DE ERRORES
    let bnd = true;                                                 //BANDERIN DE VERIFICACIÓNES

    let typeInpt =                                                  //VERIFICA EL TIPO DE ENTRADA, DEPENDIENDO DEL FORM
      typeCarac === 'tallas' ? 'input' : 'textarea';

    let inptsAdd = refe.current                                 //ACCEDE A LAS ENTRADAS DE TEXTO
      .querySelectorAll(`.frm_${typeCarac} ${typeInpt}`);  
    
    let clearDtaForm = () => {                                      //LIMPIA EL JSON Y LA ENTRADA DE TEXTO
      
      inptsAdd.forEach((el) => {
        el.value = "";
        //PINTA EL BORDE DE COLOR NEGRO
        inptsAdd.style = `            
          border : 2px solid black;
        `
      })      
    }
                    
    //VALIDACIÓN DE INPTS
    inptsAdd.forEach((el) => {                    //RECORRE LOS INPTS 
      if(el.value.length === 0){        
        el.style = `
          border : 2px solid red;
        `;
        bnd = false;        
      }

      if(error.hasOwnProperty(el.name)){ bnd = false }    
    })    
    
    console.log();
    
    if (!bnd) {                   //VERIFICA SI EN VALIDACIÓNES HAY ALGUN ERROR
      alert("error");
      return;
    }


    if(typBtn !== ''){
      handlePrdct.prdct.addTalla(      
        typBtn,
        typeCarac,
        inptsAdd
      );
      setTypBtn('');
      clearDtaForm();
      return;
      
    }
     
    //AGREGAR NUEVO DETALLE    
    handlePrdct.prdct.addTalla(      
      `${typeCarac}_${Object.keys(handlePrdct.prdct.prdct.carac[typeCarac]).length}`,
      typeCarac,
      inptsAdd
    )

    clearDtaForm();

  }

  
  return{
    AddElmnts,
    DltElement,
    UpdtElement
  }
  
}

export default miniForm;


