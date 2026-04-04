import { headers } from "next/headers";
import { auth } from "@/auth";
import CarouselExample from "./_components/CarouselExample";
import LayoutWithSidebar from "./_components/SideBar";

export default async function Home() {
  const session = await auth.api.getSession({
    headers: await headers()
  });
  
  const isLogged = !!session?.user;

  return (
    <LayoutWithSidebar isLogged={isLogged}>
      <div className="min-h-screen bg-gray-50">
        <CarouselExample />
      </div>
    </LayoutWithSidebar>
  );
}