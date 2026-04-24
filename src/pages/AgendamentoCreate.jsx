import { useEffect, useState } from "react";
import api from "../services/api";

function AgendamentoCreate() {
    const [pets, setPets] = useState([]);
    const [services, setServices] = useState([]);

    const [pet, setPet] = useState("");
    const [service, setService] = useState("");
    const [data, setData] = useState("");

    const loadData = async () => {
        try {
            const petsRes = await api.get("/api/pets");
            const servicesRes = await api.get("/api/services");

            setPets(petsRes.data);
            setServices(servicesRes.data);
        } catch (error) {
            console.error("Erro ao carregar dados:", error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await api.post("/api/agendamentos", {
                pet,
                service,
                data
            });

            alert("Agendamento criado com sucesso!");

            setPet("");
            setService("");
            setData("");
        } catch (error) {
            console.error("Erro:", error.response?.data || error.message);
            alert(error.response?.data?.msg || "Erro ao criar agendamento");
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    return (
        <div className="create-container">
            <h2>Cadastrar Agendamento</h2>

            <form className="create-form" onSubmit={handleSubmit}>

                <div className="form-row">
                    <label>Pet</label>
                    <select
                        value={pet}
                        onChange={(e) => setPet(e.target.value)}
                        required
                    >
                        <option value="">Selecione o Pet</option>
                        {pets.map((p) => (
                            <option key={p.id} value={p.id}>
                                {p.nome}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="form-row">
                    <label>Serviço</label>
                    <select
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        required
                    >
                        <option value="">Selecione o Serviço</option>
                        {services.map((s) => (
                            <option key={s.id} value={s.id}>
                                {s.nome}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="form-row">
                    <label>Data</label>
                    <input
                        type="date"
                        value={data}
                        onChange={(e) => setData(e.target.value)}
                        required
                    />
                </div>

                <div className="form-row button-row">
                    <button type="submit">Criar Agendamento</button>
                </div>

            </form>
        </div>
    );
}

export default AgendamentoCreate;