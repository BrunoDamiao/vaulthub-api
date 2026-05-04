// export type Role = 'admin' | 'manager' | 'staff';

export const ROLES = ['admin', 'manager', 'staff'] as const;
export type Role = typeof ROLES[number];
