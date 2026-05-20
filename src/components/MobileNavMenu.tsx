import { NavLink } from "react-router-dom";
import CloseIcon from "../../public/shared/icon-close.svg";

function MobileNav({
  open,
  handleClick,
}: {
  open: boolean;
  handleClick: () => void;
}) {
  const navBarStyles = `w-[201px] flex flex-col gap-[48px] pl-[32px] bg-[rgba(11,13,23,0.6)] backdrop-blur-md h-full fixed top-0 -right-0 ${
    open ? "translate-x-[0%]" : "translate-x-[100%]"
  } z-50 transition-all duration-300 ease-in-out `;
  return (
    <div className={navBarStyles}>
      <div className="flex items-center h-[85px]">
        <button
          className="pr-[24px] w-full flex justify-end"
          onClick={handleClick}
        >
          <img src={CloseIcon} alt="close icon" />
        </button>
      </div>
      <div className="flex flex-col gap-[32px]">
        <NavLink to="/" className="flex gap-[12px] text-white">
          <span className="barlow-condensed-bold text-[16px] tracking-[2.7px] ">
            00
          </span>{" "}
          <span className="barlow-condensed-regular text-[16px] tracking-[2px]">
            HOME
          </span>
        </NavLink>
        <NavLink to="/destination" className="flex gap-[12px] text-white">
          <span className="barlow-condensed-bold text-[16px] tracking-[2.7px] ">
            01
          </span>{" "}
          <span className="barlow-condensed-regular text-[16px] tracking-[2px]">
            DESTINATION
          </span>
        </NavLink>
        <NavLink to="/crew" className="flex gap-[12px] text-white">
          <span className="barlow-condensed-bold text-[16px] tracking-[2.7px] ">
            02
          </span>{" "}
          <span className="barlow-condensed-regular text-[16px] tracking-[2px]">
            CREW
          </span>
        </NavLink>
        <NavLink
          to="/technology"
          className="flex gap-[12px] text-white active:border-r-4"
        >
          <span className="barlow-condensed-bold text-[16px] tracking-[2.7px] ">
            03
          </span>{" "}
          <span className="barlow-condensed-regular text-[16px] tracking-[2px]">
            TECHNOLOGY
          </span>
        </NavLink>
      </div>
    </div>
  );
}

export default MobileNav;
