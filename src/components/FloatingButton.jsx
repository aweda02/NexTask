import { useEffect } from "react";
import "../App.css";

export default function Alert({ message, onClose }) {
    useEffect(() => {
        const timer = setTimeout(onClose, 5000);
        return () => clearTimeout(timer);
    }, [onClose]);

    return <div className="alert">
        <div className="alert-content">
            <span className="icon">✓</span>
            <p>{message}</p>
        </div>

        <div className="progress"></div>
    </div>;
}
