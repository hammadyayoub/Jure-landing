import * as React from "react";
export const Card = ({ className = "", ...props }: React.HTMLAttributes<HTMLDivElement>) =>
  <div className={["rounded-2xl border border-slate-200 dark:border-slate-700 bg-white/90 dark:bg-slate-900/70", className].join(" ")} {...props} />;
export const CardHeader = ({ className = "", ...props }: React.HTMLAttributes<HTMLDivElement>) =>
  <div className={["p-6", className].join(" ")} {...props} />;
export const CardTitle = ({ className = "", ...props }: React.HTMLAttributes<HTMLHeadingElement>) =>
  <h3 className={["text-xl font-semibold", className].join(" ")} {...props} />;
export const CardContent = ({ className = "", ...props }: React.HTMLAttributes<HTMLDivElement>) =>
  <div className={["p-6 pt-0", className].join(" ")} {...props} />;
export default Card;
