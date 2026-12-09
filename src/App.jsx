import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import Home from "./pages/Home";
import Acervo from "./pages/Acervo";
import DetalheObra from "./pages/DetalheObra";
import Categorias from "./pages/Categorias";
import Renovacao from "./pages/Renovacao";
import Login from "./pages/Login";
import CadastroLeitor from "./pages/CadastroLeitor";
import MinhaArea from "./pages/MinhaArea";
import Gestao from "./pages/Gestao";
import PublicLayout from "./layouts/PublicLayout";
import "./Global.css";
function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home/>} />
            <Route path="/acervo" element={<Acervo />} />
            <Route path="/acervo/:id" element={<DetalheObra />} />
            <Route path="/categorias" element={<Categorias />} />
            <Route path="/renovacao" element={<Renovacao />} />
            <Route path="/leitor/cadastro" element={<CadastroLeitor />} />
            <Route path="/minha-area" element={<MinhaArea />} />
            <Route path="/leitor/login" element={<MinhaArea />} />
          </Route>
          <Route path="/admin/login" element={<Login />} />
          <Route path="/gestao" element={<Gestao />} />
          <Route path="/login" element={<Navigate to="/admin/login" replace />} />
          <Route path="/admin/dashboard" element={<Navigate to="/gestao" replace />} />
        </Routes>
      </BrowserRouter>

    </>
  )
}

export default App
