import { useEffect } from "react";
import RequestService from "../../../services/RequestService";
import { vldFrm } from "../../../validaciónes/validaForm/vldFrm";
import { useUsserInv } from "../../hooks/FormUssers/useUsser";
import { mdlUsuInv } from "../../utils/modeUssers";
import { useNavigate } from "react-router-dom";

import Swal from "sweetalert2";
import { FechaRegistro } from "../../../services/FechaRegistro";

export const ussersHandle = () => {
  const ussrs = useUsserInv();        //HOOK USUARIOS
  const navegar = useNavigate();      //HOOK PARA NAVEGAR
      
  //HOOK ERROR DE VALIDACIÓNES
  let vld = vldFrm();

  //MONITOREA LA FECHA DE REGISTRO PARA HACER LA PETICIÓN
  useEffect(() => {
    if (Object.keys(ussrs.usser.registro).length !== 0) {         //SI EL OBJETO 'REGISTRO' NO ESTA VACIO
      requestUssers();
    }
    
  },[ussrs.usser.registro])

  // --- METODO AUXILIAR PARA HACER PETICIÓN A LA API --- 
  const requestUssers = async () => {    
    const urlAddUssr = "http://127.0.0.1:8080/usuInvent/";
    const rqst = new RequestService();
    // /*
    // --- PETICIÓN CREACIÓN DE NUEVO USUARIO PARA EL MANEJO DEL INVENTARIO --- 
    await rqst.Request(ussrs.usser,urlAddUssr,"add").then((el) => {
      if (el.data.msg !== "GUARDADO!") { alert("--> : Ocurrio un error!"); return; }
      Swal.fire({
        title : "PRODUCTO GUARDADO!",
        text: `Se AGREGO : ${ussrs.usser.idUsuInv}`,
        icon: "success"
      }).then((el) => {
        if (el.isConfirmed) {                              
          navegar("/login");        // Redirige a login
          ussrs.clearUssr();         
        }
      })
    })//*/
  }

  // PENDIENTE : HACER QUE EL ID LO GENERE DE MANERA AUTOMATICA
  const generateId = () => {}


  //MANEJA ENTRADAS DE LOS INPUT 
  const handleInpt = (e,regex) => {
    let value = e.target.value;
    let name = e.target.name;
              
    //VALIDACIÓN DEL VALOR
    try {
      vld.vldInpt(e,value,regex);
    } catch (error) { return; }

    //AGREGAR AL JSON USUARIOS
    ussrs.addInptVl(name,value)

    e.target.style = `
      border : 2px solid green;
    `;
  }

  //MANEJA ENVIO DE DATOS 
  const handleSubmit = (refe) => {    
    const fecha = Date();
    const horaRegistro = new Date(fecha).toLocaleTimeString();
    const fechaRegistro = new Date(fecha).toLocaleDateString();

    const registro = {              //GUARDA LA FECHA DE REGISTRO DEL USUARIO
      "fecha" : fechaRegistro,
      "hora" : horaRegistro
    }

    try { 
      //BLOQUE DE VALIDACIÓNES
      vld.vldObjPrdct(refe);            //VALIDA ENTRADAS PRINCIPALES DEL FORM
      vld.vldDtaErr();            
      vld.vdlSelect(refe);      
    } catch (err) {
      console.log(err);
      
      vld.showMdl(err[0],err[1])
      return;
    }

    ussrs.addRegistro(registro);        //AGREGAR FECHA DE REGISTRO AL HOOK      
  }

  return{
    handleInpt,
    handleSubmit,    
    vld,                   //HOOK VELIDACIÓN DE ERRORES
    ussrs                  //HOOK USUARIOS
  }
}