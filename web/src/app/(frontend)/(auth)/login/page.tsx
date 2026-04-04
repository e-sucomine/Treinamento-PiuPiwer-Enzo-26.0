import LoginForm from './_components/LoginForm';
import NavbarLogo from "@/components/base/nav/NavbarLogo";

function LoginPage() {
  return ( 
    <main className="relative h-screen flex items-center justify-center bg-gray-50">
      <nav className="absolute top-0 left-0 w-full py-6 px-8 text-blue-500">
        <NavbarLogo />
      </nav>
      
      <div className="w-[55%] h-full flex flex-col gap-8 items-center justify-center">
        <LoginForm />
      </div>
    </main>
   );
}

export default LoginPage;