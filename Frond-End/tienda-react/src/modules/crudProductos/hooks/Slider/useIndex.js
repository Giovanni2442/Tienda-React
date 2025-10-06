import { useState } from "react";

export const useIndex = (initialValue = 0) => {
  const [index,setIndex] = useState(initialValue);              //ALMACENA EL INDICE DE LA IMAGEN

  const nextImg = (imgLength) => setIndex((el) => {             //INCREMENTA EL INDICE DE LA IMAGEN
    const isFirstImg = index === imgLength;
    return isFirstImg ? 0 : el + 1  
  });

  const previousImg = (imgLength) => setIndex((el) => {         //DECREMENTA EL INDICE DE LA IMAGEN
    const isFirstImg = index === 0;
    return isFirstImg ? imgLength : el - 1;
  });

  const selectImg = (key) => setIndex(key);                     //ESTABLECE EL INDICE EN EL HOOK

  return [index,nextImg,previousImg,selectImg];
}