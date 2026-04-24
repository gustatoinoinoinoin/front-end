import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/list.css";

function UserList() {
    const [pets, setPets] = useState([]);

    const fetchPets = async () => {
        try {
            const response = await api.get("/api/pets");
            setPets(response.data);
        } catch (error) {
            console.error("Erro ao buscar pets:", error.response?.data || error.message);
        }
    };

    useEffect(() => {
        fetchPets();
    }, []);

    const deletePet = async (id) => {
        try {
            await api.delete(`/api/pets/${id}`);
            fetchPets();
            alert("Pet deletado com sucesso");
        } catch (error) {
            console.error("Erro ao deletar:", error.response?.data || error.message);
        }
    };

    return (
        <div className="container">
            <h1>Lista de Pets</h1>

            {pets.length === 0 && <p>Nenhum pet cadastrado.</p>}

            {pets.map((pet) => (
                <div className="card" key={pet.id}>
                    <div>
                        <strong>{pet.nome}</strong>
                        <p>{pet.raca}</p>
                        <p>{pet.email}</p>
                    </div>

                    <div className="actions">
                        <button
                            className="delete-btn"
                            onClick={() => deletePet(pet.id)}
                        >
                            Excluir
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default UserList;