
import React,{ useEffect,useState } from "react";
import { Carrucel } from "../carrucel/Carrucel";
import { useIndex } from "../../hooks/Slider/useIndex"
import RequestService from "../../../services/RequestService";
import { useSwipeable } from "react-swipeable"
/*--ESTILOS CSS--*/
import '../../styles/index/viewPrdct/viewPrdct.css';
import '../../styles/index/viewPrdct/viewPrdctMedia.css';

export const ViewPrdct = ({
  hookPrdct
}) => {
  const [showClr,setShowClr] = useState("");
  const [prdct,setPrdct] = useState ({});
  const [index,nextImg,previousImg,selectImg] = useIndex(0);

  useEffect(() => {
    hookPrdct.prdct.prdct.idProducto !== '' 
      ? setPrdct(hookPrdct.prdct.prdct)
      : console.log('Cargando...')      
  },[hookPrdct.prdct.prdct,showClr]);
  
  ///*
  const selectClr = () => {             //SELECCIÓNA EL COLOR PARA VER SUS IMAGENES
    return showClr !== ''           
      ? showClr                         //CAMBIA EL CATALOGO DE COLORES, SEGUN EL COLOR SELECCIÓNADO
      : Object.keys(prdct.color)[0]     //SI ESTA VACIÓ, ACCEDE AL PRIMER COLOR DE MANERA PREDETERMINADA
  }
    
    return(
      <div className="Cnt-view">
        <div className="Cnt-imgsPrdct">
          <div id="Cnt-glry-imgs">
            {                                   
              Object.keys(prdct).length !== 0 && (
                Object.entries(prdct.color[`${selectClr()}`].imagenes).map(([k,v])=> (
                  <div
                    key={k}
                    onClick={() => selectImg(Object.keys(prdct.color[`${selectClr()}`].imagenes).indexOf(k))}                
                  >
                    <img src={v} />
                  </div>
                )
              ))
            }
  
          </div>
          <div id="Cnt-Slider-imgs">
            <Carrucel
              imgs={prdct}
              nextImg={nextImg}
              previousImg={previousImg}
              index={index}
              colorImgs={showClr}
              typeScrool={'nowrap'}
            />
          </div>
        </div>
        
        <div className="Cnt-inf-prdct">
  
          {/*---TITULO Y LEYENDA LEVE DEL PRODUCTO---*/}
          <div className="Cnt-Tittle-Prdct">
            <h1 id="tittle-name-prdct">
              {`${prdct.nombre}`}
            </h1>
            <h2 id="tittle-leyenda-prdct">
              {`${prdct.carac?.leyenda}`}
            </h2>

            {/*---PRECIO DEL PRODUCTO---*/}
            {/*NOTA : SI TIENE DESCUENTO, COLOCAR SU PRECIO
              ORIGINAL MAS EL PORCENTAJE DEL DESCUENTO Y 
              SU PRECIO FINAL*/}
            <span id="Price-prdct">
              {`$${prdct.precio}`}
            </span>           
          </div>
  
          
  
          {/*--- CANTIDAD/STOCK DE PRODUCTOS ---*/}
          <div className="Cnt-stock-prdct">
            <h3 id="tittle-cntd">Cantidad</h3>
            <div id="stock-prdct">
              <span >{`${prdct.stock}`}</span>  
            </div>  
                           
          </div>
  
          {/*---COLORES DEL PRODUCTO---*/}            
          <div className="Cnt-clrs-prdct">
            <div id="tittle-clrs">
              <h3>Colores</h3>
            </div>
            
            <div id="cnt-list-clrs">
              {
                Object.keys(prdct).length !== 0 &&(
                  Object.keys(prdct.color).map((el) => (
                    <div
                      id="cnt-clr-img"
                      key={el}                
                      onClick={() => setShowClr(el)}
                    >
                      <img                    
                        src={Object.values(prdct.color[el].imagenes)[0]}
                        alt="" />
                    </div>
                  ))
                )              
              }
            </div>
          </div>
          
          {/*---TALLAS DISPONIBLES DEL PRODUCTO---*/}
          <div className="Cnt-tallas-prdct">
            <h3 id="tittle-tallas">Tallas Disponibles</h3>
            <div id="tallas-prdct">
              {Object.keys(prdct).length !== 0 && (              
                  Object.entries(prdct.carac.tallas).map(([k,v]) => (
                    <div
                      key={k}                    
                    >
                      <span>
                        {`${v.talla} CM`}
                      </span>
                      <span
                        style={{
                          color : '#515151',
                          fontStyle : "italic"
                        }}
                      >
                        {`Cantidad  : ${v.stock}`}
                      </span>                 
                    </div>              
                  ))
                )
                }
            </div>
              
          </div> 
  
          {/*---CARACTERISTICAS---*/}
            {/*NOTA: AQUI SE COLOCA : 
              * CARACTERISTICAS
              * MARCA
              * SEXO
              * DETALLES
              */}
  
          <div className="Cnt-carac">
            <div id="carac-prdct">
              <h3 id="tittle-carac">Caracteristicas</h3>
              
              <span id="tittle-subCat">
                {`SubCategoria : ${prdct.carac?.subcategoria}`}
              </span>
  
              <br />
  
              <span id="tittle-marca-prdct">
                {`MARCA : ${prdct.carac?.marca}`}
              </span>
  
              <br />
  
              <span id="tittle-sexo-prdct">
                {`SEXO : ${prdct.carac?.sexo}`}
              </span>
            </div>
              
  
              <div id="Cnt-dtlls">
                <h3 id="tittle-carac">Detalles</h3>
                {
                  Object.keys(prdct).length !== 0 &&(
                    Object.entries(prdct.carac.detalles).map(([k,v]) => (
                      <ul key={k}>
                        <li>
                          <span>{v}</span>
                        </li>
                      </ul>
                    ))
                  )
                }
              </div>
          </div>
        </div>
      </div>
    )//*/
}