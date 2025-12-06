import { useState } from "react";

function Counter() {
    const [count, setCount] = useState(0);
    const [maxCount, setMaxCount] = useState(0);

    function changeCount(delta) {
        setCount(prev => {
            const next = prev + delta;
            if (next > maxCount) {
                setMaxCount(next);
            }
            return next;
        });
    }

    return (
        <div>
            <h1>Counter</h1>
            <h2>{count}</h2>
            <h3>Max Count: {maxCount}</h3>
            <hr/>
            <div className="buttons">
                <button type="button" onClick={() => changeCount(1)}>Increment</button>
                <button type="button" onClick={() => changeCount(-1)}>Decrement</button>
            </div>
            <div className="buttons">
                <button type="button" onClick={() => changeCount(5)}>Add 5</button>
                <button type="button" onClick={() => changeCount(-5)}>Minus 5</button>
            </div>
            <div className="buttons">
                <button type="button" onClick={() => setCount(0)}>Reset</button>
                <button type="button" onClick={() => setMaxCount(0)}>Reset Max</button>
            </div>
        </div>
    );

}

export default Counter;
