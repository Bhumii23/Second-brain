
import { useRef, useState } from "react";
import{ CrossIcon}from"../icons/crossicon";
import{Button } from "./button"
import { Input } from "./input";
import axios from "axios";
import { BACKEND_URL } from "../config";


 enum ContentType{
    Youtube="Youtube",
    Linkedin="linkedin"
}


 interface CreateContentModalProps {
     open: boolean;
     onClose: () => void;
 }

 export function CreateContentModal({open,onClose}: CreateContentModalProps){
    const titleRef=useRef<HTMLInputElement>(null);
    const linkRef=useRef<HTMLInputElement>(null);
    const[type,setType]=useState(ContentType.Youtube);
   
   async function addContent(){
        const title=titleRef.current?.value;
        const link=linkRef.current?.value;

       await axios.post(BACKEND_URL + "/api/v1/content", {
            link,
            type,
            title
            },
              {
            headers:{
                "Authorization":localStorage.getItem("token")
            }
        })
        onClose();
    }


    return <div>
        {open && <div>
            
            
            
            <div className="w-screen h-screen left-0 top-0 bg-slate-500 fixed opacity-60  flex justify-center">
            
            </div>

            <div className="w-screen h-screen left-0 top-0 fixed  flex justify-center">
            <div className="flex flex-col justify-center ">
                <span className="bg-white opacity-100 p-4 rounded fixed justify-center">
                    <div className="flex justify-end cursor-pointer">
                        <div onClick={onClose}>
                        <CrossIcon/>
                        </div>
                    </div>
                    <div>
                        <Input reference={titleRef} placeholder={"Title"}/>
                        <Input reference={linkRef} placeholder={"Link"}/>
                    </div>
                    <div>
                        <h1>Type</h1>
                        <div className="flex gap-2 p-4 justify-center">
                            <Button size="sm" text="Youtube" variant={type===ContentType.Youtube?"primary":"secondary"}
                            onClick={()=>{
                                setType(ContentType.Youtube)
                            }}></Button>

                             <Button size="sm" text="Linkedin" variant={type===ContentType.Linkedin?"primary":"secondary"}
                            onClick={()=>{
                                setType(ContentType.Linkedin)
                            }}></Button>
                        </div>
                    </div>
                    <div className="flex justify-center ">
                        <Button onClick={addContent} size="md"variant="primary" text="submit"/>
                    </div>
                </span>

                </div>
            </div>
            
            </div>
            }

    </div>
}

