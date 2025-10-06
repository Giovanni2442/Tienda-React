import { useState } from "react";
import { mdlProducts } from "../utils(Auxiliares)/modelCrud";

export const usePrdct = () => {
  const [prdct,setPrdct] = useState(mdlProducts());
  
  // -- AGREGAR FECHA DEL PRODUCTO --  
  const addFecha = (fechaRegistro) => {
    setPrdct(prev => ({
      ...prev,
      registro : fechaRegistro
    }))
  }

  // -- AGREGAR ID --
  const addId = (value) => {        
    setPrdct(prev => ({
      ...prev,
      idProducto : value
    }))
  }

  /* --------- MANEJO DE ENTRADAS DE TEXTO ---------- */
  const addInptVl = (ObjGroup,ObjName,vlInpt) => {
    //DICCIÓNARIO DE OPCIONES
  
    const addObjt = {              
      'Producto' : () =>{
        ObjName === "Status" 
          ? (
            setPrdct( prev => ({
              ...prev,
              [ObjName] : vlInpt.changed === false ? "Alta" : "Baja"
             }))
          )
          : (
            setPrdct( prev => ({
              ...prev,
              [ObjName] : vlInpt.value
             }))
          )        
        
      },
      'Carac' : () =>{
        setPrdct({
          ...prdct,
          carac : {
            ...prdct.carac,
            [ObjName] : vlInpt
          }
        })
      }
    }
    addObjt[ObjGroup]();
  }

  /****************************************************/
  
  /* --------- MANEJO DE ARCHIVOS Y COLORES ---------- */

  //AGREGA EL ID DE LA IMAGEN QUE TRAE DE LA BD
  const addClrsUpdt = (clr,id) => {
    setPrdct((prevPrdct) => ({
      ...prevPrdct,
      color : {
        ...prevPrdct.color,
        [clr] : {
          ...prevPrdct.color[clr],
          idClr : id
        }
      }
    }));
  }

  //  --- AGREGA LAS IMAGENES EN LOS COLORES --- 
  const addClrsFiles = (clr,id,file,typeAdd,name) => {
  
    setPrdct((prevPrdct) => ({
      ...prevPrdct,
      color : {
        ...prevPrdct.color,
        [clr] : {
          ...prevPrdct.color[clr],
          imagenes : {
            ...prevPrdct.color[clr]?.imagenes,
            [`Img_${id}`] :
            /* -- MODIFICA EL JSON SI SE TRAE DE LA BD O SE AGREGA UN ARCHIVO --*/
            typeAdd !== 'preview'      //NO ES PREVIEW
              ? typeAdd !== 'update'
                ? file
                : ({
                    urlUpdt : file,
                    name : name
                  })
              : {
                file : file,
                urlPrvw : URL.createObjectURL(file)
              }
          }
        }
      }
    }));
  }
  
  //ELIMINA IMAGENES DEL COLOR
  const dlteClrsFiles = (clr,id,setLstClrs) => {
    let renderImgs = {};      //GUARDA UNA COPIA DEL LAS IMAGENES CON SU NUEVO ID
    let bnd1 = 0;             //INDICE DE CADA IMAGEN
    
    ///*
    //FUNCIÓN QUE DETERMINA EL TIPO DE ELEMENTO A ELIMINAR
    let b1 = (clr,id,lstClrs,setClrs) => {

      //--ELIMINA EL COLOR--
      if(id === ''){
        const newClrs = {...lstClrs.color}    //ACCEDE AL OBJETO COLOR DEL PRODUCTO 
        delete newClrs[clr]                   //ELIMINA EL COLOR SELECCIÓNADO DEL OBJETO COLOR 
        setClrs.dltClr(clr);               //ELIMNA EL COLOR EN EL HOOK DE COLORES
        
        return {                              //RETORNA EL CONJUNTO DE COLORES
          ...lstClrs,
          color : newClrs
        }
      }
  
      //--ELIMINA LA IMAGEN--
      const newClrs = {...lstClrs.color[clr].imagenes}
      delete newClrs[id]

      if(Object.keys(newClrs).length === 0){
        const newClrs = {...lstClrs.color}    //ACCEDE AL OBJETO COLOR DEL PRODUCTO 
        delete newClrs[clr] 
        
        setLstClrs.dltClr(clr);               //ELIMNA EL COLOR EN EL HOOK DE COLORES
  
        return {                              //RETORNA EL CONJUNTO DE COLORES
          ...lstClrs,
          color : newClrs
        }
      }
      
      //RECORRE LA COPIA Y REASIGNA EL NUEVO ID PARA LAS IMAGENES
      Object.entries(newClrs).forEach(([key,value]) =>{
        //console.log(bnd1,key,value);
        renderImgs[`Img_${bnd1}`] = value;
        bnd1 ++;
      })

      return {
        ...lstClrs,
        color: {
          ...lstClrs.color,
          [clr] : {
            ...lstClrs.color[clr],
            imagenes : renderImgs
          }
        }
      };
    } 

    //ELIMINAR COLOR Ó IMAGENES DEL COLOR
    setPrdct(lstClrs => b1(clr,id,lstClrs,setLstClrs));//*/
  }

  /*************************************************************/

  /* --------- MANEJO DE TALLAS ---------- */
  const addTalla = (id,typeCarac,inpts) => {
      
    setPrdct((prevPrdct) => ({
      ...prevPrdct,
      carac: {
        ...prevPrdct.carac,
        [typeCarac]: {
          ...prevPrdct.carac?.[typeCarac],
          [id]: inpts.length === 1
            ? inpts[0].value
            : {
                talla : inpts[0].value,
                stock : inpts[1].value
              }
        }
      }
    }));
    
  }

  return {
    prdct,
    addInptVl,
    addClrsFiles,
    addClrsUpdt,
    addTalla,
    dlteClrsFiles,
    setPrdct,
    addFecha,
    addId
  }
}