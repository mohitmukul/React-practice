import { useUser } from "../Context/User-Context";

export function Dashboard() {
  const { user } = useUser();

  if (!user.isLoggedIn) {
    return null;
  }

  return (
    <div className="max-w-2xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-xl">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Dashboard</h2>
      <div className="space-y-3">
        <p className="text-gray-700">
          <span className="font-semibold">Name:</span> {user.name}
        </p>
        <p className="text-gray-700">
          <span className="font-semibold">Email:</span> {user.email}
        </p>
        <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-green-800">✅ You are successfully logged in!</p>
        </div>
      </div>
    </div>
  );
}
