
interface InputProps{
    placeholder:string;
    reference?:React.RefObject<HTMLInputElement | null>
}



export function Input({reference,placeholder}:InputProps){
    return <div>
        <input ref={reference} placeholder={placeholder} type="text" className="px-4 py-2 m-2 border rounded" ></input>
    </div>
}