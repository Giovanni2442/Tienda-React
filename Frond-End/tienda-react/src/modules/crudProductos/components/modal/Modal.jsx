import React from "react";
import '../../styles/modal/modal.css'

export const MdlPru = ({
  children,
  vlMdl,
  clsMdl,
  clearTypBtn,
  clearMdl,
  typeBtn
}) => {
  //evita la propagación para los sub elementos
  const handleModalContClick = e => e.stopPropagation();

  return (
    <article
      className={`mdl ${vlMdl && "is-open"}`}
      onClick={() => {    
        console.log("Hola");
        // clearMdl();
        clearTypBtn('');        
        clsMdl();        
      }}
    >
      <div className="modal-container" onClick={handleModalContClick}>
        <button
          className="btn btn-danger modal-close"
          onClick={()=>{
            typeBtn !== 'VIEW'
              ? (
                clearTypBtn(''),              //LIMPIA EL TIPO DE BTN QUE SE PRECIÓNO
                clearMdl(),                   //LIMPIA EL FORMULARIO  
                clsMdl()                      //CIERRA EL FORMULARIO
              )
              : (
                clearTypBtn(''),
                clsMdl()
              )                                    
          }}
        >
            X
        </button>
        {children}
      </div>
    </article>
  )
}