import React, { useEffect, useRef, useState } from "react";
import { BtnAdd } from '../crudProductos/components/form/Herramientas.jsx';
import FormProducts from './components/form/FormProducts.jsx';
import { MdlPru } from '../crudProductos/components/modal/Modal.jsx';
import '../crudProductos/styles/index/IndexCrud.css'
import HeaderCompnt from '../crudProductos/components/index/HeaderCompnt.jsx';
import FooterCompnt from '../crudProductos/components/index/FooterCompnt.jsx';
import { useModal } from '../crudProductos/hooks/useModal.js';
import { useClrs } from "../crudProductos/hooks/useClrs.js";
import productsHandle from '../crudProductos/handlers/form/productsHandle.jsx';
import RequestService from '../services/RequestService.js';
import indexHandle from "./handlers/index/indexHandle.js";
import { TableCrud } from "./components/index/TableCrud.jsx";
import { ViewPrdct } from "./components/index/ViewPrdct.jsx";

export const IndexReact = () =>{  
  const [productos,setProductos] = useState([]);        //HOOK PARA API PRODUCTOS
  //const [result,setResult] = useState([]);
  const [reload,setReload] = useState(false);           //AL HACER CAMBIO, ACTUALIZA LA PAGINA
  const [valueMdl,opnMdl,clsMdl] = useModal(false);     //MODAL PERSONALIZADO
  const [typeBtn,setTypeBtn] = useState("");            //TIPO DE BOTON PRECIÓNADO
  const [isOpen,setIsOpen] = useState(true);           //ABRE Y CIERRA EL SIDEBAR

  const rqst = new RequestService();
  //  --REFERENCE FORM --
  const refe = useRef();

  //---HOOK DE PRUEBAS---
  let clrs = useClrs();
  let handle = productsHandle(refe,typeBtn,clsMdl,clrs,setReload);    //MANEJADOR DE PRODUCTOS  
  let handleIndex = indexHandle(refe,handle.prdct,clrs);              //MANEJADOR INDEX CRUD
  
  //PETICIÓN GET PARA PINTAR DATOS EN EL CRUD, (DEPENDIENDO DE LA TABLA)
  useEffect(() => {   
    getPrdcts();      
  },[reload]);

  const getPrdcts = async () => {

    const urlGetPrdcts = `http://127.0.0.1:8080/prdct/`;
    let result = await rqst.Request("",urlGetPrdcts,"getAll");
    let jsonPrdct = result.data;
    
    const prdcts = jsonPrdct.map((el) => ({   //PREPARA UN JSON DEL PRODUCTO
      id : el.idProducto,
      nombre : el.nombre,
      stockTotal : el.stockTotal,
      precio : el.precio,
      fecha : el.registro.fecha,
      hora : el.registro.hora,
      status : el.status      
    }));
    
    setProductos(prdcts);
    
    if(reload){
      setReload(false);
    } 
  }
  
  return (
    <>
      <HeaderCompnt
        setOpen={setIsOpen}
        open={isOpen}
      />
        <section className="cnt-table">
          {/* TABLA DE PRODUCTOS */}
          <TableCrud
            prdct={productos}             
            //setData={setResult}           
            setReload={setReload}
            setTypeBtn={setTypeBtn}    //SET HOOK TIPO DE OPERACIÓN
            typOp={typeBtn}           //VALOR DEL TIPO DE OPERACIÓN
            handlePrdct={handle}
            handleIndex={handleIndex}
            //MODAL
            opnMdlAdd={opnMdl}
            //SIDEBAR
            isOpen={isOpen}
          >
            {/* - BOTON AGREGAR NUEVO PRODUCTO -*/}
            <BtnAdd
              setTypOp={setTypeBtn}      //ESTABLECER EL TIPO DE OPERACIÓN 
              opnMdl={opnMdl}
              clrFrm={handle.clrForm}
            />

            {/* - MODAL PERSONALIZABLE - */}
            <MdlPru 
              vlMdl={valueMdl}
              clsMdl={clsMdl}
              clearClr={clrs}
              clearTypBtn={setTypeBtn}
              clearMdl={handle.clrForm}
              typeBtn={typeBtn}
            > 
              {typeBtn !== 'VIEW'               //VERIFICA EL TIPO DE BTN QUE SE PRECIÓNO
                ? (                                  
                  <FormProducts                 //FROMULARIO
                    typeBtn={typeBtn}
                    color={clrs}
                    handle={handle}
                    refe={refe}
                  />
                )
                : <ViewPrdct                    //VISTA DEL PRODUCTO
                    hookPrdct={handle}
                  />
              }
                            
            </MdlPru>
          </TableCrud>
        </section>
      <FooterCompnt/>
    </>
  )
}

export default IndexReact;
