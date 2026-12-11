import { useEffect } from "react";
import { useState } from "react";

function TwoWayBind(){
   
    const[name,SetName]=useState("");
    const handleChange=(e)=>{
        SetName(e.target.value);
    }
    useEffect(()=>
    {
        console.log("Update name is ",name);
    },[name])
    return(
        <>
        <h1>This is TwoWayBind </h1>
        <input type="text" name="val" id="vale" placeholder="Enter the Name" onChange={handleChange}/>
        <h1>{name}</h1>

        </>
    )
}
export default TwoWayBind;