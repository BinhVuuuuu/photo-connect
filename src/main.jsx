import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import App from "./App";
import "./index.css";
import "./styles.css";
import { AuthProvider } from "./context/AuthContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
      <AuthProvider>
       <BrowserRouter>
         <App />
           <Toaster
             position="top-right"
             toastOptions={{
               duration: 2500,
               style: {
                borderRadius: "12px",
                background: "#111827",
                 color: "#fff",
                 border: "1px solid #374151",
             },
            }}
          />
        </BrowserRouter>
      </AuthProvider>
  </React.StrictMode>
);