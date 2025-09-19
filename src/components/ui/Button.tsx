import React, { type HTMLAttributes } from "react";
import "../../assets/styles/button.css";

interface ButtonProps extends HTMLAttributes<HTMLButtonElement> {
  variant: "white" | "black";
  children: React.ReactNode;
  type?: "submit" | "button" | "reset";
  disabled?: boolean;
  value: string;
}

const Button = ({
  variant,
  value,
  disabled = false,
  children,
  className,
  type,
  ...props
}: ButtonProps) => {
  return (
    <button
      disabled={disabled}
      type={type}
      value={value}
      className={`btn ${variant} ${className ?? ""} cursor-pointer`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
