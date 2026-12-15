
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'

import Header from './Header/header'
import Page1 from './Pages/Page1'

export default function App() {
    return (
        <BrowserRouter>
            <Header />

            <Routes>
                <Route path="/" element={<Page1 />} />
            </Routes>
        </BrowserRouter>
    )
}
