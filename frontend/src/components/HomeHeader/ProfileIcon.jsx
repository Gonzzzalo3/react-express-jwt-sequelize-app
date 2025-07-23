import { UserIcon } from "@heroicons/react/24/outline";

function ProfileIcon() {
  return (
    <a
      href="/perfil"
      aria-label="Ir al perfil"
      className="flex items-center justify-center w-14 h-14 rounded-full bg-[#AAF0D1] hover:bg-[#9BEAC3] text-gray-900 dark:text-white shadow-sm transition-colors"
    >
      <UserIcon className="w-8 h-8" />
    </a>
  );
}

export default ProfileIcon;