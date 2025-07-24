function ProfileOverview({ user, onEditField, onChangePwd }) {
  const initials = `${user.name.charAt(0)}${user.last_name.charAt(0)}`.toUpperCase();
  return (
    <div className="flex flex-col md:flex-row items-center gap-6 bg-gray-900 p-6 rounded-lg">
      <div className="w-24 h-24 rounded-full bg-gray-700 flex items-center justify-center text-4xl text-gray-300">
        {initials}
      </div>
      <div className="flex-1 space-y-1 text-center md:text-left">
        <h1 className="text-3xl font-semibold">{user.name} {user.last_name}</h1>
        <p className="text-sm text-gray-400">@{user.username}</p>
        <p className="text-sm text-gray-400">{user.email}</p>
      </div>
      <div className="flex flex-col gap-2">
        <button
          onClick={() => onEditField("name")}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded"
        >
          Edit name
        </button>
        <button
          onClick={onChangePwd}
          className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded text-sm"
        >
          Change password
        </button>
      </div>
    </div>
  );
}

export default ProfileOverview;