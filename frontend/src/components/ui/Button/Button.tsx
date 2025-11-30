import React from "react";
import styles from "./Button.module.css";
import clsx from "clsx";

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "danger";
}

export const Button: React.FC<Props> = ({ variant = "primary", className, ...props }) => {
  return <button className={clsx(styles.button, styles[variant], className)} {...props} />;
};
