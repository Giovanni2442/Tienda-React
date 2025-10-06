import React from "react";
import '../../styles/index/header/header.css'

export const HeaderCompnt = ({
  setOpen,
  open
}) =>{
  return (
    <>
      <header className="header">
        <nav className="nav">
          <div id="Cnt-tittle">
            <h3>Tienda react</h3>

            <div
              className="Cnt-btn-sliderbar"
              onClick={() => open ? setOpen(false) : setOpen(true)}
            >           
              <img src="src/modules/crudProductos/assets/TableCrud/sidebar.jpg" alt="" />
            </div>
          </div>
      
          {/* IMAGEN DEL USUARIO */}
          <div className="Cnt-img-usser">
            <div className="imgUsser">
              <img src="" alt="" />
            </div>
            <span>{"Administrador"}</span>
          </div>
        </nav>
      </header>
    </>
  )
}

export default HeaderCompnt;