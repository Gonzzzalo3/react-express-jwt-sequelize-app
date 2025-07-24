import { UserIcon } from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";

function ProfileIcon() {
  return (
    <Link
      to="/configuration"
      aria-label="Ir al perfil"
      className="flex items-center justify-center w-14 h-14 rounded-full bg-[#AAF0D1] hover:bg-[#9BEAC3] text-gray-900 dark:text-white shadow-sm transition-colors"
    >
      <UserIcon className="w-8 h-8" />
    </Link>
  );
}

export default ProfileIcon;