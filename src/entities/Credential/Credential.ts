// src/entities/Credential.ts

export interface Credential {
  id: string;
  user_id: string;
  service_id: string;
  name: string;
  email?: string;
  password?: string;
  notes?: string;
  active: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface CreateCredentialDTO {
  service_id: string;
  name: string;
  email?: string;
  password?: string;
  notes?: string;
}

export interface UpdateCredentialDTO {
  name?: string;
  email?: string;
  password?: string;
  notes?: string;
}

export interface CredentialResponse {
  id: string;
  service_id: string;
  name: string;
  email?: string;
  notes?: string;
  active: boolean;
  created_at: Date;
  updated_at: Date;
  // ❌ SEM password (nunca retorna senha)
}