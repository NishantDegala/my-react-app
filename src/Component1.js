import { useState,createContext,useContext } from "react";

const UserContext=createContext();

function Component1(){
    const[user,setUser]=useState("Mahesh");
    return(
        <UserContext.Provider value={user}>
        <h5>`Hello ${user}!`</h5>
        <Component2 />
        </UserContext.Provider>
        );
    
}

function Component2(){
    return(
        <>
            <h2>Nishant</h2>
            <Component3 />
        </>
    );
}

function Component3(){
    return(

        <>
        <h2>Is here to Say Thank You for visiting</h2>
        <Component4 />
        </>

    );
}

function Component4(){
    const a=useContext(UserContext);
    return(
        <>
        <h1>This is the end</h1>
        <h2>{`Hello ${a} again!`}</h2>
        </>
    );
}

export default Component1;