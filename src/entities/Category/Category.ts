// src/entities/Category.ts

export interface Category {
  id: string;
  user_id: string;
  title: string;
  notes?: string;
  active: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface CreateCategoryDTO {
  title: string;
  notes?: string;
}

export interface UpdateCategoryDTO {
  title?: string;
  notes?: string;
}

export interface CategoryResponse {
  id: string;
  title: string;
  notes?: string;
  active: boolean;
  created_at: Date;
  updated_at: Date;
}