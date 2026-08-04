import React, { useState, useContext } from "react";

const SidebarContext = React.createContext();

function SidebarProvider({children}){
   const [isOpen, setisOpen] = useState(false);
   function openSideBar(){
    setisOpen(true)
   }
   function closeSideBar(){
    setisOpen(false)
   }
 
 return  <SidebarContext.Provider value={{isOpen,openSideBar,closeSideBar}}>
             {children}
             </SidebarContext.Provider>
             
}
// custom hook
function useSidebarContext() {
 return useContext(SidebarContext);
}
export {useSidebarContext, SidebarProvider}
