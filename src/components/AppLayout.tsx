import Logo from "../../public/shared/logo.svg";
import Hamburger from "../../public/shared/icon-hamburger.svg";

function AppLayout() {
  return (
    <div>
      <header className="flex ">
        <div>
          <img src={Logo} alt="Website logo" />
        </div>

        <button>
          <img src={Hamburger} alt="Hamburger Icon" />
        </button>
      </header>
    </div>
  );
}

export default AppLayout;
