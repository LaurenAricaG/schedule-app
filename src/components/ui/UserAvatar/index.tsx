import { cn } from "@/utils/cn.utils";

interface UserAvatarProps {
  name: string;
  lastname?: string | null;
  className?: string;
}

export function UserAvatar({ name, lastname, className }: UserAvatarProps) {
  const getInitials = () => {
    const firstName = name.trim().split(" ");
    if (lastname) return `${firstName[0][0]}${lastname[0]}`.toUpperCase();
    if (firstName.length >= 2) return `${firstName[0][0]}${firstName[1][0]}`.toUpperCase();
    return firstName[0][0].toUpperCase();
  };

  return (
    <div className={cn(
      "flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-avatar/20 text-sm font-semibold text-avatar shadow-sm",
      className
    )}>
      <span className="font-bold">{getInitials()}</span>
    </div>
  );
}
