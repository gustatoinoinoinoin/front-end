import { useState } from "react";
import api from "../services/api";

function ServiceCreate() {
    const [nome, setNome] = useState("");
    const [preco, setPreco] = useState("");
    const [duracao, setDuracao] = useState("");
    const [descricao, setDescricao] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await api.post("/api/services", {
                nome,
                preco,
                duracao,
                descricao
            });

            console.log("Resposta da API:", response.data);

            setNome("");
            setPreco("");
            setDuracao("");
            setDescricao("");

            alert("Serviço criado com sucesso!");
        } catch (error) {
            console.error("Erro ao criar serviço:", error.response?.data || error.message);
            alert(error.response?.data?.msg || "Erro ao criar serviço");
        }
    };

    return (
        <div className="create-container">
            <h2>Cadastrar Serviço</h2>

            <form className="create-form" onSubmit={handleSubmit}>

                <div className="form-row">
                    <label>Nome</label>
                    <input
                        type="text"
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                        required
                    />
                </div>

                <div className="form-row">
                    <label>Preço</label>
                    <input
                        type="number"
                        value={preco}
                        onChange={(e) => setPreco(e.target.value)}
                        required
                    />
                </div>

                <div className="form-row">
                    <label>Duração</label>
                    <input
                        type="text"
                        value={duracao}
                        onChange={(e) => setDuracao(e.target.value)}
                        required
                    />
                </div>

                <div className="form-row">
                    <label>Descrição</label>
                    <input
                        type="text"
                        value={descricao}
                        onChange={(e) => setDescricao(e.target.value)}
                    />
                </div>

                <div className="form-row button-row">
                    <button type="submit">Criar Serviço</button>
                </div>

            </form>
        </div>
    );
}

export default ServiceCreate;