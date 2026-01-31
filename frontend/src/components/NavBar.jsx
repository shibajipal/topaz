import { useNavigate } from 'react-router';

// Store the ASCII as a constant outside the component to keep the render clean
const LOGO_ASCII = `████████╗ ██████╗ ██████╗  █████╗ ███████╗
╚══██╔══╝██╔═══██╗██╔══██╗██╔══██╗╚══███╔╝
   ██║   ██║   ██║██████╔╝███████║  ███╔╝ 
   ██║   ██║   ██║██╔═══╝ ██╔══██║ ███╔╝  
   ██║   ╚██████╔╝██║     ██║  ██║███████╗
   ╚═╝    ╚═════╝ ╚═╝     ╚═╝  ╚═╝╚══════╝`;

const NavBar = () => {
    const navigate = useNavigate();

    return (
        <header className="bg-bg-amber matrix:bg-bg-matrix toxic:bg-bg-toxic ghost:bg-bg-ghost border-b border-base-content/10">
            <div className="mx-auto max-w-6xl p-4">
                <div className="flex flex-row gap-2">

                    {/* Container for ASCII Logo */}
                    <div
                        onClick={() => navigate("/")}
                        className="cursor-pointer group select-none"
                    >
                        <div className="text-[10px] text-text-amber/70 matrix:text-text-matrix/70 toxic:text-text-toxic/70 ghost:text-text-ghost/70  leading-none mb-1 ml-1 ">
                            welcome to
                        </div>

                        <pre className="text-text-amber/85 matrix:text-text-matrix toxic:text-text-toxic ghost:text-text-ghost font-mono text-[8px] sm:text-[10px] leading-[1.1] transition-colors duration-300">
              {LOGO_ASCII}
            </pre>

                        <div className="text-[10px] text-text-amber/70 matrix:text-text-matrix/70 toxic:text-text-toxic/70 ghost:text-text-ghost/70 font-mono leading-none mt-1 text-right">
                            v1.0
                        </div>
                    </div>

                </div>
            </div>
        </header>
    );
};
export default NavBar;