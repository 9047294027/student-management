import { useEffect,useState } from "react"
import axios from "axios";

function Apiinteg(){


    const[user,setUsers]=useState([]);
    const[loader,setLoder]=useState(true);

    useEffect(()=>{
        axios.get("")
        .then(response =>{
            console.log(response);
            setUsers(response.data);
            setLoader(false);
        })
        .catch(error =>{
            console.log("error",error)
            setLoader(false);
        })
    })

    return(
        <>
        <h1>this is from the api component</h1>
        <div>
        </div>
    )
    
}