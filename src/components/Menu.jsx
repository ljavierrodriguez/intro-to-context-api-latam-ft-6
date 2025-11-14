import React from 'react'
import { FaShoppingCart } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { useCart } from '../hooks/useCart'

const Menu = () => {

    const { cart } = useCart()

    return (
        <ul className="nav justify-content-center">
            <li className="nav-item">
                <Link className="nav-link" to="/">Home</Link>
            </li>
            <li className="nav-item">
                <Link className="nav-link" to="/about">About</Link>
            </li>
            <li className='nav-item'>
                <div className="nav-link">
                    <FaShoppingCart /> ({cart.length})
                </div>
            </li>
        </ul>
    )
}

export default Menu