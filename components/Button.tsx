interface ButtonProps {
  label: string;
  variant?: "primary" | "secondary";
}

export default function Button({ label, variant = "primary" }: ButtonProps) {
  const baseStyle = "w-full px-4 py-2 font-medium rounded-lg transition-colors duration-200 cursor-pointer";
  const variantStyle =
    variant === "primary"
      ? "bg-teal-600 text-white hover:bg-teal-700"
      : "bg-gray-100 text-gray-800 hover:bg-gray-200 border border-gray-300";

  return <button className={`${baseStyle} ${variantStyle}`}>{label}</button>;
}