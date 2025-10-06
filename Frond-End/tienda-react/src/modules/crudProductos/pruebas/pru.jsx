import React, { Children, useEffect, useRef, useState } from "react";
import RequestService from '../../services/RequestService.js';
import indexHandle from "../handlers/index/indexHandle";
import 'bootstrap/dist/css/bootstrap.min.css';
import '../styles/pruebas/pru3.css'
import '../styles/pruebas/pru3Media.css'
import '../styles/pruebas/pru5.css'
import { Carrucel } from "../components/carrucel/Carrucel";
import { useIndex } from "../hooks/Slider/useIndex";
import { Sidebar,Menu,SubMenu,MenuItem } from 'react-pro-sidebar';

const BtnCarru = ({
  children,
  right,
  handle
}) => {
  return(
    <div
      onClick={()=> handle()}
      className="btnCarru"
      style={{
        right: `${right}px`
      }}
    >{children}</div>
  )
}

const Pru3 = () => {
  let urlPrdctGet = `http://127.0.0.1:8080/prdct/UNO`;
  const [prdct,setPrdct] = useState ({});
  const [showClr,setShowClr] = useState("");
  const [index,nextImg,previousImg,selectImg] = useIndex(0);

  useEffect(() => {
    getImgs();  
  },[])
  
  //RECOLECTA IMAGENES DEL BACK-END
  const getImgs = async () => {
    const rqst = new RequestService();                            //PETICIÓNES AJAX
    let result = await rqst.Request("",urlPrdctGet,"getId");      //URL DE LA API
    
    setPrdct(result.data);    
  } 

  const selectImge = () => {
    return showClr !== ''
      ? showClr
      : Object.keys(prdct.color)[0]
  }
  
  return(
    <div className="Cnt-view">
      <div className="Cnt-imgsPrdct">
        <div id="Cnt-glry-imgs">
          {
            Object.keys(prdct).length !== 0 && (
              Object.entries(prdct.color[`${selectImge()}`].imagenes).map(([k,v])=> (
                <div
                  key={k}
                  onClick={() => selectImg(Object.keys(prdct.color['AZUL'].imagenes).indexOf(k))}                
                >
                  <img                                   
                    src={v}                                  
                  />
                </div>
              )
            ))
          }

        </div>
        <div id="Cnt-Slider-imgs">
          <Carrucel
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
        <div id="Cnt-Tittle-Prdct">
          <h1 id="tittle-name-prdct">
            {`${prdct.nombre}`}
          </h1>
          <h2 id="tittle-leyenda-prdct">
            {`${prdct.carac?.leyenda}`}
          </h2>          
        </div>

        {/*---PRECIO DEL PRODUCTO---*/}
          {/*NOTA : SI TIENE DESCUENTO, COLOCAR SU PRECIO
            ORIGINAL MAS EL PORCENTAJE DEL DESCUENTO Y 
            SU PRECIO FINAL*/}
        <div className="Cnt-price-prdct">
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
        
        {/*---TALLAS DISPLONIBLES DEL PRODUCTO---*/}
        <div className="Cnt-tallas-prdct">
          <h3 id="tittle-tallas">Tallas Disponibles</h3>
          <div id="tallas-prdct">
            {Object.keys(prdct).length !== 0 && (              
                Object.entries(prdct.carac.tallas).map(([k,v]) => (
                  <div
                    key={k}                    
                  >
                    <span>
                      {v}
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
  )
} 

const Pru4 = () => {

  const [isOpen,setIsOpen] = useState(false);
  
  return(
    <>

      <button
        onClick={() => {
          isOpen ? setIsOpen(false) : setIsOpen(true)
        }}
      >|||</button>
      {/* SLIDEBAR */}      
      <Sidebar
        className="Cnt-sliderBar"
        collapsed={isOpen}
      >
        <Menu>
          <SubMenu label="Charts">
            <MenuItem> Pie charts </MenuItem>
            <MenuItem> Line charts </MenuItem>
          </SubMenu>
          <MenuItem> Documentation </MenuItem>
          <MenuItem> Calendar </MenuItem>
        </Menu>
      </Sidebar>



      <div
        className="cnt-Main"
        style={{
          border : '2px solid black',
          margin : '10px',
          height : '25rem',
          padding : '10px'
        }}
      > 
        <div className="Cnt-elemnts">
          
          {/* BTN WITH SELECT */}
          <div          
            className="input-group mb-3">
          <input type="text" className="form-control" aria-label="Text input with dropdown button"/>
            <button className="btn btn-outline-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false"></button>
            <ul className="dropdown-menu">
              <li><a className="dropdown-item" href="#">Action</a></li>
              <li><a className="dropdown-item" href="#">Another action</a></li>
              <li><a className="dropdown-item" href="#">Something else here</a></li>            
            </ul>            
          </div>

          {/* BUSCADOR */}
          
        </div>
        
      </div>
    </>
  )
}

const Pru5 = () => {
  let num = 12;
  let arrSec = ['0','0','0','0'];
  
  let numString = num.toString();
  
  for (let i = 0; i < numString.length; i++) {
    console.log(arrSec.length - numString.length);
    
    arrSec[arrSec.length - numString.length + i] = parseInt(numString[i]);
    // 4 - 2 = 2 + i  = 2
    
  }

  let f = "";

  arrSec.forEach((el) => {
    console.log(el.toString());
    f = f + el;
  })

  console.log(f);
  
  
  
  
  
  
} 




export default Pru5;

