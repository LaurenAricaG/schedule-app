import { cn } from "@/utils/cn.utils";

interface FormActionsProps {
  onClose?: () => void;
  isPending: boolean;
  submitLabel?: string;
  loadingLabel?: string;
  cancelLabel?: string;
  className?: string;
}

export function FormActions({
  onClose,
  isPending,
  submitLabel = "Guardar",
  loadingLabel = "Guardando...",
  cancelLabel = "Cancelar",
  className,
}: FormActionsProps) {
  return (
    <div
      className={cn(
        "flex justify-end gap-3 pt-4 border-t border-black/5 dark:border-white/5 mt-6",
        className
      )}
    >
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          className="px-5 py-2.5 rounded-xl text-sm font-bold text-foreground-muted hover:bg-surface-low hover:text-foreground transition-all duration-300 active:scale-95"
          disabled={isPending}
        >
          {cancelLabel}
        </button>
      )}
      <button
        type="submit"
        className="px-6 py-2.5 rounded-xl bg-primary text-white text-sm font-bold shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        disabled={isPending}
      >
        {isPending && (
          <svg
            className="animate-spin h-4 w-4 text-white"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
        )}
        {isPending ? loadingLabel : submitLabel}
      </button>
    </div>
  );
}
