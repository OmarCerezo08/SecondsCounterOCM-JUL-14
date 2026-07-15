import React from "react";
import ReactDOM from "react-dom/client";
// 🔴 CORREGIDO: Eliminamos '/components/' porque el archivo está en la misma carpeta raíz de src
import SecondsCounter from "./SecondsCounter.jsx"; 
import "./App.css";

const root = ReactDOM.createRoot(document.getElementById('root'));

window.onload = () => {
    root.render(
        <React.StrictMode>
            <SecondsCounter initialSeconds={0} countdown={false} alertAt={10} />
        </React.StrictMode>
    );
};


