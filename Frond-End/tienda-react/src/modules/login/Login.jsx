// import { vldFrm } from '../validaciónes/validaForm/validacion.js';
import { useRef, useState } from 'react';
import '../login/styles/login/login.css'
// import valida from './utils/validación';
// import { vldInpt } from '../validaciónes/validaForm/vldFrm.js';
import { Link } from 'react-router-dom';
import { loginHandle } from './handlers/loginHandle';
import { MsgVldInpt } from '../validaciónes/validaForm/MsgVldInpt';

export const Login = () => {
  const [viewPasswrd,setViewPasswrd] = useState(false);  
  const handleLogin = loginHandle();
  const msg = MsgVldInpt(handleLogin.vld.error);            //MSG DE ERROR EN CADA UNA DE LAS ENTRADAS
  const ref = useRef();

  return(     
    <article className='Cnt-login'>
      <div className='login'>
        {/* TITTULO */}
        <div className="Cnt-tittle">
          <h2>INICIAR SECIÓN</h2>            
        </div>

        <div className='Cnt-icon-usser'>
          <div id='iconUsser'>
            <img src="src/modules/login/assets/usser.png" alt="" />
          </div>
        </div>

        {/* FORMULARIO INICIO DE SECIÓN */}
        <div
          ref={ref}
          className="Cnt-frm-login"
        >
          {/* CORREO ELECTRONICO */}
          <div className="form-floating email">
            <input                
              type='text'
              name="email"
              className="form-control emial"                
              placeholder="Email"
              onChange={(e) => { 
                handleLogin.handleInpt(e);
            }}              
            />

            <label htmlFor="floatingInput">Ingresar correo</label>
            
            { msg.msgErr('email') }
          </div>

          {/* CONTRASEÑA */}
          <div
            className="form-floating password"
            id='Cnt-inpt-psswrd'            
          >
            <input                
              type={ viewPasswrd ? 'text' : 'password' }
              name="password"
              className="form-control password"                
              placeholder="Password"
              onChange={(e) => { 
                handleLogin.handleInpt(e);
            }}              
            />
            <div onClick={() => {viewPasswrd ? setViewPasswrd(false) : setViewPasswrd(true)} }>
              <img src="src/modules/login/assets/ojo.png" alt="" />
            </div>
            <label htmlFor="floatingInput">Ingresar contraseña</label>

            { msg.msgErr('password') }      
          </div>
        </div>  

        {
          
        }

        {/* BOTON SUBMIT */}
        <div className="footer">
          <div id="Cnt-btn-submit">
            <button              
              type="button" 
              className="btn btn-primary"
              onClick={() => {handleLogin.handleLogin(ref)}}
            >
              Ingresar
            </button>
          </div>

          <div id='Cnt-register'>
          <span>¿No estás registrado? <Link to="/registro">¡Click aquí!</Link></span>
          </div>
        </div>
        
      </div>

    </article>             
  )
}

export default Login;