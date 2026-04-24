import { useEffect, useState } from "react";
import api from "../services/api";

function ServiceList() {
    const [services, setServices] = useState([]);

    const fetchServices = async () => {
        try {
            const response = await api.get("/api/services");
            setServices(response.data);
        } catch (error) {
            console.error("Erro ao listar serviços:", error);
        }
    };

    useEffect(() => {
        fetchServices();
    }, []);

    const deleteService = async (id) => {
        try {
            await api.delete(`/api/services/${id}`);
            fetchServices();
            alert("Serviço deletado");
        } catch (error) {
            console.error("Erro ao deletar:", error);
        }
    };

    const toggleFavorito = async (id) => {
        try {
            await api.put(`/api/services/${id}/favorito`);
            fetchServices();
        } catch (error) {
            console.error("Erro ao favoritar:", error);
        }
    };

    return (
        <div className="container">
            <h1>Serviços do Pet Shop</h1>

            {services.length === 0 && <p>Nenhum serviço cadastrado.</p>}

            {services.map((service) => (
                <div className="card" key={service._id || service.id}>
                    <div>
                        <strong>{service.nome}</strong>
                        <p>R$ {service.preco}</p>
                        <p>{service.duracao}</p>
                        <p>{service.descricao}</p>
                    </div>

                    <div className="actions">
                        {}
                        <button onClick={() => toggleFavorito(service.id)}>
                            {service.favorito ? "⭐" : "☆"}
                        </button>

                        <button
                            className="delete-btn"
                            onClick={() => deleteService(service.id)}
                        >
                            Excluir
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default ServiceList;