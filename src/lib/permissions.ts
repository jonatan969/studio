import type { UserRole } from './types';

type WithRole = { role?: UserRole | null } | null | undefined;

export const ROLE_LABELS: Record<UserRole, string> = {
  admin: 'Administrador',
  moderator: 'Moderador',
  user: 'Usuario',
};

/** Administrador: control total, incluida la gestión de kits y de rangos. */
export function isAdmin(user: WithRole): boolean {
  return user?.role === 'admin';
}

/** Administrador o moderador: puede crear salas y cerrar cualquier sala. */
export function isStaff(user: WithRole): boolean {
  return user?.role === 'admin' || user?.role === 'moderator';
}
