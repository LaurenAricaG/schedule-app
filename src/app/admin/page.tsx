import { getAdminStats } from "@/lib/dashboard/actions";
import {
  FiUsers,
  FiBookOpen,
  FiClock,
  FiArrowRight,
  FiUserPlus,
  FiAlertTriangle,
  FiActivity,
  FiTarget,
  FiAward,
} from "react-icons/fi";
import LazyLink from "@/components/ui/LazyLink";
import { cn } from "@/utils/cn.utils";
import { StatCard } from "@/components/ui/StatCard";
import { CardTable } from "@/components/ui/CardTable";
import { UserAvatar } from "@/components/ui/UserAvatar";
import { ROLE_COLORS, RoleName } from "@/constants/roles";
import { formatDate, timeAgo } from "@/utils/date.utils";
import { ACTIVITY_ICONS, DEFAULT_ACTIVITY_ICON } from "@/constants/dashboard";

const AdminPage = async () => {
  const result = await getAdminStats();

  if (!result.success || !result.data) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <h1 className="text-2xl font-bold text-error mb-2">Error de Carga</h1>
        <p className="text-foreground-muted">
          {result.error ?? "No se pudieron cargar los datos del dashboard."}
        </p>
      </div>
    );
  }

  const {
    totalUsers,
    newUsersThisMonth,
    totalCourses,
    pendingTasks,
    overdueTasks,
    completionRate,
    recentUsers,
    topCourses,
    recentActivity,
  } = result.data;

  const stats = [
    {
      label: "Usuarios totales",
      value: totalUsers,
      sub: `+${newUsersThisMonth} este mes`,
      subType: "up" as const,
      icon: FiUsers,
      color: "bg-primary",
      link: "/admin/usuarios",
    },
    {
      label: "Cursos activos",
      value: totalCourses,
      sub: `${totalCourses} publicados`,
      subType: "neutral" as const,
      icon: FiBookOpen,
      color: "bg-info",
      link: "/admin/cursos",
    },
    {
      label: "Tareas pendientes",
      value: pendingTasks,
      sub: overdueTasks > 0 ? `${overdueTasks} vencidas` : "al día",
      subType: overdueTasks > 0 ? ("down" as const) : ("up" as const),
      icon: FiClock,
      color: "bg-warning",
      link: "/admin/cursos",
    },
    {
      label: "Tasa completado",
      value: `${completionRate}%`,
      sub: completionRate >= 70 ? "buena tendencia" : "necesita atención",
      subType: completionRate >= 70 ? ("up" as const) : ("down" as const),
      icon: FiTarget,
      color: "bg-success",
      link: "/admin/cursos",
    },
  ];

  const alerts = [
    {
      label: "Tareas vencidas sin completar",
      count: overdueTasks,
      level: overdueTasks > 5 ? "danger" : "warn",
      href: "/admin/cursos",
    },
  ].filter((a) => a.count > 0);

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-10">
      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Panel de Administración
        </h1>
        <p className="text-foreground-muted">
          Resumen global del sistema y actividad de los usuarios.
        </p>
      </div>

      {/* ── Stats grid ─────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <StatCard
            key={idx}
            label={stat.label}
            value={stat.value}
            subText={stat.sub}
            subType={stat.subType}
            icon={stat.icon}
            colorClass={stat.color}
            link={stat.link}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-4">
        {/* Actividad reciente */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
            <FiActivity className="text-primary" /> Actividad reciente
          </h2>

          <div className="rounded-2xl bg-surface-card border border-black/5 dark:border-white/5 shadow-sm divide-y divide-black/5 dark:divide-white/5 overflow-hidden">
            {recentActivity.length === 0 ? (
              <p className="px-6 py-10 text-center text-foreground-muted italic">
                Sin actividad reciente.
              </p>
            ) : (
              recentActivity.map((item, i) => {
                const { icon: Icon, color } =
                  ACTIVITY_ICONS[item.type] ?? DEFAULT_ACTIVITY_ICON;
                return (
                  <div
                    key={i}
                    className="flex items-start gap-3 px-6 py-4 hover:bg-surface-low/30 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-full bg-surface-low flex items-center justify-center shrink-0 mt-0.5">
                      <Icon size={15} className={color} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-foreground leading-snug">
                        {item.label}
                      </p>
                      <p className="text-xs text-foreground-muted mt-0.5">
                        {timeAgo(item.date)}
                      </p>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Alertas y Top Cursos */}
        <div className="space-y-8">
          {/* Alertas */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
              <FiAlertTriangle className="text-warning" />
              Alertas
            </h2>

            <div className="rounded-2xl bg-surface-card border border-black/5 dark:border-white/5 shadow-sm overflow-hidden">
              {alerts.length > 0 ? (
                alerts.map((alert, i) => (
                  <LazyLink
                    key={i}
                    href={alert.href}
                    className="flex items-center gap-3 px-5 py-4 hover:bg-surface-low/30 transition-colors group"
                  >
                    <span
                      className={cn(
                        "w-2 h-2 rounded-full shrink-0",
                        alert.level === "danger" ? "bg-error" : "bg-warning",
                      )}
                    />

                    <span className="flex-1 text-sm text-foreground">
                      {alert.label}
                    </span>

                    <span
                      className={cn(
                        "text-sm font-bold",
                        alert.level === "danger"
                          ? "text-error"
                          : "text-warning",
                      )}
                    >
                      {alert.count}
                    </span>

                    <FiArrowRight
                      size={14}
                      className="text-foreground-muted opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                  </LazyLink>
                ))
              ) : (
                <div className="flex items-center gap-3 px-5 py-4 text-sm">
                  <span className="w-2 h-2 rounded-full shrink-0 bg-foreground-muted" />

                  <span className="text-foreground-muted italic">
                    No hay alertas
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Top Cursos */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
              <FiAward className="text-warning" /> Top Cursos por Tareas
            </h2>
            <div className="rounded-2xl bg-surface-card border border-black/5 dark:border-white/5 shadow-sm divide-y divide-black/5 dark:divide-white/5 overflow-hidden">
              {topCourses.map((course, i) => (
                <div
                  key={course.id}
                  className="flex items-center gap-3 px-5 py-3.5 hover:bg-surface-low/30 transition-colors"
                >
                  <span className="text-xs font-bold text-foreground-muted/50 w-4 text-center">
                    {i + 1}
                  </span>
                  <span className="flex-1 text-sm text-foreground truncate font-medium">
                    {course.name}
                  </span>
                  <span className="text-xs font-semibold px-2 py-1 rounded-full bg-primary/10 text-primary">
                    {course.taskCount} tareas
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Usuarios Recientes Table */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
            <FiUserPlus className="text-primary" /> Usuarios Recientes
          </h2>
          <LazyLink
            href="/admin/usuarios"
            className="text-sm font-medium text-primary hover:underline"
          >
            Ver todos
          </LazyLink>
        </div>
        <CardTable
          columns={[
            { header: "Usuario" },
            { header: "Rol" },
            { header: "Registro" },
          ]}
        >
          {recentUsers.map((user) => (
            <tr
              key={user.id}
              className="hover:bg-surface-low/20 transition-colors group"
            >
              <td className="px-6 py-4 flex items-center gap-3">
                <UserAvatar
                  name={user.name}
                  lastname={user.lastname}
                  className="w-9 h-9 text-sm"
                />
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                    {user.name} {user.lastname}
                  </span>
                  <span className="text-xs text-foreground-muted">
                    {user.email}
                  </span>
                </div>
              </td>
              <td className="px-6 py-4">
                <span
                  className={cn(
                    "px-3 py-1 rounded-full text-xs font-semibold capitalize",
                    ROLE_COLORS[user.rol.rol as RoleName] ??
                      "bg-surface-low text-foreground-muted",
                  )}
                >
                  {user.rol.rol}
                </span>
              </td>
              <td className="px-6 py-4 text-sm text-foreground-muted">
                {formatDate(user.createdAt)}
              </td>
            </tr>
          ))}
        </CardTable>
      </div>
    </div>
  );
};

export default AdminPage;
