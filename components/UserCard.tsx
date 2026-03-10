// ✅ Reusable component — works in both Server and Client components

type User = {
  id: number;
  name: string;
  email: string;
  role?: string;
};

export default function UserCard({ user }: { user: User }) {
  const roleColors: Record<string, string> = {
    admin: 'bg-red-100 text-red-700',
    editor: 'bg-yellow-100 text-yellow-700',
    user: 'bg-gray-100 text-gray-600',
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 flex items-center gap-3">
      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
        {user.name.charAt(0)}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-medium text-gray-900 text-sm truncate">{user.name}</p>
        <p className="text-gray-400 text-xs truncate">{user.email}</p>
      </div>
      {user.role && (
        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${roleColors[user.role] ?? 'bg-gray-100 text-gray-600'}`}>
          {user.role}
        </span>
      )}
    </div>
  );
}
