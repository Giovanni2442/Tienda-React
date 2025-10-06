import { useEffect, useState } from "react";
import { mdlDtaForm, mdlProducts } from '../../utils(Auxiliares)/modelCrud.js';
import RequestService from '../../../services/RequestService.js';
import { usePrdct } from '../../hooks/usePrdct';
import Swal from 'sweetalert2'
import { generateId } from "../../../utils/generateId.js";
import { vldFrm } from '../../../validaciónes/validaForm/vldFrm.js';
import { vldPrdctFrm } from "../../utils(Auxiliares)/validaciones/vldPrdctForm/vldPrdctForm.js";
import { FechaRegistro } from "../../../services/FechaRegistro.js";
import { calculaStock } from "../../utils(Auxiliares)/calculaStock/calculaStock.js";

//   --- MANEJADOR PARA LOS SUB-jSON ---

//ARREGLAR EL PARAMETRO 'REFE'
export const productsHandle = (
  refe,                                   //REFERENCIA AL FORM
  typBtn,                                 //TIPO DE BOTON "AGREGAR" Ó "ACTUALIZAR"
  clsMdl,                                 //CERRAR EL MODAL FORMULARIO
  clrs,                                   //HOOK PERSONALIZADO DE COLORES
  setReload                               //REFRESCA LA PAGINA AL MANIFESTAR UN CAMBIO
) => {

  //  --HOOK DE PRUEBAS--
  const formData = new FormData();                      //OBJETO PARA ALMACENAR IMAGENES 
  const rqst = new RequestService();                    //PETICIÓNES FETCH AL SERVIDOR
  const prdct = usePrdct();                             //CUSTOM HOOK
  const [prdctId,setPrdctId] = useState("");            //ID DEL PRODUCTO SELECCIÓNADO  
  const [DtaForm,setDtaForm] = useState(mdlDtaForm()); 
  
  let vld = vldFrm(prdct.prdct);      //HOOK DE VALIDACIÓNES
  let vldPrdct = vldPrdctFrm();

  /* --- MONITOREA EL JSON PARA HACER LA PETICIÓN A LA API PRDCT -- */
  useEffect(() => { 
    typBtn !== 'VIEW' && (
      Object.keys(prdct.prdct.color).length !== 0 && handleSubmitPrdct(prdctId)
    )    
  },[prdct.prdct,prdctId]);

  /* --------METODOS AUXILIARES---------------*/
  //LIMPIAR FORULARIO
  const clrForm = () => {
    let objClr = mdlProducts();                                       //OBJETO DE PRODUCTOS AUXILIAR VACIO     
    if(refe.current === null){          
      prdct.setPrdct(objClr);
      clrs.clearClr();
      return;
    }

    let inptsAdd = refe.current.querySelectorAll(`input`);            //INPUTS DEL FORMULARIO
    let slctCat = refe.current.querySelectorAll(`select`);
    
    // --- LIMPIA TODOS LOS SELECT DEL FORMULARIO --- //
    slctCat.forEach((el) => {
      el.value = '';
      el.style = `border : 2px solid black`;
    })                            

    // --- LIMPIA LAS ENTRADAS DEL FORMULARIO ---
    for (let i = 0; i < inptsAdd.length; i++) {       //RECORRE LAS ENTRADAS DEL FORMULARIO PARA RELLENAR 
      if(i<4){
        inptsAdd[i].value = '';
        inptsAdd[i].style = `border : 2px solid balck`;
      }
      if(i>3 && i<10){
        inptsAdd[i].value = '';
        inptsAdd[i].style = `border : 2px solid balck`;
      }
    }

    //LIMPIA EL HOOK DE ERRORES
    if(Object.keys(vld.error).length !== 0){ vld.setError({}); }
    
    prdct.setPrdct(objClr);
    clrs.clearClr();    
  }


  const pruHandle = async() => {    
    console.log(calculaStock(prdct.prdct.carac.tallas));     
    
  }


  /* -----------------------------------------*/

  //MANEJADOR VERIFICA EL TIPO DE BOTON Y GUARDA EN LA BD
  const handleSubmitPrdct = async (id) => {
    //API URL PRODUCTO
    const urlPrdct = "http://127.0.0.1:8080/prdct/";
    const urlUpdtPrdct = `http://127.0.0.1:8080/prdct/${id !== undefined && id}`;
    const urlFileUpdt = `http://127.0.0.1:8080/files/updtFile/${id !== undefined && id}`;
    let auxObj = {"Color" : {}};

    for (const [key,value] of Object.entries(prdct.prdct.color)) {      //RECORRE EL OBJETO COLOR DE PRODUCTOS
      for (const [k,v] of Object.entries(value.imagenes)) {             //RECORRE EL OBJETO DE IMAGENES AGREGADAS
        //VERIFICA EL CAMBIO DE 'JSON' A 'STRING' EN IMAGENES, QUEDANDO SOLO SU RUTA
        if(typeof v === "string"){
          if(typBtn !== 'ACTUALIZAR'){
            console.log("Agregar producto!");
            await rqst.Request(prdct.prdct,urlPrdct,"add").then((el) => {
              console.log(el);
              
              if (el.data.msg !== "GUARDADO!") { alert("--> : Ocurrio un error!"); return; }
              Swal.fire({
                title : "PRODUCTO GUARDADO!",
                text: `Se AGREGO : ${prdct.prdct.idProducto}`,
                icon: "success"
              }).then((el) => {
                if (el.isConfirmed) {
                  clsMdl();
                  clrForm();
                  setReload(true);
                }
              })
              
              return;   //FINALIZA 
            })
            return;
          }
          
          //---PREPARA EL OBJETO PARA ACTUALIZAR LAS CARPETAS EN EL SERVIDOR ---//
          Object.entries(prdct.prdct.color).forEach(([key,value]) => {            
            auxObj.Color[key] = Object.values(value.imagenes)                 //AGREGA EN EL OBJETO AUXILIAR EL COLOR CON 'KEY'
              .map(i => i.split("/")[6]                                       //TRANSFORMA LA RUTA AL NOMBRE DEL ARCHIVO
              .replace(/%20/g, " "));                                         //SUBSTITUYE HA ESPACIÓS EN BLANCO
          })
                    
          await rqst.Request(auxObj,urlFileUpdt,"update");
          await rqst.Request(prdct.prdct,urlUpdtPrdct,"update")
          .then(el => {
            console.log(el);
            
            if (el.data.msg !== "ACTUALIZADO") { alert("Ocurrio un error!"); return; }
            Swal.fire({
              title : "PRODUCTO ACTUALIZADO!",
              text: `Se Actualizo : ${id}`,
              icon: "success"
            }).then((el) => {
              if (el.isConfirmed) {
                clsMdl();
                clrForm();
                setReload(true);
              }
            })
            
            return;
          })
          return;
        }
      }
    }
  }

  //MANEJADOR
  const handleSubmit = async () => {
    const urlPru = "http://127.0.0.1:8080/files/addFile";               //URL FILES ADD
                                                            
    //BANDERIN     
    let addFile = false;            //SI EXISTE UN ARCHIVO FILE AL HACER ACTUALIZACIÓN
    let cntImgs = 0;                //CONTADOR DE IMAGENES PARA ASIGNAR ID

    try { 
      //BLOQUE DE VALIDACIÓNES
      vld.vldObjPrdct(refe);            //VALIDA ENTRADAS PRINCIPALES DEL FORM
      vld.vldDtaErr(vld.error);
      vldPrdct.vldObjClrs(prdct.prdct);
      vldPrdct.vldObjCarac(prdct.prdct,refe);
    } catch (err) {            
      vld.showMdl(err[0],err[1])
      return;
    } 

    // GENERAR ID AUTOMATICAMENTE
    const idPrdct = await generateId(prdct.prdct.idProducto,'prdct',prdct.prdct);           
    prdct.addId(idPrdct);
    //AGREGAR FECHA DE REGISTRO
    prdct.addFecha(FechaRegistro());
    prdct.addInptVl('Producto','stockTotal',calculaStock(prdct.prdct.carac.tallas))
        
    //--MODIFICA EL JSON 'PRODUCTOS' PARA SU INSERCIÓN--
    let auxObjtPrdct = (typeAdd,url) => {
      for (const [key,value] of Object.entries(prdct.prdct.color)) {          //RECORRE EL OBJETO COLOR
        for (let i = 0; i < Object.keys(value.imagenes).length; i++) {        //ITERA LAS IMAGENES PARA OBTENER SU POSICIÓN
          const [ki,v] = Object.entries(value.imagenes)[i];                   //PARA CADA ITERACIÓN SE OBTIENE SU KEY Y VALUE
          
          //verificar el atributo 'file' del json
          Object.entries(v).forEach(([k,v]) => {
            if(typeAdd !== 'preview'){
              if(k === 'file'){
                prdct.addClrsFiles(key,i,url.data.imgUrl[cntImgs],'addUrl');
                cntImgs ++;
              }
              if(k === 'urlUpdt'){ prdct.addClrsFiles(key,i,v,'addUrl'); }
              
            }
            if (k === 'file') {
              addFile = true;
              //RECOLECTA LOS DATOS DEL OBJETO ORIGINAL   
              formData.append("colors",key),    //ALMACENA LOS COLORES
              formData.append("imgId",ki),      //ALMACENA EL ID DE LAS IMAGENES
              formData.append("files",v)        //ALMACENA LAS IMAGENES DE TIPO FILE
            }
          });
        }
      }
    }
    
    //AGREGA EL ID DEL PRODUCTO PARA CREAR LA CARPETA
    formData.append("id",idPrdct);    
        
    auxObjtPrdct('preview');    //ALIMENTA LA API 'formData'
      
    if(!addFile){               //VERIFICA SI HAY UN FILE AGREGADO
      auxObjtPrdct('addUrl');   //AÑADIR LAS URL DE LA BD
      return;
    }
    if(addFile){                //AGREGA LA NUEVA IMAGEN A LA CARPETA
      //PETICIÓN CREACIÓN DE URL´S IMAGENES
      const urlImgs = await rqst.Request(formData,urlPru,"addFiles");
      console.log(urlImgs);
      auxObjtPrdct('addUrl',urlImgs);
      return;
    } //*/
  }

  //MANEJA LAS ENTRADAS DE LOS INPUT
  const handleInpt = (e,grupo,regex) => {
    let value = e.target.value;
    let valueImg = e.target;
    let name = e.target.name;

    //INPUT VACIO
    try {
      vld.vldInpt(e,regex);
    } catch (err) { return; }
    
    
    //DICCIÓNARIO DE OPCIONES 
    const addObjt = {                
      'Producto' : () =>{     
        prdct.addInptVl(grupo,name,e.target);
        return;
      },      
      'Carac' : () =>{
        prdct.addInptVl(grupo,name,e.target);
        return;
      },
        
      [`${grupo === 'detalles' ? 'detalles' : 'tallas'}`] : () =>{ 
                 
        setDtaForm({
          ...DtaForm,
          carac : {
            ...DtaForm.carac,
            [grupo] : {
              ...DtaForm.carac[grupo],
              value : e.target.value
            }
          }
        });
        return;
      },
    }

    e.target.style = `
      border : 2px solid green;
    `;
    //EJECUTA EL DICCIÓNARIO
    addObjt[grupo]();           
  }

  const handleFile = (e,clr,hookPrdct,typeEventFile) => {
    e.preventDefault();       // Previene el comportamiento por defecto
    e.stopPropagation(); 
    
    let id = 0;                                                 //ID DEL ARCHIVO
    const imagenes = hookPrdct.prdct.color[clr]?.imagenes;      //Verifica si `imagenes` está definido    
    
    if (!imagenes) {                                            //TRUE SI IMAGENES ES UNDEFINED
      id = 0;                                                   //SI NO EXISTEN IMAGENES, RETORNA '0' COMO ID
    } else {
      const numImagenes = Object.keys(imagenes).length;         //TOMA EL NUMERO DE IMAGENES EXISTENTES

      if (numImagenes !== 1) {                                  //SI EL EL NUMERO DE IMAGENES NO ES '1'
        id = numImagenes;
      } else {
        id = id === 0 ? numImagenes : 0;
        //console.log(id);
      }
    }
  
    //DETERMINA SI ES UN DRAW AND DROP O UN BOTON
    let file = typeEventFile === "btn" 
      ? e.target.files[0]
      : e.dataTransfer.files[0]
    
    //autoId('color','+');
    hookPrdct.addClrsFiles(clr,id,file,'preview');

  }

    return {
      handleSubmit,
      handleInpt,
      handleFile,
      setDtaForm,
      setPrdctId,      
      clrForm,
      pruHandle,
      prdctId,
      prdct,
      vld,          //HOOK DE ERRORES
      DtaForm,
    };
  
}

export default productsHandle;
