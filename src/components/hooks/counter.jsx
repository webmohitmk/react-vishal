import { useState } from "react"


const Counter = () => {
    
    const [count, setCount] = useState(0)

    const decCounter = () => {
        setCount(count - 1)
    }

    function  incCounter(){
        setCount(count + 1)
    }

    return (
        <>
            <div>
                <h1>Counter Value is {count}</h1>

                <button onClick={decCounter}>Click To Decrement</button>

                <button onClick={incCounter}>Click To Increment</button>
            </div>
        </>
    )
}

export default Counter