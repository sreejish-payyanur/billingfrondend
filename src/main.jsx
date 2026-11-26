import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Homepage } from '../pages/Homepage'
import { Billing } from '../pages/billing'
import Invoice from '../pages/Invoice'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Homepage/>}/>
      <Route path='/billing' element={<Billing/>}/>
      <Route path='/invoice' element={<Invoice/>}/>
    </Routes>
    </BrowserRouter>
  </StrictMode>,
)
