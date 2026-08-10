import { Outlet } from "react-router-dom";
import { Alert, DeleteModal } from "../components/FloatingButton";
import { useFloatingButtonContext } from "../context/FloatingButtonContext.jsx";

function Applayout({ children }) {
    const { showAlert, setShowAlert, openDeletmodal } =
        useFloatingButtonContext();

    return (
        <>
            {/* Your normal application layout */}
            <main>{children}</main>

            {/* Global delete modal */}
            {openDeletmodal && <DeleteModal />}
            {/* Global success alert */}
            {showAlert && (
                <Alert
                    message="Task deleted successfully!"
                    onClose={() => setShowAlert(false)}
                />
            )}
        </>
    );
}

export default Applayout;
