import { useState } from "react";


function Hooks(){
    const [color,setColor]=useState("Red");
    const [carname,setCarName]=useState("BMW");
    return(
        <>
            <h1>My Fav color is {color}</h1>
            <h1>My Fav Car is {carname}</h1>
            <button onClick={()=>setColor("Blue")}>Color Button</button>
            <button onClick={()=>setCarName("Ferrari")}>Car Button</button>
        </>
    );
}

export default Hooks;