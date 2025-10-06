import { useEffect, useState } from "react";
import RequestService from "../../../services/RequestService";
import { mdlProducts } from "../../utils(Auxiliares)/modelCrud";
import Swal from "sweetalert2";

export function indexHandle(refe,hookPrdct,hookClrs){
  const rqst = new RequestService();            //PETICIÓNES FETCH AL SERVIDOR

  const handleBuscador = (setData,data,value) => {
          
    if(String(value).length === 0){
      setData(data);
      return;
    }
          
    let jer = data.filter((el) =>
      el.nombre.toUpperCase().
      includes(value.toUpperCase()));      
        
    setData(jer);
            
  }

  const handleActualizar = async (id,setId) => {
    console.log("Panch0");
         
    let urlPrdctGet = `http://127.0.0.1:8080/prdct/${id}`;
    let inptsAdd = refe?.current.querySelectorAll(`input`);
    let slctCateg = refe.current.querySelectorAll(`select`);               //BLOQUE DE OPCIÓNES
    let result = await rqst.Request('',urlPrdctGet,'getId');
    let objAux = mdlProducts();             //OBJETO AUXILIAR DE PRODUCTOS
    
    setId(id);
          
    // ---- RELLENA EL FORMULARIO CON LOS VALORES DE LA BD ---
    for (let i = 0; i < inptsAdd.length; i++) {       //RECORRE LAS ENTRADAS DEL FORMULARIO PARA RELLENAR 
      if(inptsAdd[i].id === 'inptFile'){              //EVITA LOS 'INPTFILE' OCULTOS
        continue; 
      }
    
      if(i<=1){
        //console.log("PRIMEROS 4 : ",inptsAdd[i].name);
        inptsAdd[i].value = result.data[inptsAdd[i].name];
        objAux['idProducto'] = result.data.idProducto;
        objAux[inptsAdd[i].name] = result.data[inptsAdd[i].name];               //ALMACENA EN EL OBJETO AUXILIAR LO QUE TIENE EL GET
      }

      if(i>=2){
        //console.log("JSON CARAC ->  : ",inptsAdd[i].name);
        inptsAdd[i].value = result.data.carac[inptsAdd[i].name] !== undefined ? result.data.carac[inptsAdd[i].name] : "nel" ;
        objAux.carac[inptsAdd[i].name] = result.data.carac[inptsAdd[i].name];   //ALMACENA EN EL OBJETO AUXILIAR
      }
    }

    //ALMACENAMOS LAS ENTRADAS DE TEXTO AL OBJETO AUXILIAR
    hookPrdct.setPrdct(objAux);

    /******************************************************************** */
    
    /********** PINTA LAS IMAGENES DEL PRODUCTO ************/
    for (const [key,value] of Object.entries(result.data.color)) {          //RECORRE EL OBJETO COLOR
      hookPrdct.addClrsUpdt(key,value.idClr);                              //AGREGA EL ID DEL COLOR PARA PODER HACER LA ACTUALIZACIÓN
      hookClrs.addClrs(key);                                                     //MUESTRA LAS TARJETAS CON EL COLOR QUE SE AGREGO AL PRODUCTO
      
      for (let i = 0; i < Object.keys(value.imagenes).length; i++) {        //ITERA LAS IMAGENES PARA OBTENER SU POSICIÓN
        const [k,v] = Object.entries(value.imagenes)[i];                    //PARA CADA ITERACIÓN SE OBTIENE SU KEY Y VALUE
        let nameFile = v.split('/')[6].replace(/%20/g, " ");                //ACCEDE AL NOMBRE DEL ARCHIVO Y QUITA EL '%20' PARA DEJARLO CON ESPACIÓS EN BLANCO
        hookPrdct.addClrsFiles(key,i,v,'update',nameFile)                //MODIFICA EL JSON PRODUCTO 
      }
    }

    /******************************************************** */

    // --- AGREGA A LOS SELECT EL VALOR DEL REQUEST ---
    
    slctCateg[0].value = result.data.carac.descuento;         //RELLENA EL 'SELECT' DESCUENTO
    slctCateg[1].value = result.data.carac.categoria;         //RELLENA EL 'SELECT' CATEGORIA 
    Object.entries(objAux.carac).forEach(([key,value]) => {   //ALMACENA LO QUE TRAE DE LA BD
      if(typeof value !== 'object'){  
        objAux.carac[key] = result.data.carac[key];
        return;
      }
      objAux.carac[key] = result.data.carac[key];
    })

  }

  //    --- DELETE PRODUCT  ---
  const handleDlt = async (id,data) => {
    let urlDlt = `http://127.0.0.1:8080/files/dltFile/${id}`;
    let urlDltPrdct = `http://127.0.0.1:8080/prdct/${id}`;
  
    // --- MODAL PARA LA ELIMINACIÓN --- 
    Swal.fire({
      title: `¿ESTAS SEGURO DE ELIMINAR ${id}`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Eliminar"
    }).then(async (result) => {
      
      if (result.isConfirmed) {
        await rqst.Request("",urlDlt,"delete");
        await rqst.Request("",urlDltPrdct,"delete");
        data(true);
        Swal.fire({
          title: "PRODUCTO ELIMINADO!",
          text: `Se ha elimnado  : '${id}'`,
          icon: "success"
        });
      }
    });//*/
  }

  //VISTA
  const handleView = async(id,setId) => {
    let urlPrdctGet = `http://127.0.0.1:8080/prdct/${id}`;
    let result = await rqst.Request("",urlPrdctGet,"getId");
    
    hookPrdct.setPrdct(result.data);
    setId(id);
    
  }

  return {
    handleActualizar,
    handleDlt,
    handleView,
    handleBuscador    
  }


}

export default indexHandle;