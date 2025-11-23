import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const api = axios.create({
    baseURL: 'http://192.168.8.36:8000/api/', 
});

api.interceptors.request.use(async (config) => {
    const token = await AsyncStorage.getItem("@ocloset:token");
    if (token) {
        config.headers.Authorization = `Token ${token}`;
    }
    return config;
});

export const RoupaService = {
    getListaRoupas: async (): Promise<any> => {
        const response = await api.get('/roupas/');
        return response.data;
    },
    
    getRoupaDetail: async (id: number | string): Promise<any> => {
        const response = await api.get(`/roupas/${id}/`);
        return response.data;
    },
    
    createRoupa: async (roupaData: any): Promise<any> => {
        const response = await api.post('/roupas/', roupaData);
        return response.data;
    },

    updateRoupa: async (id: number | string, roupaData: any): Promise<any> => {
        const response = await api.put(`/roupas/${id}/`, roupaData);
        return response.data;
    },

    deleteRoupa: async (id: number | string): Promise<any> => {
        const response = await api.delete(`/roupas/${id}/`);
        return response.data;
    },

    getFavoritos: async (): Promise<any> => {
        const response = await api.get('/favoritos/');
        return response.data;
    },

    toggleFavorito: async (roupaId: number): Promise<any> => {
        const response = await api.post('/favoritos/toggle/', { roupa_id: roupaId });
        return response.data;
    },
    
    getReservasDaRoupa: async (roupaId: number | string): Promise<any> => {
        const response = await api.get('/reservas/');
        const todasReservas = response.data;
        
        return todasReservas.filter((r: any) => {
            const idDaReserva = typeof r.roupa === 'object' ? r.roupa.id : r.roupa;
            
            return idDaReserva === Number(roupaId) && 
                   (r.status === 'confirmada' || r.status === 'pendente' || r.status === 'ativo');
        });
    },
    
    getMeusAnuncios: async (): Promise<any> => {
        const response = await api.get('/roupas/meus_anuncios/');
        return response.data;
    },
};

export const UsuarioService = {
    getListaUsuarios: async (): Promise<any> => {
        const response = await api.get('/usuarios/');
        return response.data;
    },

    getUsuarioDetail: async (id: number | string): Promise<any> => {
        const response = await api.get(`/usuarios/${id}/`);
        return response.data;
    },

    getPerfil: async (): Promise<any> => {
        const response = await api.get('/perfil/');
        return response.data;
    },
    cadastrar: async (dados: any): Promise<any> => {
        const response = await api.post('/cadastro/', dados);
        return response.data;
    }
};

export const ReservaService = {
    createReserva: async (reservaData: { roupa: number, data_inicio: string, data_fim: string }): Promise<any> => {
        const response = await api.post('/reservas/', reservaData);
        return response.data;
    },

    getMinhasReservas: async (): Promise<any> => {
        const response = await api.get('/reservas/');
        return response.data;
    }, 
    cancelarReserva: async (id: number): Promise<any> => {
        const response = await api.post(`/reservas/${id}/cancelar/`);
        return response.data;
    }
};

export const AluguelService = {
    confirmarAluguel: async (dados: { reserva: number, metodo: string }): Promise<any> => {
        const response = await api.post('/alugueis/', dados);
        return response.data;
    },

    getMeusAlugueis: async (): Promise<any> => {
        const response = await api.get('/alugueis/');
        return response.data;
    },
    
    getAlugueisRecebidos: async (): Promise<any> => {
        const response = await api.get('/alugueis/recebidos/');
        return response.data;
    },

    marcarEnviado: async (id: number): Promise<any> => {
        return api.post(`/alugueis/${id}/marcar_enviado/`);
    },
    confirmarRecebimento: async (id: number): Promise<any> => {
        return api.post(`/alugueis/${id}/confirmar_recebimento/`);
    },
    devolver: async (id: number): Promise<any> => {
        return api.post(`/alugueis/${id}/devolver/`);
    },
    finalizar: async (id: number): Promise<any> => {
        return api.post(`/alugueis/${id}/finalizar/`);
    }
};

export const AvaliacaoService = {
    createAvaliacao: async (dados: { roupa: number, nota: number, comentario: string }): Promise<any> => {
        const response = await api.post('/avaliacoes/', dados);
        return response.data;
    },
    getAvaliacoesDaRoupa: async (roupaId: number | string): Promise<any> => {
        const response = await api.get('/avaliacoes/');
        const todas = response.data;
        return todas.filter((av: any) => av.roupa === Number(roupaId));
    }   
};

export const ChatService = {
    enviar: async (destinatarioId: number, texto: string): Promise<any> => {
        return api.post('/mensagens/', { destinatario: destinatarioId, texto });
    },

    getConversa: async (outroUsuarioId: number): Promise<any> => {
        const response = await api.get(`/mensagens/conversa/?com_id=${outroUsuarioId}`);
        return response.data;
    },

    getContatos: async (): Promise<any> => {
        const response = await api.get('/mensagens/lista_contatos/');
        return response.data;
    }
};