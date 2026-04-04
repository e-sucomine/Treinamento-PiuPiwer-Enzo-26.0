import Link from "next/link";
import NavbarLogo from "../NavbarLogo";
import { UserRound } from "lucide-react";
import { ArrowRightToLine } from 'lucide-react';

function LandingPagesNav({ isLogged }: { isLogged: boolean }) {
  return ( 
    <nav className="w-full py-1 px-4
    flex items-center justify-between">
      <div className="text-blue-500">
        <NavbarLogo isH2 />
      </div>

      <ul className="flex items-center gap-4 text-xl">
        {isLogged ? (
          <li className="ml-8">
            <Link href='/aprender' className="button-md border-blue-200 text-pink-50 bg-blue-500 flex items-center gap-2">
              <UserRound /> Aprender
            </Link>
          </li>
        )
        : (
          <>
            <li>
              <Link href='/login' className="text-black flex items-center justify-center gap-2 text-sm h-9 w-18 hover:bg-yellow-300 hover:rounded-2xl">
                <ArrowRightToLine />
                Sair
              </Link>
            </li>
          </>
        )}
      </ul>
    </nav>
   );
}

export default LandingPagesNav;