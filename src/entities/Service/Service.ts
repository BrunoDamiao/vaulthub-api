// src/entities/Service.ts

export interface Service {
  id: string;
  user_id: string;
  category_id: string;
  title: string;
  image?: string;
  url?: string;
  notes?: string;
  active: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface CreateServiceDTO {
  category_id: string;
  title: string;
  image?: string;
  url?: string;
  notes?: string;
}

export interface UpdateServiceDTO {
  title?: string;
  image?: string;
  url?: string;
  notes?: string;
}

export interface ServiceResponse {
  id: string;
  category_id: string;
  title: string;
  image?: string;
  url?: string;
  notes?: string;
  active: boolean;
  created_at: Date;
  updated_at: Date;
}