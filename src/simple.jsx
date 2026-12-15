import { useState } from "react";
import "./simple.css";
function Counter() {
    const [count, setCount] = useState(0)
    function increase() {
        setCount((prev) => prev + 1)
    }
    function decrement(){
        setCount((prev)=> prev -1)
    }
    function reset (){
        setCount(0);
    }
    return (
        <div className="container">
            <div className="counter-card">
                <h1>My Counter</h1>
                <p className="subtitle">Counter</p>
                <div className="counter-box">
                    <span key={count} className="count-number">{count}</span>

                </div>
                <div className="buttons">
                    <button className="decrease" onClick={decrement}>-decrease

                    </button>
                    <button className="increase" onClick={increase}>+increase

                    </button>
                   
                </div>
                <button className="reset" onClick={reset}>Reset</button>
                <p className="footer">creat  with react</p>

            </div>
        
        </div>
    )
}
export default Counter