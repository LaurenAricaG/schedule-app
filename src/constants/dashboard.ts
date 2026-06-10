import { FiCheckCircle, FiUserPlus, FiBookOpen } from "react-icons/fi";
import { IconType } from "react-icons";

type ActivityIconConfig = { icon: IconType; color: string };

export const ACTIVITY_ICONS: Record<string, ActivityIconConfig> = {
  task_completed: { icon: FiCheckCircle, color: "text-success" },
  user_registered: { icon: FiUserPlus, color: "text-info" },
};

export const DEFAULT_ACTIVITY_ICON: ActivityIconConfig = {
  icon: FiBookOpen,
  color: "text-foreground-muted",
};
