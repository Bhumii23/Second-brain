import { Input } from "../componenets/input";
import { Button } from "../componenets/button";
import { BACKEND_URL } from "../config";
import { useRef } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export function SignIn(){

    const usernameref = useRef<HTMLInputElement>(null);  //this is that ref will store html element
    const passwordref = useRef<HTMLInputElement>(null);
    const navigate=useNavigate();




async function handleSignIn() {
    const username = usernameref.current?.value;
    const password = passwordref.current?.value;
    
    try {
        const response = await axios.post(BACKEND_URL + "/api/v1/signin", {
            username,
            password
        });

        const jwt = response.data.token;
        localStorage.setItem("token", jwt);
        // redirect user to dashboard
        navigate("/dashboard");
    } catch (error) {
        console.error("Sign in error:", error);
        alert("Sign in failed. Please check your credentials.");
    }
}



    return <div className="w-screen h-screen flex justify-center bg-gray-200 items-center">
        <div className="  mb-10 p-8 text-center text-3xl font-semibold">Welcome to Brain App</div>
        <div className="bg-white rounded-xl border min-w-48 p-4 ">
            <Input reference={usernameref} placeholder="UserName"/>
             <Input reference={passwordref} placeholder="Password"/>
             <div className="flex justify-center pt-4 ">
             <Button onClick={handleSignIn} loading={false}size="sm"variant="primary" text="SignIn" fullWidth={true}></Button>
             </div>
        </div>
    </div>
}