import { useRef, useState } from "react";

export const useClrs = () => {
  const [clrs,setClrs] = useState([]);

  const addClrs = (clr) => {
    setClrs(newClr => [...newClr,clr])
  }

  const dltClr = (clr) => {
    setClrs(newClrs => {
      return newClrs.filter((elClr) => elClr !== clr)
    });
  }

  const clearClr = () => {
    setClrs([]);
  }

  return {
    addClrs,
    dltClr,
    clearClr,
    clrs
  };
}