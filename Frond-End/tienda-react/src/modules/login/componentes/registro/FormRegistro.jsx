import { useRef } from "react"
import '../../styles/registro/registro.css';
import '../../hooks/FormUssers/useUsser.js'
import { ussersHandle } from "../../handlers/FormUssers/ussersHandle.jsx";
import { MsgVldInpt } from "../../../validaciónes/validaForm/MsgVldInpt.jsx";
import valida from "../../../validaciónes/validaForm/validacion.js";
import { Link } from "react-router-dom";

export const FormRegistro = () => {
  const refe = useRef();

  // --- MANEJADOR FORM USUARIOS --- 
  const handleUssrs = ussersHandle();

  //VALIDACIÓNES
  const regex = new valida();
  const msg = MsgVldInpt(handleUssrs.vld.error);

  return(
    <article className="Cnt-frm-Usser">
      <div className="Cnt-frm">
        <h2 className="tittle-formUsser">
          INGRESAR USUARIO!
        </h2> 

        {/* --- FORMULARIO REGISTRO DE USUSARIOS ---  */}
        <form className="frmUsser"
          ref={refe}
        >

          <div className="Cnt-inpts">

            {/* ID 
              NOTA : GENERAR EL ID DE MANERA AUTOMATICA 
                CONBASE A LOS DATOS DEL FORMULARIO
            */}
            <div className="form-floating id">
              <input                
                type="text"
                name="idUsuInv"
                className="form-control id"                
                placeholder="idUsuario"
                onChange={(e) => { 
                  handleUssrs.handleInpt(e,regex.vrfAny);                  
              }}              
            />
              <label htmlFor="floatingInput">Id</label>            
              { msg.msgErr('idUsrInv') }
            </div>

            {/* NOMBRE */}
            <div className="form-floating nombre">
              <input                
                type="text"
                name="nombre"
                className="form-control nombre"                
                placeholder="Nombre"
                onChange={(e) => {
                  handleUssrs.handleInpt(e,regex.vrfIsLetter);                                     
              }}              
            />
              <label htmlFor="floatingInput">Nombre</label>            
              { msg.msgErr('nombre') }
            </div>

            {/* APELLIDOS */}
            <div className="form-floating apellidos">
              <input                
                type="text"
                name="apellidos"
                className="form-control apellidos"                
                placeholder="Apellidos"
                onChange={(e) => { 
                  handleUssrs.handleInpt(e,regex.vrfIsLetter);                                     
              }}              
            />
              <label htmlFor="floatingInput">Apellidos</label>            
              { msg.msgErr('apellidos') }
            </div>

            {/* EDAD */}
            <div className="form-floating edad">
              <input                
                type="text"
                name="edad"
                className="form-control edad"                
                placeholder="Edad"
                onChange={(e) => { 
                  handleUssrs.handleInpt(e,regex.vrfIsNumber);                                     
              }}              
            />
              <label htmlFor="floatingInput">Edad</label>            
              { msg.msgErr('edad') }
            </div>

            {/* TELEFONO */}
            <div className="form-floating tel">
              <input                
                type="text"
                name="telefono"
                className="form-control tel"                
                placeholder="Telefono"
                onChange={(e) => { 
                  handleUssrs.handleInpt(e,regex.vrfIsNumber);                                     
              }}              
            />
              <label htmlFor="floatingInput">Telefono</label>            
              { msg.msgErr('telefono') }
            </div>

            {/* EMAIL */}
            <div className="form-floating email">
              <input                
                type="text"
                name="email"
                className="form-control email"                
                placeholder="Email"
                onChange={(e) => { 
                  handleUssrs.handleInpt(e,regex.vrfEmail);                                                       
              }}              
            />
              <label htmlFor="floatingInput">Email</label>            
              { msg.msgErr('email') }
            </div>

            {/* PASSWORD */}
            <div className="form-floating pass">
              <input                
                type="text"
                name="password"
                className="form-control pass"                
                placeholder="Password"
                onChange={(e) => { 
                  handleUssrs.handleInpt(e,regex.vrfAny);                                                       
              }}              
            />
              <label htmlFor="floatingInput">Password</label>            
              { msg.msgErr('password') }
            </div>

            {/* SELECCIÓNAR SEXO */}            
            <div className="Cnt-rol">                 
              <p>
                {"Tipo de genero"}
              </p>

              <select
                name="sexo"
                id="sexo"
                onChange={(e) => {                                  
                  handleUssrs.ussrs.addInptVl(e.target.name,e.target.value);                  
                  e.target.style = `border : 2px solid green`;
                }}
              >
                <option value={""}>{"Elegir Genero ...."}</option>
                <option value={"Mujer"}>Mujer</option>
                <option value={"Hombre"}>Hombre</option>
              </select>
            </div>

            {/* SELECCIÓNAR ROL */}            
            <div className="Cnt-rol">                 
              <p>
                {"Rol del Usuario"}
              </p>

              <select
                name="rol"
                id="rol"
                onChange={(e) => {
                  handleUssrs.ussrs.addInptVl(e.target.name,e.target.value);                                                  
                  e.target.style = `border : 2px solid green`;
                }}
              >
                <option value={""}>{"Elegir rol ...."}</option>
                <option value={"ADMINISTRADOR"}>ADMINISTRADOR</option>
                <option value={"ALMACENISTA"}>ALMACENISTA</option>
              </select>
            </div>
          </div>
          
          {/* CONTENEDOR BOTON */}
          <div className="Cnt-btn-submit">
            <span>
              ¿Ya tienes una cuenta?  <Link style={{textDecoration : 'none'}} to="/login">Iniciar seción</Link>
            </span>

            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {                              
                handleUssrs.handleSubmit(refe);
              }}
            >
                Registrar
            </button>
          </div>                
        </form>

      </div>
            
    </article>
  )
}