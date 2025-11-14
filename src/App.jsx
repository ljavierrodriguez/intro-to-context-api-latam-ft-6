import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Menu from './components/Menu'
import Home from './pages/Home'
import About from './pages/About'
import { CounterProvider } from './context/CounterContext'
import { CartProvider } from './context/CartContext'

const App = () => {
    return (
        <CartProvider>
            <CounterProvider>
                <BrowserRouter>
                    <Menu />
                    <Routes>
                        <Route path='/about' element={<About />} />
                        <Route path='/' element={<Home />} />
                        <Route path='*' element={<h1>Page not Found (404)</h1>} />
                    </Routes>
                </BrowserRouter>
            </CounterProvider>
        </CartProvider>
    )
}

export default App