import Logo from "../../public/shared/logo.svg";
import Hamburger from "../../public/shared/icon-hamburger.svg";
import { NavLink, Outlet } from "react-router-dom";
import MobileNav from "./MobileNavMenu";
import { useState } from "react";

function AppLayout() {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  function handleClick(): void {
    setMenuOpen((open: boolean) => !open);
  }
  return (
    <div className="bg-[url('../../public/home/background-home-mobile.jpg')] bg-cover bg-contain h-screen relative md:bg-[url('../../public/home/background-home-tablet.jpg')] lg:bg-[url('../../public/home/background-home-desktop.jpg')]">
      <header className="flex py-[24px] md:gap-20 lg:gap-72">
        <div className="w-full md:w-auto pl-[24px]">
          <img src={Logo} alt="Website logo" className="w-[40px] h-[40px]" />
        </div>

        <button
          className="w-full pr-[24px] flex justify-end items-center md:hidden"
          onClick={handleClick}
        >
          <img
            src={Hamburger}
            alt="Hamburger Icon"
            className="w-[24px] h-[21px]"
          />
        </button>
        <nav className="hidden md:block barlow-condensed-regular text-white ml-auto">
          <ul className="px-[40px] flex gap-[48px] h-[48px] lg:justify-end">
            <NavLink to="/" className="text-[16px] h-full tracking-[2px]">
              HOME
            </NavLink>
            <NavLink
              to="/destination"
              className="text-[16px] h-full tracking-[2px]"
            >
              <span className="barlow-condensed-bold tracking-[2.7px] text-[16px]">
                01
              </span>{" "}
              DESTINATION
            </NavLink>
            <NavLink to="/crew" className="text-[16px] h-full tracking-[2px]">
              <span className="barlow-condensed-bold tracking-[2.7px] text-[16px]">
                02
              </span>{" "}
              CREW
            </NavLink>
            <NavLink
              to="/technology"
              className="text-[16px] h-full tracking-[2px]"
            >
              <span className="barlow-condensed-bold tracking-[2.7px] text-[16px]">
                03
              </span>{" "}
              TECHNOLOGY
            </NavLink>
          </ul>
        </nav>
      </header>
      <MobileNav open={menuOpen} handleClick={handleClick} />

      <main className="px-[24px] py-[24px] min-h-[calc(100vh-96px)] flex items-center justify-center">
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;
