import React from "react";
  //AGREGA ELEMENTOS A LOS SUB-JSON
  const BtnAdd = ({
    setTypOp,
    opnMdl,
    clrFrm
  }) =>(
    <div style={{
      padding : '.4rem',
      display : 'flex',
      justifyContent : 'flex-end'
    }}>
      <button
        className="btn btn-success"
        style={{
          marginRight : '5%'
        }}
        onClick={() =>{
          opnMdl(),            //ABRIR EL MODAL DEL FORMULARIO
          setTypOp("AGREGAR")
        }}
      >
        AGREGAR
      </button>
    
    </div>
  );

  //HERRAMIENTAS PARA LOS SUB-JSON DEL FORMULARIO 
  const BtnToolsAdd = ({
    id,
    value,
    handleCarac,
    refe,
    typCarac
  }) =>(
    <div style={{
      display : 'flex',
      justifyContent : 'space-evenly',

    }}>
      <button
        className="btn btn-danger"
        type="button"
        onClick={() => handleCarac.DltElement(id,typCarac)}
        //onClick={() => handle(id,'Delete')}
      >
        ELIMINAR
      </button>
      <button
        className="btn btn-warning"
        type="button"
        //onClick={() => console.log(id) }
        onClick={() => handleCarac.UpdtElement(id,value)}
      >
        EDITAR
      </button>
    </div>
  ) 

  //HERRAMIENTAS CRUD
  const BtnTools = ({
    setTypOp,
    opnMdl,
    handleDlt,
    handleUpdt,
    handleView
  }) =>(
    <div style={{
      display : 'flex',
      justifyContent : 'space-evenly',
      
    }}>
      <button
        type="submit"
        className="btn btn-danger"
        onClick={() => {
          handleDlt();
        }}
        style={{
          padding : '5px'
        }}
      >
        <div
          style={{            
            width : '100%',
            height : '20px',
            display : 'flex',
            justifyItems : 'center',
            alignItems : 'center'
          }}
        >
          <img
          style={{
            width : '100%',
            height : '100%'
          }}
          src="src/modules/crudProductos/assets/TableCrud/bin.png" alt=""         
          />  
        </div>        
      </button>
      <button
        className="btn btn-warning"
        onClick={() =>{       
          handleUpdt();          
          setTypOp("ACTUALIZAR");
          opnMdl();                                        //ABRIR EL MODAL DEL FORMULARIO
        }}
      >
        <div
          style={{            
            width : '100%',
            height : '20px',
            display : 'flex',
            justifyItems : 'center',
            alignItems : 'center'
          }}
        >
          <img
          style={{
            width : '100%',
            height : '100%'
          }}
          src="src/modules/crudProductos/assets/TableCrud/pencil.png" alt=""         
          />  
        </div>    
      </button>
    
      <button
        className="btn btn-info"
        onClick={() => {
          handleView();
          setTypOp("VIEW");
          opnMdl();                          
        }}
      >
        <div
          style={{            
            width : '100%',
            height : '20px',
            display : 'flex',
            justifyItems : 'center',
            alignItems : 'center'
          }}
        >
          <img
          style={{
            width : '100%',
            height : '100%'
          }}
          src="src/modules/crudProductos/assets/TableCrud/eye.png" alt=""         
          />  
        </div>
      </button>
    </div>
  );

  //BTN PARA ELIMINAR EL FORMULARIO DE COLORES PARA EL PRODUCTO
  const BtnDeleteClr = ({
    handle,
    clr,
    id,
    listClrs
  }) =>(
    <div
      className="btn-dlt-clr"
      style={{
        position: 'absolute',
        right : '-1px',
        top : '-3px',
        padding : '0px'
        //margin : '2px'
      }}
    >
      <button
        style={{
          margin : '0px',
          width : '15px',
          height : '30px',
          display : 'flex',
          alignItems : 'center',
          justifyContent : 'center'
        }}
        type="button"
        className="btn btn-danger"
        onClick={(e) => handle(clr,id,listClrs)}
      >
        X
      </button>
    </div>
  );

  const DropFileArea = ({
    setFiles,     //HOOK DE ARCHIVOS
    uploadFile,  //METODO EN EL onDrop
    Listclr,      //COLOR DEL CICLO
    clr           //COLOR DEL HOOK
  }) => {
    
    return (
      <div
        className="box-addFiles"
        style={{
          border : '2px solid black',
          padding : '10px',
          display : 'flex',
          flexDirection : 'column',
          height: '13rem',
          width: '23rem',
          overflow : 'auto'
        }}
        onDragOver={(e) => e.preventDefault()} //  Necesario para permitir drop
        onDrop={(e) => handle.handleFile(e,clr,"drop")}
      >        

        {/*PREVIEW DE IMAGENES CARGADAS*/}
        <div
          className={`prvw-imgClrs_${clr}`}
          style={{
            border : '2px solid red',
            width : '95%',
          }}
        >
          { 
           Listclr === 'AZUL' &&  <p>{JSON.stringify(setFiles)}</p>
          }
        </div>
      </div>
    )
  }

export {
  BtnTools,
  BtnAdd,
  BtnToolsAdd,
  BtnDeleteClr,
  DropFileArea
};