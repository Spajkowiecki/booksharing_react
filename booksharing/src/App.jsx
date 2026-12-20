import { BrowserRouter, Routes, Route } from "react-router-dom";

import AuthContext from "./context/AuthContext";

import ProcesContext from "./context/ProcesContext";
import AppContent from "./pages/AppContent/AppContent";

export default function App() {
  return (
    <>
      <ProcesContext>
        <AuthContext>
          <BrowserRouter>
            <AppContent />
          </BrowserRouter>
        </AuthContext>
      </ProcesContext>
    </>
  );
}
