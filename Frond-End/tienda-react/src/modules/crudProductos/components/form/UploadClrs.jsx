
/*----COMPONENTE QUE MUESTRA LA SUBIDA Y PREVIEW DE IMAGAES
  PARA CADA UNO DE LOS COLORES QUE VA HA TENER EL PRODUCTO---
*/
import React, { useEffect, useReducer, useRef, useState } from "react";
import { BtnDeleteClr } from "./Herramientas"
import '../../styles/form/CardsClrs/CardsClrs.css'
import '../../styles/form/CardsClrs/CardsClrsMedia.css'

const UploadClrs = ({
  clrList,       //COLOR DEL HOOK TIPO LISTA DEL FORMULARIO
  clr,          //MUESTRA EL ULTIMO COLOR AGREGADO
  setClr,        //ALMACENA EL ULTIMO COLOR AGREGADO   
  hookPrdct,
  handle,
  typBtn
}) => {

  //REFERENCIA A LOS INPUTS
  const refInpst = useRef();
  
  //BTN PARA ABRIR EL INPUT FILE 
  let slctFileBtn = (el) =>{
    let inptFile = refInpst.current.querySelector(`.inpt-files`);
    inptFile.click();

    setClr(el);
    //console.log("file : ",clr)
  }
  
  //VERIFICA SI EXISTEN COLORES AGREGADOS A LA LISTA
  if(clrList.clrs.length === 0){
    return (
      <div
        className="Cnt-Cards-void"       
      >{`VACIO`}</div>
    )
  } 

  return(
    <div      
      ref={refInpst}
      className="Cnt-Cards-clr"      
    >
      {
        //RECORRE LA LISTA DE COLORES
        clrList.clrs.map((el) =>
          /*---CONTENEDOR DEL COLOR---*/
          <div key={el} className="Card-Clr">
            
            <BtnDeleteClr
              handle={hookPrdct.dlteClrsFiles}
              clr={el}        //ID DEL COLOR A ELIMINAR
              id={''}
              listClrs={clrList}
            />
            
            <div id="Cnt-add-img">
              <div id="tittle-clr">
                <h2>{el}</h2>
              </div>

              <button
                type="button"
                className="btn btn-info"
                onClick={(e) => slctFileBtn(el)}  
                //onClick={() => aux()}
              >
                UPLOAD FILE!
              </button>
            
              <input
                type="file"
                id="inptFile"
                className="inpt-files"
                style={{
                  display : 'none'  
                }}
                onChange={(e) => handle.handleFile(e,clr,hookPrdct,"btn")}
              />
            </div>
                
            <PreviewImgsClrs
              el={el}
              hookClrs={clrList}
              hookPrdct={hookPrdct}
              clr={clr}         //MUESTRA EL ULTIMO COLOR AGREGADO
              handle={handle}
              typBtn={typBtn}
            />
          </div>
        )//*/
      }
    </div>
  )
}

const PreviewImgsClrs = ({
  el,          //COLOR DEL HOOK TIPO LISTA DEL FORMULARIO
  hookPrdct,    //HOOK DEL PRODUCTO
  hookClrs,
  clr,
  handle,
  typBtn
}) => {

  return(
    <div
      className="Cnt-box-addFiles"      
      onDragOver={(e) => e.preventDefault()} //  Necesario para permitir drop
      onDrop={(e) => handle.handleFile(e,clr,hookPrdct,"drop")} 
    >
      {                              
        //PINTA LAS TARJETAS CON LA IMAGEN SUBIDA
        hookPrdct.prdct.color[el]?.imagenes === undefined
        ? (
          <div className="box-upload-files">
            <div id="Cnt-img-upload-file">
              <img              
                src="src/modules/crudProductos/assets/UploadClrs/uploadImg.png" alt=""
              />
              
            </div>

            <p>Seleccióna o arrastra una imagen</p>            
          </div>
        )

        : ( Object.entries(hookPrdct.prdct.color[el].imagenes).map(([key,value]) => {
            
            return (
              <div
                className="Cnt-img-preview"
                key={key}
              >
                <BtnDeleteClr
                  handle={hookPrdct.dlteClrsFiles}
                  clr={el}
                  id={key}            //ID DE LA IMAGEN A ELIMINAR
                  listClrs={hookClrs}
                />
                
                <p id="id-img" >{key}</p>

                <div className="Cnt-inf-img" >
                  {/*IMAGEN PREVIEW DE LA IMAGEN HA SUBIR*/}
                  <div className="img-clr">
                    {/*VERIFICA SI ES UPDATE O ES UNA PREVIEW*/}
                    <img                      
                      //MUESTRA LA IMAGEN DEL JSON
                      src={`${value.urlUpdt !== undefined
                        ? value.urlUpdt
                        : value.urlPrvw}`}>    
                    </img>
                    
                  </div>
                  {/*NOMBRE DEL ARCHIVO HA SUBIR*/}
                  <div
                    style={{
                      padding : '0px',
                      margin : '0px',
                      border : 'none',
                      display : 'flex',
                      flexDirection: 'row',
                      alignItems: 'center'
                    }}
                  >
                    <p 
                    style={{
                      //margin : '10px',
                      borderLeft : '2px solid gray',
                      paddingLeft : '5px',
                      //marginBottom : '10px'
                    }} 
                  //-- MUESTRA EL NOMBRE DE LA IMAGEN --   
                  >{`${value.urlUpdt !== undefined
                    ? value.name
                    : Object.values(value)[0].name}`}</p> 
                  </div>                  
                </div>
              </div>
            )              
          })
        )        
      }
    </div>               
  )

}

export {
  UploadClrs
}


