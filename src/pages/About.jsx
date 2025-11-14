import React from 'react'
import { useCounter } from '../hooks/useCounter'

const About = () => {

    const { increment, decrement } = useCounter()

    return (
        <div>
            <button onClick={increment}>Incrementar Valor</button>
            <button onClick={decrement}>Decrementar Valor</button>
        </div>
    )
}

export default About