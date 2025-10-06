import RequestService from "../../services/RequestService";
import { vldFrm } from "../../validaciónes/validaForm/vldFrm";
import { useLogin } from "../hooks/FormLogin/useLogin";

export const loginHandle = () => {
  const login = useLogin();
  const vld = vldFrm();         //VALIDACIÓN PARA ENTRADAS VACIAS
  
  //MANEJA LAS ENTRADAS DE LOS INPUT
  const handleInpt = (e) => {
    let value = e.target.value;
    let name = e.target.name;

    try {
      vld.vldInpt(e,value,'');
    } catch (error) { return; }
            
    //AGREGAR VALORES DEL LOGIN AL HOOK LOGIN
    login.addLogin(name,value);

    e.target.style = `
      border : 2px solid green;
    `;
    
  }

  const handleLogin = async (refe) => {
    const urlLogin = ' http://127.0.0.1:8080/usuInvent/vrfLogin'
    const rqst = new RequestService();

    try {
      vld.vldObjPrdct(refe);
      vld.vldDtaErr();
    } catch (err) {            
      vld.showMdl(err[0],err[1])
      return;
    }

    await rqst.Request(login.login,urlLogin,'add').then((el) => {
      console.log(el.data.msg);      
    });
    
  }

  return{
    handleInpt,
    handleLogin,
    vld
  }
}