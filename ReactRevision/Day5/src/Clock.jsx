import { useState } from "react";

function Clock(){
    let [time,setTime]=useState(new Date().toLocaleTimeString())
    
    return(
        <>
        <h1>Current time is:{time}</h1>
        </>
    )
}

export default Clock;