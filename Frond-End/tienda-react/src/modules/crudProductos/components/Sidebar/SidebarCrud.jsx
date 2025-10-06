import { Sidebar,Menu,SubMenu,MenuItem } from 'react-pro-sidebar';
import '../../styles/sidebar/sidebar.css';

export const SidebarCrud = ({
  isOpen
}) => {
  return(
    <Sidebar
      className="Cnt-Sidebar"
      style={{
        zIndex : 'none'
      }}      
      collapsed={isOpen}      
    >
      {/* MENU DE ELEMENTOS */}
      <Menu>    
        <MenuItem>
          <div className='cnt-Item-sidebar'>
            <img src="src/modules/crudProductos/assets/TableCrud/home.png" alt="" />
            <span>Inicio</span>
          </div>                   
        </MenuItem>

        <MenuItem>
          <div className='cnt-Item-sidebar'>
            <img src="src/modules/crudProductos/assets/TableCrud/box.png" alt="" />
            <span>Productos</span>
          </div>    
        </MenuItem>

        <MenuItem>
          <div className='cnt-Item-sidebar'>
            <img src="src/modules/crudProductos/assets/TableCrud/customer.png" alt="" />
            <span>Clientes</span>
          </div>    
        </MenuItem>

        <MenuItem>
          <div className='cnt-Item-sidebar'>
            <img src="src/modules/crudProductos/assets/TableCrud/history.png" alt="" />
            <span>Historial</span>
          </div>    
        </MenuItem>

      </Menu>
    </Sidebar>
  )
}

