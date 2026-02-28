import { Input } from "../componenets/input";
import { Button } from "../componenets/button";
import { useRef } from "react";
import { BACKEND_URL } from "../config";
import axios from  "axios";
import { useNavigate } from "react-router-dom";


export function SignUp(){
    const usernameref = useRef<HTMLInputElement>(null);  //this is that ref will store html element
    const passwordref = useRef<HTMLInputElement>(null);
    const navigate=useNavigate();


    async function handleSignUp(){
        const username=usernameref.current?.value;
        const password=passwordref.current?.value;
        
        try {
        await axios.post(BACKEND_URL + "/api/v1/signup", {
  username,
  password
});
    navigate("/signin");
alert("You have signed up!!!");
        } catch (error) {
            console.error("Sign up error:", error);
            alert("Sign up failed. User may already exist.");
        }
        
}



    return <div className="w-screen h-screen flex flex-col justify-center bg-gray-200 items-center">
        <div className="  mb-10 p-8 text-center text-3xl font-semibold">Welcome to Brain App</div>
        <div className="bg-white rounded-xl border min-w-48 p-4 ">
            <Input reference={usernameref} placeholder="UserName"/>
             <Input reference={passwordref} placeholder="Password"/>
             <div className="flex justify-center pt-4 ">
             <Button onClick={handleSignUp} loading={false}size="sm"variant="primary" text="SignUp" fullWidth={true}></Button>
             </div>
        </div>
    </div>
}