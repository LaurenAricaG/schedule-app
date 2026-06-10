export type RoleName = "admin" | "estudiante" | "docente" | "apoderado";

export const ROLE_COLORS: Record<RoleName, string> = {
  admin: "bg-role-admin/10 text-role-admin",
  estudiante: "bg-role-estudiante/10 text-role-estudiante",
  docente: "bg-role-docente/10 text-role-docente",
  apoderado: "bg-role-apoderado/10 text-role-apoderado",
};
