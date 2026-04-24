import { useState } from "react";
import api from "../services/api";
import "../styles/form.css";

function UserCreate() {
    const [name, setName] = useState("");
    const [raca, setRaca] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await api.post("/api/pets", {
                nome: name,
                raca: raca,
                email: email,
                senha: password,
            });

            console.log("Resposta da API:", response.data);

            setName("");
            setRaca("");
            setEmail("");
            setPassword("");

            alert("Pet criado com sucesso");
        } catch (error) {
            console.error("Erro completo:", error.response?.data || error.message);

            alert(
                error.response?.data?.msg ||
                "Erro ao criar pet. Verifique o backend."
            );
        }
    };

    return (
        <div className="create-container">
            <h2>Cadastrar Pet</h2>

            <form className="create-form" onSubmit={handleSubmit}>
                
                <div className="form-row">
                    <label>Nome do Pet</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>

                <div className="form-row">
                    <label>Raça</label>
                    <input
                        type="text"
                        value={raca}
                        onChange={(e) => setRaca(e.target.value)}
                        required
                    />
                </div>

                <div className="form-row">
                    <label>Email</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div className="form-row">
                    <label>Senha</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                <div className="form-row button-row">
                    <button type="submit">Criar Pet</button>
                </div>

            </form>
        </div>
    );
}

export default UserCreate;