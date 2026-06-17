import { Icon } from "@iconify/react";
import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type LinkButtonProps = ComponentPropsWithoutRef<typeof Link> & {
  children: ReactNode;
  tone?: "dark" | "light" | "outline";
  withArrow?: boolean;
};

export function LinkButton({
  children,
  className = "",
  tone = "dark",
  withArrow = false,
  ...props
}: LinkButtonProps) {
  const classes = [
    "button",
    `button--${tone}`,
    withArrow ? "button--square" : "",
    className
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Link className={classes} {...props}>
      {children}
      {withArrow ? <Icon icon="lucide:arrow-right" aria-hidden="true" /> : null}
    </Link>
  );
}
