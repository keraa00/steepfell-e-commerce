import type { ButtonHTMLAttributes, ReactNode, Ref } from "react";
import { cn } from "../../lib/cn";

interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "aria-label"> {
  label: string;
  children: ReactNode;
  ref?: Ref<HTMLButtonElement>;
}

/** 44×44 round icon button with a required accessible label. */
export default function IconButton({ label, children, className, type = "button", ref, ...rest }: IconButtonProps) {
  return (
    <button
      ref={ref}
      type={type}
      aria-label={label}
      className={cn(
        "relative inline-flex size-11 shrink-0 items-center justify-center rounded-full text-[1.375rem] transition-colors duration-300 ease-soft hover:bg-ink/5",
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
