export default class valida{
  //---Expreciónes regulares CRUD---
  pattern;

  //VALIDA SOLO LETRAS
  vrfIsLetter = (str) =>{
    this.pattern = /^[a-zA-Z. ]+$/;
    return this.pattern.test(str);
  }

  //VERIFICA NUMEROS
  vrfIsNumber = (str) =>{
    this.pattern = /^[0-9.]+$/;
    return this.pattern.test(str);
  }

  //VERIFICA FECHAS
  vrfFecha = (str)=>{
    this.pattern = /^(0[1-9]|[12][0-9]|3[01])\s*(\/|-)\s*(0[1-9]|1[0-2]|\w{3})\s*(\/|-)\s*(\d{2}|\d{4})$/;
    return this.pattern.test(str);
  }

  //VARIFICA CUALQUIER TIPO
  vrfAny = (str)=>{
    this.pattern = /^[A-Za-z0-9._@]*/;
    return this.pattern.test(str)
  }

  vrfEmail = (str) =>{
    this.pattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return this.pattern.test(str);
  }

}