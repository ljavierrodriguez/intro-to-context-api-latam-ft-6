import React from 'react'
import { useCounter } from '../hooks/useCounter'
import { useCart } from '../hooks/useCart'

const Home = () => {

    const { count } = useCounter() // { count, increment, decrement }
    const { addCart } = useCart()

    return (
        <>
        <div>
            Valor de Count: {count}
        </div>
        <div>
            Producto 1 
            <button onClick={() => addCart({ id: 1, quantity: 2, price: 100 })}>Add to Cart</button>
        </div>
        <div>
            Producto 2 
            <button onClick={() => addCart({ id: 2, quantity: 1, price: 100 })}>Add to Cart</button>
        </div>
        </>
    )
}

export default Home