/* 
  MENSAJE DE ERROR PARA LOS INPUTS
*/

export function MsgVldInpt(hookErr){
  const msgErr = (inpt) => {
    if(Object.keys(hookErr).includes(inpt)) {
      return (
        <p
          style={{
            color: 'red',
            textAlign: 'center',
            fontStyle: 'italic',
            width: '100%',
            margin: '0px'
          }}
        >
          {hookErr[inpt]}
        </p>
      );
    }
    return null; // Asegúrate de retornar null si no hay error
  };
  
    return { msgErr };
  }
