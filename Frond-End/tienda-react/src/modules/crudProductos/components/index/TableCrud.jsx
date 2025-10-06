import { BtnTools } from "../form/Herramientas";
import '../../styles/index/tableCrud/tableCrud.css';
import { SidebarCrud } from "../Sidebar/SidebarCrud";
import { useEffect, useState } from "react";

export const TableCrud = ({
  prdct,
  //setData,
  setReload,
  setTypeBtn,
  typOp, 
  handlePrdct,       //MANEJADOR DE EVENTOS 'PRODUCTO'
  handleIndex,
  //MODAL ADD
  opnMdlAdd,
  children,
  //SIDEBAR
  isOpen
}) =>{
  //console.log(prdct.length !== 0 && prdct);
  const [result,setResult] = useState(prdct);
  useEffect(() => {
    setResult(prdct);
  },[prdct])
  
  return(
    <>      
      <article className="Cnt-body">

        {/* ASIDE MENU */}
        <SidebarCrud
          isOpen={isOpen}
        />
        
        {/* TABLA DE PRODUCTOS */}
        <section className="Cnt-table-prdct">  
        
          <nav className="nav-crud">
            {/* MUESTRA EL TIPO DE CRUD */}
            <div className="tipo-crud">
              <h2>Administrar Productos</h2>
            </div>        
          </nav>

          {children}

          {/* BUSCADOR DE PRODUCTOS */}
          <div className="Cnt-search-prdct">

            {/* CANTIDAD DE PRODUCTOS HA MOSTRAR */}             
            <select className="form-select">
              <option value={"10"}>10</option>
              <option value={"15"}>15</option>
              <option value={"20"}>20</option>
              <option value={"30"}>30</option>
            </select>
                    
            {/* BUSCADOR */}
            <div className="form-floating searchPrdct">
              <input                
                type="text"
                name="searchPrdct"
                className="form-control searchPrdct"                
                placeholder="searchPrdct"
                onChange={(e) => { 
                  handleIndex.handleBuscador(setResult,prdct,e.target.value);
                }}              
              />

              <label htmlFor="floatingInput">Buscar...</label>
              
              {/* { msg.msgErr('idProducto') } */}
            </div>
          </div>
          
          {/*---TABLA DE PRODUCTOS---*/}
          
          <table className="table">
            {/*HACER EL HEAD DE LA TABLA DE MANERA DINAMICA, CON PRODUCTOS, USUARIOS Y CARRITO etc...*/}
            <thead>
              <tr>
                <th>ID</th>
                <th>NOMBRE</th>                
                <th>STOCK_TOTAL</th>  
                <th>PRECIO</th>            
                <th>FECHA</th>                
                <th>HORA</th>
                <th>STATUS</th>                
                <th
                  style={{
                    textAlign : "center"
                  }}
                >HERRAMIENTAS</th>
              </tr>
            </thead>
            <tbody>
              {  

                result.map((el) =>(       //PINTA LOS PRODUCTOS TRAIDOS DEL BACK-END
                  <tr key={el.id}>
                    <td>{el.id}</td>
                    <td>{el.nombre}</td>
                    <td>{el.stockTotal}</td>
                    <td>{el.precio}</td>                  
                    <td>{el.fecha}</td>
                    <td>{el.hora}</td>                                         
                    <td>{el.status}</td>                
                    <td>
                      <BtnTools
                        setTypOp={setTypeBtn}          //ESTABLECER EL TIPO DE OPERACIÓN   
                        opnMdl={opnMdlAdd}            //ABRIR EL MODAL
                        handleDlt={() =>  handleIndex.handleDlt(el.id,setReload)}
                        handleUpdt={() => handleIndex.handleActualizar(el.id,handlePrdct.setPrdctId)}
                        handleView={() => handleIndex.handleView(el.id,handlePrdct.setPrdctId)}
                      />
                    </td>
                  </tr>
                ))
              }
            </tbody>
          </table>
        </section>

      </article>            
    </>
  )
}