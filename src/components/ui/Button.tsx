import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { Link, type LinkProps } from "react-router";
import { buttonClasses, type ButtonSize, type ButtonVariant } from "../../lib/button-styles";

interface StyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type AsLink = StyleProps & Omit<LinkProps, "className" | "children">;
type AsAnchor = StyleProps & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children"> & { href: string };
type AsButton = StyleProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

export type ButtonProps = AsLink | AsAnchor | AsButton;

/** Pill button. Renders a router Link with `to`, an <a> with `href`, otherwise a <button>. */
export default function Button(props: ButtonProps) {
  if ("to" in props) {
    const { variant, size, className, children, ...rest } = props;
    return (
      <Link className={buttonClasses(variant, size, className)} {...rest}>
        {children}
      </Link>
    );
  }
  if ("href" in props) {
    const { variant, size, className, children, ...rest } = props;
    return (
      <a className={buttonClasses(variant, size, className)} {...rest}>
        {children}
      </a>
    );
  }
  const { variant, size, className, children, type = "button", ...rest } = props;
  return (
    <button type={type} className={buttonClasses(variant, size, className)} {...rest}>
      {children}
    </button>
  );
}
