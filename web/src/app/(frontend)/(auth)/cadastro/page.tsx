import NavbarLogo from "@/components/base/nav/NavbarLogo";
import CadastroForm from "./_components/CadastroForm";

function Cadastro() {
  return ( 
    <div className="bg-gray-50">
      <nav className="w-full py-6 px-8 text-blue-500">
        <NavbarLogo />
      </nav>
      
      <CadastroForm />
    </div>
   );
}

export default Cadastro;