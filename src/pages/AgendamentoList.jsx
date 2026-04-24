import { useEffect, useState } from "react";
import api from "../services/api";

function AgendamentoList() {
    const [agendamentos, setAgendamentos] = useState([]);

    const fetchAgendamentos = async () => {
        try {
            const response = await api.get("/api/agendamentos");
            setAgendamentos(response.data);
        } catch (error) {
            console.error("Erro ao listar agendamentos:", error);
        }
    };

    useEffect(() => {
        fetchAgendamentos();
    }, []);

    const deleteAgendamento = async (id) => {
        try {
            await api.delete(`/api/agendamentos/${id}`);
            fetchAgendamentos();
            alert("Agendamento deletado");
        } catch (error) {
            console.error("Erro ao deletar:", error);
        }
    };

    return (
        <div className="container">
            <h1>Agendamentos</h1>

            {agendamentos.length === 0 && (
                <p>Nenhum agendamento cadastrado.</p>
            )}

            {agendamentos.map((a) => (
                <div className="card" key={a._id}>
                    <div>
                        <strong>Pet:</strong>
                        <p>{a.pet?.nome || a.pet}</p>

                        <strong>Serviço:</strong>
                        <p>{a.service?.nome || a.service}</p>

                        <strong>Data:</strong>
                        <p>{a.data}</p>

                        <strong>Status:</strong>
                        <p>{a.status}</p>
                    </div>

                    <div className="actions">
                        <button
                            className="delete-btn"
                            onClick={() => deleteAgendamento(a._id)}
                        >
                            Excluir
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default AgendamentoList;