import React, { useEffect, useState } from "react";
import '../../styles/form/formPrdct.css';
import { MiniForm } from "./MiniForm.jsx";
import valida from '../../../validaciónes/validaForm/validacion.js';
import {Dropdown,DropdownItem,DropdownMenu,DropdownToggle} from 'reactstrap'
import { UploadClrs } from './UploadClrs.jsx'
import { SubCategoria } from "./CaracCtgr.jsx";
import { MsgVldInpt } from '../../../validaciónes/validaForm/MsgVldInpt.jsx';
import { lstDescuento } from "../../utils(Auxiliares)/OptionsForm/optionsSelect.js"
import { PuffLoader } from 'react-spinners'
//MANEJADOR PARA AGREGAR A JSON DE COLORES E IMAGENES

export const FormProducts = ({
typeBtn,
color,      //HOOK DE COLORES AGREGADOS
handle,
refe
}) => {
  /* --- TRABAJAR CON ESTE REFERENCE (PRUEBAS) ---*/
  const [open,setOpen] = useState(false);       //ABRE Y CIERRA EL DropDown
  const [clr,setClr] = useState("");            //GUARDA EL ULTIMO COLOR SELECCIÓNADO
  const [loadig,setLoading] = useState(""); 

  const vld = new valida();                     //VALIDACIÓN DE ENTRADAS CON EXPRECIÓNES REGULARES 
  const msg = MsgVldInpt(handle.vld.error);            //MSG DE ERROR EN CADA UNA DE LAS ENTRADAS
  const opnDrop = () =>{ setOpen(!open); }

  //AÑADE EL COLOR SELECCIÓNADO AL HOOK
  const addClrs = (vle) => {
    setClr(vle)
    color.clrs.includes(vle)//clrs.includes(vle)
      ? alert('ELEMENTO REPETIDOS!')
      : color.addClrs(vle)//setClrs([ ...clrs, vle ])*/
  }

  // -- PANTALLA DE CARGA ---
  useEffect(() => {      
    if(typeBtn === 'ACTUALIZAR'){
      handle.prdct.prdct.idProducto === ''
        ?  setLoading("Cargando") : setLoading("Hecho")              
    }
    
  },[typeBtn,handle.prdct.prdct.idProducto])

  return( 
      <>
        <h2 className="tittle-form">
          INGRESAR NUEVO PRODUCTO!
        </h2> 

        <div className="Cnt-frm-prdct">
          
          {/* --- FORMULARIO PARA PRODUCTOS --- */}
          <form className="frmPrdct"
            ref={refe}        
          >
            
            {/* --- productos --- */}
            <div className="Cnt-main-inptPrdcts">

              <div id="tittle-main-prdct">                
                <h3>Producto</h3>
              </div>

              <div id="Cnt-prdct-inpts">

                {/* ID */}
                {
                   typeBtn === "ACTUALIZAR" && (
                    // <label htmlFor="">{JSON.stringify(handle.prdct.prdct)}</label>
                    // /*
                    <div className="form-floating id">
                      <input                
                        type="text"
                        name="idProducto"
                        className="form-control id"                
                        placeholder="id_Producto"
                        value={handle.prdct.prdct.idProducto}
                        disabled={true}                                
                      />

                      <label>Id</label>
                      
                      { msg.msgErr('idProducto') }
                    </div>//*/
                  )
                }
                                
                {/* NOMBRE */}
                <div className="form-floating name">
                  <input 
                    className="form-control nombre"
                    type="text"
                    name="nombre"
                    placeholder="nombre"
                    onChange={(e) =>
                      handle.handleInpt(e,'Producto',vld.vrfIsLetter)
                    }
                  />
                  <label>Nombre</label>

                  { msg.msgErr('nombre') }
                </div>
                
                {/* precio */}
                <div className="form-floating precio">
                  <input
                    className="form-control precio"  
                    type="text"
                    name="precio"
                    placeholder="precio"
                    onChange={(e) =>      
                      handle.handleInpt(e,'Producto',vld.vrfIsNumber)
                    }
                  />
                  <label>precio</label>

                  { msg.msgErr('precio') }
                </div>


                {/* STATUS */}                
                {
                  typeBtn === "ACTUALIZAR" && (                  
                                        
                    <div className="Cnt-status">                      
                      <label className="form-check-label" htmlFor="switchCheckDefault">Status</label>
                      <div className="form-check form-switch">                        
                        <input
                          className="form-check-input"
                          type="checkbox" 
                          role="switch" 
                          id="switchCheckDefault"
                          name="Status"
                          //checked={true}
                          onChange={(e) => {
                            console.log(e.target.changed);
                            //handle.handleInpt(e,'Producto',vld.vrfIsNumber)
                            
                          }}/>                    
                      </div>

                      { msg.msgErr('idProducto') }
                    </div>
                  )}

                {/* stock 
                <div className="form-floating stock">
                  <input
                    className="form-control stock"  
                    type="text"
                    name="stock"
                    placeholder="stock"
                    onChange={(e) =>      
                      handle.handleInpt(e,'Producto',vld.vrfIsNumber)
                    }
                  />
                  <label>stock</label>

                  { msg.msgErr('stock') }
                </div>*/}
              </div>
            </div>
            
            {/* --- Colores --- */}
            <div className="Cnt-clrs-prdct" >
              <div id="tittle-cnt-clrs">
                <h3>Colores</h3>
              </div>

              {/* SELECCIÓN DE COLORES E IMAGENES */}
              <div 
                className="Cnt-Select-clrs"            
              >            
                
                {/*---DropBox---*/}
                <Dropdown
                  className="Cnt-btn-DropDown"              
                  isOpen={open} toggle={opnDrop}
                >
                  
                  <DropdownToggle
                    className="btn-DropDown"
                    style={{                  
                      width: '100%'
                    }}
                  >
                    Seleccionar color...
                  </DropdownToggle>
            
                  <DropdownMenu                
                    style={                  
                      open !== true
                      ? {display : 'none'}
                      : {display : '',
                        backgroundColor: 'rgba(255, 255, 255, 0.95)',                    
                        inset: '0px auto auto 15%'
                      }                  
                    }
                  >
                    <DropdownItem onClick={() => addClrs('AZUL')}>AZUL</DropdownItem>
                    <DropdownItem onClick={() => addClrs('VERDE')}>VERDE</DropdownItem>
                    <DropdownItem onClick={() => addClrs('ROJO')}>ROJO</DropdownItem>
                    <DropdownItem onClick={() => addClrs('BLANCO')}>BLANCO</DropdownItem>
                  </DropdownMenu>
                </Dropdown>
              </div>
                
              {/*SECCIÓN PREVIEW Y AGREGADO DE IMAGENES*/}
              <UploadClrs
                clrList={color}         //CUSTOM HOOK COLORES AGREGADOS
                clr={clr}               //EL ULTIMO COLOR SELECIÓNADO
                setClr={setClr}
                hookPrdct={handle.prdct}
                handle={handle}
                typBtn={typeBtn}
              />
            </div>

            {/* --- Caracteristicas --- */}
            <div className="Cnt-Caract-prdct" >
              
              <div>
                <h3>Caracteristicas</h3>
              </div>

              {/*formulario Caracteristicas*/}
              <div className="frmCarac">

                {/* DESCUENTO DEL PRODUCTO */}
                <div className="Cnt-Descnt-prdct">
                  
                  <p>
                    {"Descuento del Producto"}
                  </p>

                  <select
                    name="Descuento"
                    id="descuento"
                    onChange={(e) => {
                      handle.prdct.addInptVl('Carac','descuento',e.target.value);
                      e.target.style = `border : 2px solid green`;
                    }}
                  >
                    <option value={""}>{"descuento en % ..."}</option>
                    {                   
                      Object.entries(lstDescuento).map(([index,value]) => (                                       
                        <option key={index} value={value}>{`${value}%`}</option>
                      ))               
                    }
                  </select>
                </div>

                {/* CATEGORIA DEL PRODUCTO */}
                <div className="Cnt-Cat-prdct">
                  <p>
                    {"Categoria del Producto"}
                  </p>

                  <select
                    name="Categoria"
                    id="categoria"
                    onChange={(e) => {
                      handle.prdct.addInptVl('Carac','categoria',e.target.value);
                      e.target.style = `border : 2px solid green`;
                    }}
                  >
                    <option value={""}>Favor de selecciónar...</option>
                    <option value="calzado">Calzado</option>
                    <option value="ropa">Ropa</option>
                    <option value="accesorios">Accesorios</option>
                  </select>
                </div>

                {/* --- COMPONENTE PARA LA SUBCATEGORIA ---*/}
                <SubCategoria
                  hookPrdct={handle.prdct}
                  typeBtn={typeBtn}
                >
                  {/* --- AÑADIR LAS TALLAS DEL PRODUCTO --- */}
                  <MiniForm
                    id={`Talla_${handle.DtaForm.carac.tallas?.id}`}
                    vrf={vld}
                    valid={msg}
                    handle={handle} 
                    refe={refe}
                    typCarac={'tallas'}
                  />
                </SubCategoria>


                <div id="frmInpts">

                  {/* MARCA */}
                  <div className="form-floating marca">
                    <input                
                      type="text"
                      name="marca"
                      className="form-control marca"                
                      placeholder="marca"
                      onChange={(e) => { 
                        handle.handleInpt(e,'Carac',vld.vrfIsLetter)
                    }}              
                    />

                    <label>Marca</label>
                    
                    { msg.msgErr('marca') }
                  </div>

                  {/* MATERIAL */}
                  <div className="form-floating material">
                    <input                
                      type="text"
                      name="material"
                      className="form-control material"                
                      placeholder="Material"
                      onChange={(e) => { 
                        handle.handleInpt(e,'Carac',vld.vrfIsLetter)
                    }}              
                    />

                    <label>Material</label>
                    
                    { msg.msgErr('material') }
                  </div>

                  {/* LEYENDA */}
                  <div className="form-floating leyenda">
                    <input                
                      type="text"
                      name="leyenda"
                      className="form-control leyenda"                
                      placeholder="Leyenda"
                      onChange={(e) => { 
                        handle.handleInpt(e,'Carac',vld.vrfIsLetter)
                    }}              
                    />

                    <label>Leyenda</label>
                    
                    { msg.msgErr('leyenda') }
                  </div>
                  
                </div>
                
              </div>

              {/* --- SEPARARLO COMO UN COMPONENTE --- */}
              <div style={{display : ''}}>
                <h3>Detalles</h3>
              </div>

              {/*TABAJAR AQUI EL MINI FORMULARIO DE DETALLES*/}
              <MiniForm
                id={`Dtll_${handle.DtaForm.carac.detalles.id}`}
                vrf={vld}
                handle={handle}
                refe={refe}
                typCarac={'detalles'}
              />

            </div>

            {/*--Boton de envio--*/}
            <div
              className="Cnt-btn-send-frm"         
            >
              <button
                className="btn btn-primary"
                type="button"
                onClick={()=> handle.handleSubmit()}
                // onClick={() => handle.pruHandle()}
              >
                {`${typeBtn}`}
              </button>
            </div>
            
          </form>
        </div>
        </>


    )
  // )
}

export default FormProducts;