import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import Toast from "../components/Toast";

const ProtectedRoute = ({ children }) => {
  const [toast, setToast] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const checkSession = () => {
      const session = JSON.parse(localStorage.getItem("ticketapp_session"));

      if (!session) {
        setToast({
          message: "Unauthorized access. Please log in.",
          type: "error",
        });
        navigate("/login");
        return;
      }

      if (Date.now() > session.expiry) {
        localStorage.removeItem("ticketapp_session");
        setToast({
          message: "Session expired. Please log in again.",
          type: "error",
        });
        navigate("/login");
      }
    };

    checkSession();
    const interval = setInterval(checkSession, 5000);
    return () => clearInterval(interval);
  }, [navigate]);

  return (
    <>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
      {children}
    </>
  );
};

export default ProtectedRoute;
