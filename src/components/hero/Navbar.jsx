import Topbar from "./Topbar";
import MainNavbar from "./MainNavbar";

const Navbar = () => {
  return (
    <header className="absolute top-0 left-0 w-full z-20">
      <Topbar />
      <MainNavbar />
    </header>
  );
};

export default Navbar;
