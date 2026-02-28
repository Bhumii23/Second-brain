import type { ReactElement } from "react";

 interface ButtonProps{   //this will define types i.e in the button componenet
    variant:"primary"|"secondary"; //i.e dark button and light button
    size:"sm"|"md"|"lg";
    text:string;
    startIcon?:ReactElement;  //by adding ? we can make it optional i.e whether we used in button or not it wil not show error
    endIcon?:ReactElement;
    onClick:()=>void;
    fullWidth?:boolean;
    loading?:boolean;
    
}

const VariantStyle={    //this is an object
    "primary":"bg-purple-600 text-white",
    "secondary":"bg-purple-300 text-600"
}


const SizeStyle={
    "sm":"p-2",
    "md":" py-2 px-4",
    "lg":"p-6"
}


const DefaultStyle="rounded-md flex items-center"

export const Button=(props:ButtonProps)=>{ //type of props
    return <button onClick={props.onClick} className={`${VariantStyle[props.variant]} ${DefaultStyle}
     ${props.fullWidth?" w-full flex justify-center items-center":""}
     ${props.loading?"opacity-45":""} disabled={props.loading} ${SizeStyle[props.size]}`}>
        <div className="flex">
        {props.startIcon?<div className="pr-2">{props.startIcon}</div>:null} {props.text}
        </div>
        </button> 
}