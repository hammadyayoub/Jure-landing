import * as React from "react";
export const Button = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "outline" | "default"; size?: "lg" | "default" }
>(({ className = "", variant = "default", size = "default", ...props }, ref) => (
  <button
    ref={ref}
    className={[
      "inline-flex items-center justify-center rounded-xl font-medium transition-colors",
      size === "lg" ? "px-6 py-3 text-lg" : "px-4 py-2",
      variant === "outline"
        ? "border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
        : "bg-slate-900 text-white hover:opacity-90",
      className,
    ].join(" ")}
    {...props}
  />
));
Button.displayName = "Button";
export default Button;
