import { useState } from "react";
import { mdlUsuInv } from '../../utils/modeUssers.js';

export const useUsserInv = () => {
  const [usser,setUsser] = useState(mdlUsuInv());

  /* --------- MANEJO DE ENTRADAS DE TEXTO ---------- */
  const addInptVl = (inptName,vlInpt) => {
    setUsser({
      ...usser,
      [inptName] : vlInpt 
    })
  }

  const addRegistro = (vlRgst) => {
    setUsser({
      ...usser,
      registro : vlRgst
    })
  }

  const clearUssr = () => { setUsser(mdlUsuInv()); }

  return{
    addInptVl,
    addRegistro,
    clearUssr,
    usser
  }

}