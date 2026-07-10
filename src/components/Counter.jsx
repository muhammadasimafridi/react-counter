import { useState } from "react";
import "./Counter.css"

function Counter() {
    const [count, setCount] = useState(0);
    return <>
        <section>
            <h2>Count: {count}</h2>
            <div className="btns">
                <button className="inc" onClick={() => {setCount(count + 1)}}>Increment</button>
                <button className="dec" onClick={() => {setCount(count - 1)}}>Decrement</button>
                <button className="res" onClick={() => {setCount(0)}}>Reset</button>
            </div>
        </section>
    </>
}

export default Counter;