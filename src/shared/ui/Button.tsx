import type { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
}

const variants = {
  primary: "bg-violet-600 hover:bg-violet-700 text-white shadow-md hover:shadow-lg",
  secondary: "bg-teal-500 hover:bg-teal-600 text-white shadow-md hover:shadow-lg",
  ghost: "bg-white/10 hover:bg-white/20 text-white border border-white/20",
  danger: "bg-red-500 hover:bg-red-600 text-white",
};

const sizes = {
  sm: "px-3 py-1.5 text-sm rounded-lg",
  md: "px-5 py-2.5 text-base rounded-xl",
  lg: "px-7 py-3.5 text-lg rounded-2xl font-semibold",
};

export const Button = ({ variant = "primary", size = "md", fullWidth = false, className = "", children, ...props }: ButtonProps) => (
  <button
    className={`${variants[variant]} ${sizes[size]} ${fullWidth ? "w-full" : ""} transition-all duration-200 font-medium cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
    {...props}
  >
    {children}
  </button>
);
