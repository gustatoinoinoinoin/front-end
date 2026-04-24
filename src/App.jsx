import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import UserList from "./pages/UserList";
import UserCreate from "./pages/UserCreate";
import UserEdit from "./pages/UserEdit";

import ServiceList from "./pages/ServiceList";
import ServiceCreate from "./pages/ServiceCreate";
import ServiceEdit from "./pages/ServiceEdit";

import AgendamentoList from "./pages/AgendamentoList";
import AgendamentoCreate from "./pages/AgendamentoCreate";

import "./styles/global.css";

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar">
        <Link to="/">Pets</Link>
        <Link to="/create">Cadastrar Pet</Link>

        <Link to="/services">Serviços</Link>
        <Link to="/services/create">Criar Serviço</Link>

        <Link to="/agendamentos">Agendamentos</Link>
        <Link to="/agendamentos/create">Criar Agendamento</Link>
      </nav>

      <Routes>
        {/* PETS */}
        <Route path="/" element={<UserList />} />
        <Route path="/create" element={<UserCreate />} />
        <Route path="/edit/:id" element={<UserEdit />} />

        {/* SERVICES */}
        <Route path="/services" element={<ServiceList />} />
        <Route path="/services/create" element={<ServiceCreate />} />
        <Route path="/services/edit/:id" element={<ServiceEdit />} />

        {/* AGENDAMENTOS */}
        <Route path="/agendamentos" element={<AgendamentoList />} />
        <Route path="/agendamentos/create" element={<AgendamentoCreate />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;