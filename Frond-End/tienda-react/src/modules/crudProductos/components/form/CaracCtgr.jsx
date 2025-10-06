import React from "react";
import { lstSubCatgr } from "../../utils(Auxiliares)/OptionsForm/optionsSelect"
import '../../styles/form/SubCatgr/SubCatgr.css'

const SubCategoria = ({
  hookPrdct,
  typeBtn,
  children
}) => {

  if(hookPrdct.prdct.carac.categoria === ''){ return }
  console.log(hookPrdct.prdct.carac.categoria);
  
  
  let res = lstSubCatgr[hookPrdct.prdct.carac.categoria]();

  return(
    /* -- SELECCIÓNAR SUBCATEGORIA Y AGRAGAR TALLAS DEL PRODUCTO -- */
    <div
      className='Cnt-SubCat-Prdct'         
    >

      {/* --- SELECCIÓNAR SUBCATEGORIA DEL PRODUCTO --- */}
      <div className='Cnt-Slct-SubCat'>
        <p>SubCategoria del Producto</p>

        <select
          name="Subcategoria"
          id="subcategoria"
          onChange={(e) => {
            hookPrdct.addInptVl('Carac','subcategoria',e.target.value);
            e.target.style = `border : 2px solid green;`;
          }}
          value={hookPrdct.prdct.carac.subcategoria}          
        >
          <option value={""}>{"Selecciónar..."}</option>
          { res.map((index,elmnt) => (
              <option key={elmnt} value={index}>{index}</option>
            ))
          }
        </select>
      </div>

      {/* --- SELECCIÓNAR EL TIPO DE SEXO --- */}
      <div className="Cnt-Slct-Sex">
        <p>Tipo de sexo del Producto</p>

        <select
          name="Sexo"
          id="sexo"
          onChange={(e) => {
            hookPrdct.addInptVl('Carac','sexo',e.target.value);
            e.target.style = `border : 2px solid green`;
          }}
          value={hookPrdct.prdct.carac.sexo}         
        >
          <option value={''}>{"Selecciónar..."}</option>
          <option value="Mujer">Mujer</option>
          <option value="Hombre">Hombre</option>
          <option value="Unisex">Unisex</option>
        </select>
      </div>

      {children}

    </div>
  )
}

export {
  SubCategoria
}