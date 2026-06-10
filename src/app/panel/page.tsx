import {
  getUserDashboardData,
  getApoderadoStudents,
} from "@/lib/panel/actions";
import { auth } from "@/lib/auth";
import {
  FiCheckCircle,
  FiClock,
  FiTrendingUp,
  FiActivity,
  FiArrowRight,
  FiTarget,
  FiCalendar,
  FiBook,
  FiAward,
} from "react-icons/fi";
import LazyLink from "@/components/ui/LazyLink";
import { cn } from "@/utils/cn.utils";
import { ApoderadoDashboard } from "@/components/panel/ApoderadoDashboard";
import { MetricCard } from "@/components/ui/MetricCard";
import { UserAvatar } from "@/components/ui/UserAvatar";

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────
function isUrgent(dueDate: Date | string): boolean {
  return new Date(dueDate).getTime() - Date.now() < 86400000 * 2;
}

// ─────────────────────────────────────────────────────────────────────────────
// Page
// ─────────────────────────────────────────────────────────────────────────────
const PanelPage = async () => {
  const session = await auth();
  const role = session?.user?.rol;

  if (role === "apoderado") {
    const studentsResult = await getApoderadoStudents();
    const students = studentsResult.success ? (studentsResult.data ?? []) : [];
    return <ApoderadoDashboard initialStudents={students} session={session} />;
  }

  if (role === "docente") {
    const roleColors: Record<
      string,
      {
        bg: string;
        text: string;
        border: string;
        badge: string;
        iconBg: string;
      }
    > = {
      docente: {
        bg: "from-orange-500/10 to-amber-500/5 dark:from-orange-500/20 dark:to-amber-500/10",
        text: "text-orange-600 dark:text-orange-400",
        border: "border-orange-500/20 dark:border-orange-500/30",
        badge:
          "bg-orange-500/10 text-orange-600 dark:bg-orange-500/20 dark:text-orange-400 border-orange-500/20",
        iconBg: "bg-orange-500 text-white shadow-lg shadow-orange-500/20",
      },
    };

    const currentColors = roleColors[role] || {
      bg: "from-primary/10 to-primary/5 dark:from-primary/20 dark:to-primary/10",
      text: "text-primary",
      border: "border-primary/20",
      badge: "bg-primary/10 text-primary border-primary/20",
      iconBg: "bg-primary text-white shadow-lg shadow-primary/20",
    };

    return (
      <div className="space-y-8 animate-in fade-in duration-700 pb-12">
        {/* Header: Resumen Ejecutivo */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-black/5 dark:border-white/5 pb-8">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest">
              <FiActivity /> Panel de Control
            </div>
            <h1 className="text-4xl font-black tracking-tight text-foreground">
              ¡Qué bueno verte, {session?.user?.name?.split(" ")[0]}!
            </h1>
            <p className="text-foreground-muted text-lg">
              Has iniciado sesión con el rol de{" "}
              <span
                className={`font-bold border px-2.5 py-0.5 rounded-lg text-sm uppercase tracking-wide ${currentColors.badge}`}
              >
                Docente
              </span>
              .
            </p>
          </div>
        </div>

        {/* Premium Profile Card */}
        <div className="max-w-3xl mx-auto w-full">
          <div
            className={`relative overflow-hidden rounded-4xl bg-linear-to-br ${currentColors.bg} border ${currentColors.border} p-8 md:p-12 shadow-sm transition-all duration-300`}
          >
            {/* Background design elements */}
            <div className="absolute -right-16 -top-16 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute -left-16 -bottom-16 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />

            <div className="relative z-10 flex flex-col sm:flex-row items-center gap-8">
              <UserAvatar
                name={session?.user?.name || "U"}
                lastname={session?.user?.lastname}
                className={cn(
                  "w-24 h-24 rounded-3xl text-4xl shrink-0",
                  currentColors.iconBg,
                )}
              />

              {/* User Details */}
              <div className="flex-1 space-y-4 text-center sm:text-left">
                <div>
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[10px] font-black uppercase tracking-wider ${currentColors.badge}`}
                  >
                    Docente
                  </span>
                  <h2 className="text-3xl font-black text-foreground mt-2 leading-tight">
                    {session?.user?.name} {session?.user?.lastname}
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-black/5 dark:border-white/5 text-sm">
                  <div className="space-y-1">
                    <p className="text-[10px] font-black uppercase tracking-wider text-foreground-muted/60">
                      Email
                    </p>
                    <p className="font-semibold text-foreground break-all">
                      {session?.user?.email}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-black uppercase tracking-wider text-foreground-muted/60">
                      Nombre de Usuario
                    </p>
                    <p className="font-semibold text-foreground">
                      @{session?.user?.username}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Clean Message for Empty Panel */}
          <div className="mt-8 text-center p-8 bg-surface-card border border-black/5 dark:border-white/5 rounded-3xl">
            <h3 className="text-lg font-bold text-foreground">
              Bienvenido a Schedule App
            </h3>
            <p className="text-foreground-muted mt-2 text-sm max-w-md mx-auto leading-relaxed">
              Como docente, tu cuenta está activa y configurada correctamente.
              Actualmente, tu vista no incluye cursos ni asignaciones académicas
              directas.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const result = await getUserDashboardData();

  if (!result.success || !result.data) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-6">
        <div className="w-16 h-16 bg-error/10 text-error rounded-2xl flex items-center justify-center mb-4">
          <FiActivity size={32} />
        </div>
        <h1 className="text-2xl font-bold text-foreground">Error de Carga</h1>
        <p className="text-foreground-muted mt-2 max-w-xs">
          {result.error ?? "No se pudieron cargar los datos de tu panel."}
        </p>
      </div>
    );
  }

  const { stats, pendingTasks, recentActivity } = result.data;

  // Circunferencia del anillo SVG (r=28 → 2π×28 ≈ 175.9)
  const CIRCUMFERENCE = 175.9;
  const ringOffset =
    CIRCUMFERENCE - (CIRCUMFERENCE * stats.completionRate) / 100;

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-12">
      {/* ── Header: Resumen Ejecutivo ────────────────────────────────────────── */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-black/5 dark:border-white/5 pb-8">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest">
            <FiActivity /> Dashboard Personal
          </div>
          <h1 className="text-4xl font-black tracking-tight text-foreground">
            ¡Qué bueno verte, {session?.user?.name?.split(" ")[0]}!
          </h1>
          <p className="text-foreground-muted text-lg">
            Hoy es un gran día para completar tus{" "}
            <span className="text-primary font-bold underline decoration-primary/30 underline-offset-4">
              {stats.pendingTasksCount} objetivos
            </span>{" "}
            pendientes.
          </p>
        </div>
      </div>

      {/* ── Grid de Métricas Principales ──────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Rendimiento Global"
          value={`${stats.completionRate}%`}
          icon={<FiTrendingUp size={20} />}
          footerText=""
          footerColorClass=""
          isMain={true}
        />

        <MetricCard
          title="Tareas Activas"
          value={stats.pendingTasksCount}
          icon={
            <span className="flex h-2 w-2 rounded-full bg-info animate-pulse" />
          }
          footerText="Productividad activa"
          footerColorClass="text-info"
        />

        <MetricCard
          title="Completadas"
          value={stats.completedTasksCount}
          valueColor="text-success"
          icon={
            <div className="p-1 rounded-md bg-success/10 text-success">
              <FiCheckCircle size={14} />
            </div>
          }
          footerText="Objetivos logrados"
          footerColorClass="text-success"
        />

        <MetricCard
          title="Mis Cursos"
          value={stats.activeCourses}
          icon={
            <div className="p-1 rounded-md bg-warning/10 text-warning">
              <FiBook size={14} />
            </div>
          }
          footerText="Ruta de aprendizaje"
          footerColorClass="text-warning"
        />
      </div>

      {/* ── Cuerpo del Dashboard ────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Sección Izquierda: Timeline de Actividad */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-foreground flex items-center gap-3">
              <span className="w-1.5 h-6 bg-primary rounded-full" />
              Línea de Tiempo
            </h2>
            <button className="text-xs font-bold text-primary hover:underline uppercase tracking-widest">
              Descargar Reporte
            </button>
          </div>

          <div className="relative pl-2">
            {/* Línea vertical más sutil */}
            <div className="absolute left-[1.2rem] top-3 bottom-3 w-[1.5px] bg-linear-to-b from-primary/30 via-black/5 to-transparent dark:via-white/5" />

            <div className="space-y-8">
              {recentActivity.length === 0 ? (
                <div className="ml-10 p-12 text-center bg-surface-card border border-dashed border-black/10 dark:border-white/10 rounded-2xl">
                  <FiActivity
                    size={32}
                    className="mx-auto text-foreground-muted/20 mb-4"
                  />
                  <p className="text-foreground-muted italic font-medium text-sm">
                    Aún no hay actividad registrada.
                  </p>
                </div>
              ) : (
                recentActivity.map((item, idx) => {
                  const done = item.status === "COMPLETED";
                  return (
                    <div key={item.id} className="relative flex gap-5 group">
                      {/* Icono de estado más compacto y estilizado */}
                      <div
                        className={cn(
                          "z-10 w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-500 shadow-xs border-2 border-surface shrink-0",
                          done
                            ? "bg-success/10 text-success group-hover:bg-success group-hover:text-white"
                            : "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white",
                        )}
                      >
                        {done ? (
                          <FiCheckCircle size={18} />
                        ) : (
                          <FiClock size={18} />
                        )}
                      </div>

                      {/* Contenido más limpio y profesional */}
                      <div className="flex-1 pt-1">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                          <div className="flex items-center gap-2">
                            <span
                              className={cn(
                                "text-[10px] font-black tracking-widest px-2 py-0.5 rounded-md",
                                done
                                  ? "bg-success/10 text-success"
                                  : "bg-primary/10 text-primary",
                              )}
                            >
                              {done ? "LOGRADO" : "PENDIENTE"}
                            </span>
                            <time className="text-[10px] font-bold text-foreground-muted/50 uppercase">
                              {new Date(item.date).toLocaleDateString("es-ES", {
                                day: "numeric",
                                month: "short",
                              })}
                            </time>
                          </div>
                        </div>

                        <div className="bg-surface-card/50 backdrop-blur-xs border border-black/5 dark:border-white/5 rounded-2xl p-4 hover:border-primary/20 hover:bg-surface-card transition-all duration-300">
                          <h3 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors leading-snug">
                            {item.title}
                          </h3>
                          <div className="mt-2 flex items-center gap-2">
                            <FiBook
                              size={12}
                              className="text-foreground-muted"
                            />
                            <span className="text-xs font-semibold text-foreground-muted">
                              {item.courseName}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Sección Derecha: Sidebar de Enfoque */}
        <div className="space-y-8">
          {/* Próximos Hitos / Tareas Prioritarias */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-foreground flex items-center gap-3">
              <span className="w-1.5 h-6 bg-warning rounded-full" />
              Prioridades
            </h2>

            <div className="rounded-4xl bg-surface-card border border-black/5 dark:border-white/5 shadow-sm overflow-hidden divide-y divide-black/5 dark:divide-white/5">
              {pendingTasks.length === 0 ? (
                <div className="p-10 text-center text-sm text-foreground-muted italic">
                  No hay hitos pendientes.
                </div>
              ) : (
                (() => {
                  const now = new Date();
                  const overdue = pendingTasks.filter(
                    (t) => new Date(t.dueDate) < now,
                  );
                  const urgent = pendingTasks.filter((t) => {
                    const due = new Date(t.dueDate);
                    return (
                      due >= now && due.getTime() - now.getTime() < 86400000 * 2
                    );
                  });
                  const upcoming = pendingTasks.filter((t) => {
                    const due = new Date(t.dueDate);
                    return due.getTime() - now.getTime() >= 86400000 * 2;
                  });

                  return (
                    <>
                      {/* Vencidas */}
                      {overdue.map((task) => (
                        <div
                          key={task.id}
                          className="p-6 space-y-3 bg-error/5 group hover:bg-error/10 transition-colors"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-black text-error uppercase tracking-widest flex items-center gap-1">
                              <span className="w-1 h-1 rounded-full bg-error" />{" "}
                              Vencida
                            </span>
                            <span className="text-[10px] font-bold text-foreground-muted uppercase tracking-widest">
                              {task.course.name}
                            </span>
                          </div>
                          <h4 className="text-base font-bold text-foreground leading-tight group-hover:text-error transition-colors line-clamp-2">
                            {task.title}
                          </h4>
                          <div className="flex items-center justify-between pt-1">
                            <span className="text-xs font-bold text-error">
                              Expiró el{" "}
                              {new Date(task.dueDate).toLocaleDateString(
                                "es-ES",
                                { day: "2-digit", month: "short" },
                              )}
                            </span>
                            <LazyLink
                              href={`/panel/cursos/${task.courseId}`}
                              className="p-1.5 rounded-lg bg-error/10 text-error hover:bg-error hover:text-white transition-all"
                            >
                              <FiArrowRight size={14} />
                            </LazyLink>
                          </div>
                        </div>
                      ))}

                      {/* Urgentes */}
                      {urgent.map((task) => (
                        <div
                          key={task.id}
                          className="p-6 space-y-3 group hover:bg-surface-low/20 transition-colors"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-black text-warning uppercase tracking-widest flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-warning animate-pulse" />{" "}
                              Urgente
                            </span>
                            <span className="text-[10px] font-bold text-foreground-muted uppercase tracking-widest">
                              {task.course.name}
                            </span>
                          </div>
                          <h4 className="text-base font-bold text-foreground leading-tight group-hover:text-primary transition-colors line-clamp-2">
                            {task.title}
                          </h4>
                          <div className="flex items-center justify-between pt-1">
                            <span className="text-xs font-semibold text-foreground-muted">
                              Vence en menos de 48h
                            </span>
                            <LazyLink
                              href={`/panel/cursos/${task.courseId}`}
                              className="p-1.5 rounded-lg bg-surface-low text-foreground-muted hover:bg-primary hover:text-white transition-all"
                            >
                              <FiArrowRight size={14} />
                            </LazyLink>
                          </div>
                        </div>
                      ))}

                      {/* Próximas */}
                      {upcoming.map((task) => (
                        <div
                          key={task.id}
                          className="p-6 space-y-3 group hover:bg-surface-low/20 transition-colors"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-black text-primary uppercase tracking-widest">
                              Próxima
                            </span>
                            <span className="text-[10px] font-bold text-foreground-muted uppercase tracking-widest">
                              {task.course.name}
                            </span>
                          </div>
                          <h4 className="text-base font-bold text-foreground leading-tight group-hover:text-primary transition-colors line-clamp-2">
                            {task.title}
                          </h4>
                          <div className="flex items-center justify-between pt-1">
                            <span className="text-xs font-medium text-foreground-muted">
                              Vence el{" "}
                              {new Date(task.dueDate).toLocaleDateString(
                                "es-ES",
                                { day: "2-digit", month: "short" },
                              )}
                            </span>
                            <LazyLink
                              href={`/panel/cursos/${task.courseId}`}
                              className="p-1.5 rounded-lg bg-surface-low text-foreground-muted hover:bg-primary hover:text-white transition-all"
                            >
                              <FiArrowRight size={14} />
                            </LazyLink>
                          </div>
                        </div>
                      ))}
                    </>
                  );
                })()
              )}
            </div>
          </div>

          {/* Anillo de Meta Circular */}
          <div className="rounded-4xl bg-surface-card border border-black/5 dark:border-white/5 p-8 shadow-sm space-y-6 text-center">
            <h3 className="text-xs font-black text-foreground-muted uppercase tracking-widest">
              Progreso del Semestre
            </h3>

            <div className="relative w-32 h-32 mx-auto">
              <svg viewBox="0 0 72 72" className="w-full h-full -rotate-90">
                <circle
                  cx="36"
                  cy="36"
                  r="28"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="8"
                  className="text-surface-low"
                />
                <circle
                  cx="36"
                  cy="36"
                  r="28"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="8"
                  strokeDasharray={CIRCUMFERENCE}
                  strokeDashoffset={ringOffset}
                  strokeLinecap="round"
                  className="text-primary transition-all duration-1000 ease-out"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-black text-foreground">
                  {stats.completionRate}%
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-bold text-foreground">
                {stats.completionRate === 0
                  ? "¡Es momento de empezar!"
                  : stats.completionRate < 40
                    ? "¡Buen comienzo!"
                    : stats.completionRate < 80
                      ? "¡Vas por muy buen camino!"
                      : stats.completionRate < 100
                        ? "¡Casi llegas a la meta!"
                        : "¡Objetivo cumplido!"}
              </p>
              <p className="text-xs text-foreground-muted leading-relaxed max-w-45 mx-auto">
                {stats.completionRate === 0
                  ? "Organiza tus tareas y da el primer paso hoy."
                  : `Has superado el ${stats.completionRate}% de tus metas planeadas.`}
              </p>
            </div>
          </div>

          {/* Next Session Card (Replacement for redundant progress) */}
          <div className="p-8 rounded-4xl bg-linear-to-br from-primary to-primary/80 text-white shadow-xl shadow-primary/10 space-y-5">
            <div className="flex items-center justify-between">
              <h4 className="font-black text-sm uppercase tracking-widest">
                Próxima Sesión
              </h4>
              <FiClock size={20} />
            </div>

            {stats.nextClass ? (
              (() => {
                const DAYS_SPANISH: Record<string, string> = {
                  MONDAY: "Lunes",
                  TUESDAY: "Martes",
                  WEDNESDAY: "Miércoles",
                  THURSDAY: "Jueves",
                  FRIDAY: "Viernes",
                  SATURDAY: "Sábado",
                  SUNDAY: "Domingo",
                };
                return (
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <p className="text-2xl font-black leading-tight line-clamp-2">
                        {stats.nextClass.course.name}
                      </p>
                      <p className="text-xs font-bold opacity-80 uppercase tracking-tighter">
                        {DAYS_SPANISH[stats.nextClass.dayOfWeek] ||
                          stats.nextClass.dayOfWeek}{" "}
                        • {stats.nextClass.startTime}
                      </p>
                    </div>
                    <div className="pt-2">
                      <LazyLink
                        href="/panel/horario"
                        className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-xl text-xs font-bold transition-all"
                      >
                        Ver Horario Completo <FiArrowRight />
                      </LazyLink>
                    </div>
                  </div>
                );
              })()
            ) : (
              <div className="space-y-2">
                <p className="text-lg font-bold">Sin clases programadas</p>
                <p className="text-xs opacity-70">
                  Disfruta de tu tiempo libre o adelanta tareas pendientes.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PanelPage;
