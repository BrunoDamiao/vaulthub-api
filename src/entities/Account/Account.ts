export interface AccountResponse {
  id: string;

  // ✅ Composição
  category: {
    id: string;
    title: string;
  };

  service: {
    id: string;
    title: string;
    image?: string;
    url?: string;
  };

  name: string;
  email?: string;
  password?: string;  // ← só no GET /:id (descriptografado)
  notes?: string;
  active: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface AccountListResponse {
  id: string;

  // ✅ Composição
  category: {
    id: string;
    title: string;
  };

  service: {
    id: string;
    title: string;
    image?: string;
    url?: string;
  };

  name: string;
  email?: string;
  notes?: string;
  active: boolean;
  created_at: Date;
  updated_at: Date;
  // ❌ SEM password na listagem
}