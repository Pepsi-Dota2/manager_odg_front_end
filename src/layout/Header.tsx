import logo from "../assets/logoOdien.jpeg";
const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-md">
      <div className="px-4 py-3 md:px-6 2xl:px-11 flex items-center justify-between">
        <div>
          <img
            src={logo}
            alt="Logo"
            className="h-14  cursor-pointer object-cover"
            onClick={() => window.location.href = "/"}
          />
        </div>
        <nav>
          <div className="flex gap-4 items-center">

          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
