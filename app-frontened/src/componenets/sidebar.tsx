import { SidebarItems } from "./sidebaritem";
import { LinkIcon } from "../icons/linkedin";
import { YouIcon } from "../icons/youicon";
import { Logo } from "../icons/Logo";

export function Sidebar(){
    return <div className="h-screen w-72 left-0 top-0 fixed bg-white border-r pl-6">
        <div className="flex text-2xl pt-8 items-center">
            <div className="pr-2 text-purple-600">
                <Logo/>
            </div>
            
            Brainly
        </div>
        <div className="pt-4 pl-4 ">
            <SidebarItems text="linkedin" icon={<LinkIcon/>}/>
            <SidebarItems text="Youtube" icon={<YouIcon/>}/>
        </div>
    </div>
}