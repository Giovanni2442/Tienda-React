import React from "react";
import { BtnToolsAdd } from '../form/Herramientas.jsx'
import { miniForm } from "../../handlers/form/miniForm/miniFormHandle.js";
import '../../styles/form/Miniform/Miniform.css'
import '../../styles/form/Miniform/MiniformMedia.css'
import { Row } from "reactstrap";


const MiniForm = ({
  id,
  vrf,            //VERIFICACIÓN
  valid,
  handle,         //MANEJADOR PRDCT HOOK PERSONALIZADO
  refe,           //REFERENCIA A LA ENTRADA DE TEXTO
  typCarac
}) => {
  //MANEJADOR DE EVENTOS PARA 'CARACTERISTICAS'
  let handleCarac = miniForm(handle,refe,typCarac); 
  
  return(
    <div
      
      className="Cnt-mini-form" >
    
      {/*formulario*/}
      <div        
        className={`frm_${typCarac}`}
        id="Cnt-frm"        
      >

        {/*--PRUEBAS DE AUTO-ID*/} 
        <h2>
          {typCarac === 'tallas' ? 'Tallas' : 'Detalles'}
        </h2>
        { 
          //INPUT PARA LAS TALLAS
          typCarac !== 'detalles'
            ? (

              <>
                {/* // -- INPUT TALLA EN CM -- // */}
                <div                 
                 className="form-floating talla">                  
                  <input                
                    type="text"
                    name="talla"
                    id="inptMiniFrm"
                    className="form-control talla"                
                    placeholder="tallas"
                    onChange={(e) => { 
                      handle.handleInpt(e,typCarac,vrf.vrfIsNumber)
                  }}              
                  />
                  <label htmlFor="floatingInput">Talla</label>
                  { valid.msgErr('talla') }
                </div>

                {/* // -- INPUT STOCK TALLA -- // */}
                <div className="form-floating TallaStock">
                  <input                
                    type="text"
                    id="inptMiniFrm"
                    name="TallaStock"
                    className="form-control tallaStock"                
                    placeholder="tallaStock"
                    onChange={(e) => { 
                      handle.handleInpt(e,typCarac,vrf.vrfIsNumber)
                  }}              
                  />
                  <label htmlFor="floatingInput">Stock</label>
                  { valid.msgErr('TallaStock') }
                </div>
              </>
            
            )
            //TEXTAREA PARA LOS DETALLES
            : (
              <textarea 
                name={`${typCarac}`}
                style={{
                  resize : 'none'
                }}
                onChange={(e) =>                  
                  handle.handleInpt(e,typCarac,vrf.vrfIsLetter)
                }
              >                
              </textarea>
            )
        }
      
        <div>

          <button
            type="button"
            className="btn btn-info"            
            onClick={() => handleCarac.AddElmnts(refe,typCarac)}
          >
            Agregar
          </button>
        
        </div>
      </div>

      {/*tabla de tallas agregados*/}
      <div className="Cnt-table-tallas"
        
      >
          <table className="table-tallas">
            <thead>
              <tr>
                <th>{`Id_${typCarac}`}</th>
                <th>{typCarac === 'tallas' ? 'Nombre' : 'Talla' }</th>
                {
                  typCarac === 'tallas' && (
                    <th>Cantidad</th>
                  )
                }
                <th>Herramientas</th>
                
              </tr>
            </thead>
          <tbody>
              {
                
                Object.keys(handle.prdct.prdct.carac[typCarac]).length === 0 
                  ? (
                    <tr
                      style={{
                        width : '100%',
                        position : 'relative'
                      }}
                    >
                      <td
                        style={{
                          position : 'absolute',
                          left : '190px',
                          fontSize : 'larger',
                          fontStyle : 'italic',
                          color : '#5f5f5f'
                        }}
                      >Sin elementos</td>
                    </tr>
                  )
                  : (
                    Object.entries(handle.prdct.prdct.carac[typCarac]).map(([key,value]) => (
                      <tr key={key}>
                        <td>{key}</td>
                        {
                          typCarac !== 'tallas'
                            ? <td>{JSON.stringify(value)}</td>    
                            : (
                              <>
                                <td>{value.talla}</td>
                                <td>{value.stock}</td>
                              </>                                                    
                            )
                        }                                      
                        <td>
                          <BtnToolsAdd
                            id={key}
                            value={value}
                            handleCarac={handleCarac}
                            refe={refe}
                            typCarac={typCarac}
                          />
                        </td>
                      </tr>
                    ))
                  )             
              }
          </tbody>
        </table> 
      </div>
    </div>
  )
}

export {
  MiniForm
}