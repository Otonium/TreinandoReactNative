export interface Login {
    email: string,
    senha: string
}

export interface LoginResponse {
    //  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1laWRlbnRpZmllciI6IjhjN2I5NjYwLWU4OTctNDkzNS05YmI4LWRiY2UzZjJhZDU0MiIsImh0dHA6Ly9zY2hlbWFzLnhtbHNvYXAub3JnL3dzLzIwMDUvMDUvaWRlbnRpdHkvY2xhaW1zL25hbWUiOiJzYW1hbnRhIiwiaHR0cDovL3NjaGVtYXMueG1sc29hcC5vcmcvd3MvMjAwNS8wNS9pZGVudGl0eS9jbGFpbXMvZW1haWxhZGRyZXNzIjoic2FtYW50YUBlbWFpbC5jb20iLCJleHAiOjE3ODc2NjkwMDAsImlzcyI6IkNoYW1hSnVzc2FBcGkiLCJhdWQiOiJDaGFtYUp1c3NhRnJvbnQifQ.gHCLf8oXsBwtVRqO4B9_jfCKBmev-gHrqqrfaylt7xc"
    token: string
}

//informações que queremos ter do usuario, após login
export interface Usuario{
    nome: string,
    email: string
}

//mapear as nossas claims 
export interface UsuarioPayload{
    "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier": string,
    "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name": string,
    "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress": string,
    "exp": number,
    "iss": string,
    "aud": string
}

//contrato da nossa context
export interface AuthContextData{
    usuario: Usuario | null; // O usuário logado ou null se estiver deslogado
    token: string | null;    // O token JWT ou null
    loading: boolean;        // Se ainda está carregando o token do armazenamento
    login: (dados: Login) => Promise<void>; // Função para logar
    logout: () => Promise<void>;            // Função para deslogar
}



