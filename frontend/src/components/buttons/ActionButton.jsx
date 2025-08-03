function ActionButton({ label, variant = "primary", type = "button", onClick, className="" }) {
  const base = "px-4 py-2 rounded font-semibold text-white transition-colors duration-200 cursor-pointer";
  const variants = {
    primary: "bg-[#FF934F] hover:bg-[#EC7C26]",
    secondary: "bg-gray-600 hover:bg-gray-700 dark:bg-gray-400 dark:hover:bg-gray-500",
    success: "bg-green-600 hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-600",
    danger: "bg-red-600 hover:bg-red-700 dark:bg-red-500 dark:hover:bg-red-600",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${base} ${variants[variant]} w-full ${className}`}
    >
      {label}
    </button>
  );
}

export default ActionButton;