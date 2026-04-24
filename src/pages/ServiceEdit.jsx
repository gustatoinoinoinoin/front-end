import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

function ServiceEdit() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [nome, setNome] = useState("");
    const [preco, setPreco] = useState("");
    const [duracao, setDuracao] = useState("");
    const [descricao, setDescricao] = useState("");

    useEffect(() => {
        const loadService = async () => {
            try {
                const response = await api.get("/api/services");
                const service = response.data.find(s => s._id === id);

                if (service) {
                    setNome(service.nome);
                    setPreco(service.preco);
                    setDuracao(service.duracao);
                    setDescricao(service.descricao);
                }
            } catch (error) {
                console.error(error);
            }
        };

        loadService();
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await api.put(`/api/services/${id}`, {
                nome,
                preco,
                duracao,
                descricao
            });

            alert("Serviço atualizado");
            navigate("/");
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="create-container">
            <h2>Editar Serviço</h2>

            <form className="create-form" onSubmit={handleSubmit}>

                <input value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Nome" />
                <input value={preco} onChange={(e) => setPreco(e.target.value)} placeholder="Preço" />
                <input value={duracao} onChange={(e) => setDuracao(e.target.value)} placeholder="Duração" />
                <input value={descricao} onChange={(e) => setDescricao(e.target.value)} placeholder="Descrição" />

                <button type="submit">Salvar</button>
            </form>
        </div>
    );
}

export default ServiceEdit;