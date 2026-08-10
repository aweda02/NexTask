import React, { useState, useContext } from "react";

const FloatingButtonContext = React.createContext();

function FloatingButtonProvider({ children }) {
    const [openDeletmodal, setopenDeletemodal] = useState(false);
    const [showAlert, setShowAlert] = useState(false);
    const [menu, setMenu] = useState(false);
    // const [deleteId, setdeleteId] = useState(null);
    const [deleteTarget, setDeleteTarget] = useState({
        id: null,
        taskid: null
    });

    // function openSideBar(){
    //  setisOpen(true)
    // }
    // function closeSideBar(){
    //  setisOpen(false)
    // }

    return (
        <FloatingButtonContext.Provider
            value={{
                openDeletmodal,
                showAlert,
                menu,
                deleteTarget,
                setopenDeletemodal,
                setShowAlert,
                setMenu,
                setDeleteTarget
            }}
        >
            {children}
        </FloatingButtonContext.Provider>
    );
}
// custom hook
function useFloatingButtonContext() {
    return useContext(FloatingButtonContext);
}
export { useFloatingButtonContext, FloatingButtonProvider };
