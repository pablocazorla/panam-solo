import clsx from "clsx";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "default";
  onClick?: () => void;
}

const Button = ({ children, variant = "default", onClick }: ButtonProps) => {
  return (
    <button
      onClick={onClick}
      className={clsx(
        "cursor-pointer rounded-xl font-bold px-8 py-3 text-xl transition-colors",
        {
          "bg-sky-600 text-white hover:bg-sky-700": variant === "default",
        },
      )}
    >
      {children}
    </button>
  );
};

export default Button;
