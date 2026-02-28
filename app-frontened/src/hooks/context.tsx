// import { useEffect, useState } from "react";
// import { BACKEND_URL } from "../config";
// import axios from "axios";

// export function useContent(){
//     const[contents,setContents]=useState([]);

//     function refresh(){
//         axios.get(BACKEND_URL+"/api/v1/content",{
//             headers:{
//                 "Authorization":localStorage.getItem("token")
//             },
//         })
//         .then((response)=>{
//             setContents(response.data.content)
//             })
            
//             .catch((error) => {
//                 // Handle any error that occurs during the request (optional)
//                 console.error("Error fetching content:", error);
//         })
//     }
//     useEffect(()=>{
//         refresh();
//         const interval=setInterval(()=>{
//             refresh();
//         },10*1000)
//         return()=>{
//             clearInterval(interval);
//         }
//     },[])
//     return {contents,refresh};
    
// }


// ...existing code...
import { useEffect, useState } from "react";
import { BACKEND_URL } from "../config";
import axios from "axios";

export function useContent(){
    const[contents,setContents]=useState([]);

    function refresh(){
        const token = localStorage.getItem("token");
        if (!token) {
            // no token — user not signed in; clear contents and skip request
            setContents([]);
            return;
        }

        // send Bearer token (middleware now accepts either form)
        axios.get(BACKEND_URL+"/api/v1/content",{
            headers:{
                "Authorization": token.startsWith("Bearer ") ? token : `Bearer ${token}`
            },
        })
        .then((response)=>{
            setContents(response.data.content)
        })
        .catch((error) => {
            console.error("Error fetching content:", error);
        })
    }
    useEffect(()=>{
        refresh();
        const interval=setInterval(()=>{
            refresh();
        },10*1000)
        return()=>{
            clearInterval(interval);
        }
    },[])
    return {contents,refresh};
    
}
// ...existing code...