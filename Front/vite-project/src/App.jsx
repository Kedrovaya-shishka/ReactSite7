import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Header from './Header/header'
import Page1 from './Pages/Page1'
import Page2 from './Pages/Page2'
import Page3 from './Pages/Page3'
import Page4 from './Pages/Page4'

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Page1 />} />
        <Route path="/menu" element={<Page2 />} />
        <Route path="/about" element={<Page3 />} />
        <Route path="/more" element={<Page4 />} />
      </Routes>
    </BrowserRouter>
  )
}
