export const calculaStock = (tallaStock) => {
  let stockTotal = 0;
  Object.entries(tallaStock).forEach(([Key,value]) => {
    stockTotal = stockTotal + parseInt(value.stock);
  });

  return stockTotal;
  
}