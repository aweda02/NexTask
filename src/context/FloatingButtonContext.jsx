import React, { useState, useContext } from "react";

const FloatingButtonContext = React.createContext();

function FloatingButtonProvider({children}){
   const [openDeletmodal, setopenDeletemodal] = useState(false);
    const [showAlert, setShowAlert] = useState(false);
    const [menu, setMenu] = useState(false);
    const [deleteId, setdeleteId] = useState(null);

   // function openSideBar(){
   //  setisOpen(true)
   // }
   // function closeSideBar(){
   //  setisOpen(false)
   // }
 
 return  <FloatingButtonContext.Provider 
    value={{openDeletmodal,
            showAlert,
            menu,
            deleteId,
            setopenDeletemodal,
           setShowAlert,
           setMenu,
            setdeleteId
 }}>
             {children}
             </FloatingButtonContext.Provider>
             
}
// custom hook
function useFloatingButtonContext() {
 return useContext(FloatingButtonContext);
}
export {useFloatingButtonContext, FloatingButtonProvider}
