// ESTA FUNCIÓN SIRVE PARA PRERARAR EL OBJETO DE 'COLORES'
// DE PRODUCTO PARA LA INSERCIÓN EN LA BASE DE DATOS Y CREAR 
// LAS CARPETAS CON LAS IMAGENES Y SUS COLORES, SIRVE 
// TANTO PARA AÑADIR y MODIFICAR 

export function urlClrPrdct(prdct,frmDta){
  for (const [key,value] of Object.entries(prdct.prdct.color)) {          //RECORRE EL OBJETO COLOR
    for (let i = 0; i < Object.keys(value.imagenes).length; i++) {        //ITERA LAS IMAGENES PARA OBTENER SU POSICIÓN
      const [ki,v] = Object.entries(value.imagenes)[i];                   //PARA CADA ITERACIÓN SE OBTIENE SU KEY Y VALUE
      
      //verificar el atributo 'file' del json
      Object.entries(v).forEach(([k,v]) => {
        if(typeAdd !== 'preview'){
          if(k === 'file'){
            prdct.addClrsFiles(key,i,url.data.imgUrl[cntImgs],'addUrl');
            cntImgs ++;
          }
          if(k === 'urlUpdt'){ prdct.addClrsFiles(key,i,v,'addUrl'); }
          
        }
        if (k === 'file') {
          addFile = true;
          //RECOLECTA LOS DATOS DEL OBJETO ORIGINAL   
          frmDta.append("colors",key),    //ALMACENA LOS COLORES
          frmDta.append("imgId",ki),      //ALMACENA EL ID DE LAS IMAGENES
          frmDta.append("files",v)        //ALMACENA LAS IMAGENES DE TIPO FILE
        }
      });
    }
  }
}