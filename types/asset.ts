export interface Asset {
  id: string;
  name: string;
  category: string;
  serial_number?: string;
  purchase_date?: string;
  purchase_price?: number;
  assigned_to?: string;
  status: 'available' | 'in_use' | 'maintenance' | 'retired';
  location?: string;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface CreateAssetInput {
  name: string;
  category: string;
  serial_number?: string;
  purchase_date?: string;
  purchase_price?: number;
  assigned_to?: string;
  status: 'available' | 'in_use' | 'maintenance' | 'retired';
  location?: string;
  notes?: string;
}

export interface UpdateAssetInput {
  name?: string;
  category?: string;
  serial_number?: string;
  purchase_date?: string;
  purchase_price?: number;
  assigned_to?: string;
  status?: 'available' | 'in_use' | 'maintenance' | 'retired';
  location?: string;
  notes?: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'user';
  created_at: string;
}

export interface Category {
  id: string;
  name: string;
  description?: string;
}
