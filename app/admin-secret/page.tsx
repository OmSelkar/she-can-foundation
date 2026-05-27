// app/admin-secret-url/page.tsx
import { cookies } from "next/headers";
import prisma from "../../src/lib/prisma";
import { loginAdmin } from "../../src/actions";

export default async function AdminPanel() {
  const cookieStore = await cookies();
  const isAuthenticated = cookieStore.get("admin-auth")?.value === "true";

  // 1. Password Protection View
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900 p-4">
        <form
          action={loginAdmin}
          className="bg-gray-800 p-8 rounded-lg shadow-xl w-full max-w-sm space-y-4 border border-gray-700"
        >
          <h2 className="text-xl font-bold text-white text-center">
            Admin Access
          </h2>
          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            className="w-full p-3 rounded bg-gray-700 text-white border border-gray-600 focus:outline-none focus:border-purple-500"
            required
          />
          <button
            type="submit"
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 rounded transition"
          >
            Login
          </button>
        </form>
      </div>
    );
  }

  // 2. Authenticated Admin View
  const submissions = await prisma.submission.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Foundation Submissions
          </h1>
          <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
            Secure Admin
          </span>
        </div>

        <div className="bg-white rounded-xl shadow overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b text-gray-600 text-sm uppercase">
                <th className="p-4 font-semibold">Date</th>
                <th className="p-4 font-semibold">Name</th>
                <th className="p-4 font-semibold">Email</th>
                <th className="p-4 font-semibold">Message</th>
              </tr>
            </thead>
            <tbody>
              {submissions.length === 0 && (
                <tr>
                  <td colSpan={4} className="p-4 text-center text-gray-500">
                    No submissions yet.
                  </td>
                </tr>
              )}
              {submissions.map((sub) => (
                <tr key={sub.id} className="border-b hover:bg-gray-50">
                  <td className="p-4 text-sm text-gray-500 whitespace-nowrap">
                    {new Date(sub.createdAt).toLocaleDateString()}
                  </td>
                  <td className="p-4 font-medium text-gray-900">{sub.name}</td>
                  <td className="p-4 text-blue-600">
                    <a href={`mailto:${sub.email}`}>{sub.email}</a>
                  </td>
                  <td
                    className="p-4 text-gray-700 max-w-xs truncate"
                    title={sub.message}
                  >
                    {sub.message}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
