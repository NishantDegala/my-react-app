import { useEffect,useState } from "react";

function Counter(){
    const[count,setCount]=useState(0);
    const[calc,setCalc]=useState(0);
    useEffect(()=>{
        setCalc(()=>count*2);
    },[count]);

    return(
        <>
        <p>Count: {count}</p>
        <p>Calculation: {calc}</p>
        <button onClick={()=>setCount((c)=>c+1)}>Add</button>&nbsp;&nbsp;
        <button onClick={()=>setCount((c)=>c-1)}>Decre</button>&nbsp;&nbsp;
        <button onClick={()=>setCount((c)=>0)}>Reset</button>
        </>
    )
    


}

export default Counter;