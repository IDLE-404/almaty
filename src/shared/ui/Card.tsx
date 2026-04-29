import type { HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
}

export const Card = ({ hover = false, className = "", children, ...props }: CardProps) => (
  <div
    className={`bg-white rounded-2xl shadow-sm border border-gray-100 p-6 ${hover ? "hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-pointer" : ""} ${className}`}
    {...props}
  >
    {children}
  </div>
);
