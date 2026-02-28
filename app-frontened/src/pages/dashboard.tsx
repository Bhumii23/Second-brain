import{Button} from"../componenets/button";
import{ PlusIcon }from "../icons/plusicon";
import{ ShareIcon }from "../icons/shareicon";
import{Card} from"../componenets/card";
import {CreateContentModal} from"../componenets/createContentModal"
import { useEffect, useState } from "react";
import { Sidebar } from "../componenets/sidebar";
import { useContent } from "../hooks/context";
import axios from "axios";
import { BACKEND_URL } from "../config";


export function Dashboard() {
   const[modalOpen,setModalOpen]=useState(false);
   const {contents,refresh}=useContent();

   useEffect(()=>{
    refresh();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[modalOpen])
  return <div>
    <Sidebar/>         
  <div className="p-4 ml-72 min-h-screen bg-gray-100 border-2">
    <CreateContentModal open={modalOpen} onClose={()=>{
      setModalOpen(false);
    }}/>
    
    <div className="flex justify-end gap-4">
      <div className="text-2xl font-semibold mx-auto">Your Brain.....</div>
     <Button 
      onClick={ async()=>{
       const response=await axios.post(`${BACKEND_URL}/api/v1/brain/share`,{
        share:true
      },{
        headers:{
          "Authorization":localStorage.getItem("token")
        }
      });
      const shareUrl=`http://localhost:5173/share/${response.data.message}`;
      // navigator.clipboard.writeText(shareUrl)
      alert(shareUrl);
     }}
     startIcon={<ShareIcon size={"lg"}/>} size="md" variant="secondary" text="Share"></Button>
    <Button onClick={()=>{
      setModalOpen(true);
     }} startIcon={<PlusIcon size={"lg"}/>} size="md" variant="primary" text="Add Content"></Button> 
    </div>

    <div className="flex flex-wrap gap-4 mt-6">
      


       {contents.map(({type,link,title})=>
        <Card
          key={link || title}
          type={(type as string).toLowerCase() as "youtube" | "linkedin"}
          link={link}
          title={title}
        />
      )}
    {/* <Card type="youtube" link="https://www.youtube.com/embed/NzXohHxGkZ0?si=XP_nFJlpm4VMOOWJ" title="Placement Video"/> */}
    {/* <Card type="twiter"link="https://www.linkedin.com/embed/feed/update/urn:li:share:7354727176597880832?collapsed=1" title="Twiter Post"/> */}
    </div>
  </div>
  </div>
}




