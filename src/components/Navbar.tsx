import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

const Navbar = () => {
  // make changes to the navar if we are on the contact page
  const location = useLocation();
  const isContactPage = location.pathname.match("/contact");
  const [isOpen, setIsOpen] = useState<boolean>(false);
  // toogle the sidebar
  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <div className="fixed flex justify-between w-full h-[2.5rem] py-10 px-4 md:px-16 items-center bg-purple-700 ">
      <div className="flex items-center">
        <h1 className="text-yellow-400 text-2xl font-bold ">Nits</h1>
      </div>
      {/* DEsktop view */}
      <nav className="hidden md:flex justify-between list-none w-2/5 font-normal text-white items-center">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive
              ? "text-md text-white cursor-pointer "
              : "hover:"
          }
        >
          <li>Home </li>
        </NavLink>
        <NavLink
          to="/download"
          className={({ isActive }) =>
            isActive ? "text-md text-white cursor-pointer " : "hover:"
          }
        >
          <li>Download</li>
        </NavLink>
        <NavLink
          to="/get-started"
          className={({ isActive }) =>
            isActive ? "text-md text-white cursor-pointer " : "hover:"
          }
        >
          <li>Get Started</li>
        </NavLink>
        <NavLink
          to="/contact"
          className={({ isActive }) =>
            isActive ? "text-md text-white cursor-pointer " : "hover:"
          }
        >
          <li>Contact</li>
        </NavLink>
      </nav>

      {/* mobile view */}
      <div className="md:hidden z-50" onClick={toggleSidebar}>
        <div
          className={`transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        >
          {isOpen ? (
            <X color="black" size={32} />
          ) : (
            <Menu color="black" size={32} />
          )}
        </div>
      </div>

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-[70%] bg-gray-900 pt-[10rem] p-6 transform transition-transform duration-300 z-50 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <nav className="font-semibold text-white list-none flex flex-col gap-6 z- ">
            <Link
            to="/"
            onClick={toggleSidebar}
            >
            <li>Home </li>
            </Link>

            <Link
            to="/download"
            onClick={toggleSidebar}

            >
            <li>Download</li>
            </Link>
            <Link
            to="/get-started"
            onClick={toggleSidebar}
            >
            <li>Get Started</li>
            </Link>
            <Link
            to="/contact"
            onClick={toggleSidebar}

            >
            <li>Contact</li>
            </Link>
        </nav>
      </div>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-30"
          onClick={toggleSidebar}
        ></div>
      )}
    </div>
  );
};

export default Navbar;
