import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { BrowserRouter,Route,Router, Routes} from 'react-router-dom'
import Pru from './modules/crudProductos/pruebas/pru.jsx'
import FormProducts from './modules/crudProductos/components/form/FormProducts.jsx'
import IndexCrud from './modules/crudProductos/IndexCrud.jsx'
import Login from './modules/login/Login.jsx'
import { FormRegistro } from './modules/login/componentes/registro/FormRegistro.jsx'

createRoot(document.getElementById('root')).render(
  <>
  {/*<App />*/} 
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<IndexCrud/>}/>
        <Route path='/pru' element={<Pru/>}/>
        <Route path='/form' element={<FormProducts/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/registro' element={<FormRegistro/>}/>
      </Routes>
    </BrowserRouter>
  </>,
)
