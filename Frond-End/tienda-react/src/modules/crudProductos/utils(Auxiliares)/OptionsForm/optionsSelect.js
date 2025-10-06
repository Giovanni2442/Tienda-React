//PORCENTAJES DE DESCUENTOS
const lstDescuento = {
 'desc_10%' : 10,
  'desc_15%' : 15,
  'desc_20%' : 20,
  'desc_25%' : 25,
  'desc_30%' : 30,
  'desc_35%' : 35,
  'desc_40%' : 40,
  'desc_45%' : 45,
  'desc_50%' : 50,
  'desc_55%' : 55,
  'desc_60%' : 60,
  'desc_65%' : 65,
  'desc_70%' : 70,
  'desc_75%' : 75,
};

//DICCIÓNARIO DE SUBCATEGORIAS
const lstSubCatgr = {
  'calzado' : () => ["Botas","Tenis","Zapato"],
  'ropa' : () => ["Playera","Pantalón"],
  'accesorios' : () => ["Mochilas","Gorras","Boinas"]
};


export{
  lstDescuento,
  lstSubCatgr
}