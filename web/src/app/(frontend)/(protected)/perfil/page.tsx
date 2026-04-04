import { headers } from "next/headers";
import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function PerfilPage() {
  const session = await auth.api.getSession({
    headers: await headers()
  });

  if (!session?.user) {
    redirect("/login");
  }

  const user = session.user;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Perfil</h1>

      <div className="bg-white border rounded-lg p-4 shadow-sm max-w-md">
        <p><strong>Nome:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
      </div>
    </div>
  );
}