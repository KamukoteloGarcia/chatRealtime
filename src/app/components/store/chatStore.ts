import {create} from 'zustand';

type Usuario = {
  id: number;
  nome: string;
  avatar_url: string | null;
};

type Mensagem = {
  id: string;           // UUID
  remetente_id: number; // id do usuário que enviou
  destinatario_id: number; // id do usuário que recebeu
  conteudo: string;
  criado_em: string;    // timestamp
};



type ChatStore = {
  usuarios: Usuario[];              // lista de usuários
  usuarioAtual: Usuario | null;     // usuário logado
  mensagens: Mensagem[];            // mensagens do chat
  setUsuarios: (usuarios: Usuario[]) => void;
  setUsuarioAtual: (usuario: Usuario) => void;
  setMensagens: (mensagens: Mensagem[]) => void;
  addMensagem: (mensagem: Mensagem) => void;
};

export const useChatStore = create<ChatStore>((set) => ({
  usuarios: [],
  usuarioAtual: null,
  mensagens: [],
  setUsuarios: (usuarios) => set({ usuarios }),
  setUsuarioAtual: (usuario) => set({ usuarioAtual: usuario }),
  setMensagens: (mensagens) => set({ mensagens }),
  addMensagem: (mensagem) =>
    set((state) => ({ mensagens: [...state.mensagens, mensagem] })),
}));
