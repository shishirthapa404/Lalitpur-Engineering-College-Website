import LEC_LOGO from "../assets/LEC_LOGO.png";

const Navbar = () => {
  const menuItems = [
    "Home",
    "About Us",
    "Academics",
    "Admissions",
    "Campus Life",
    "Research & Innovation",
    "News & Events",
    "Contact Us",
  ];

  return (
    <nav className="bg-white h-20 w-full flex items-center justify-center gap-10">

      {/* Logo */}
      <div className="h-14 w-14 flex items-center justify-center shrink-0">
        <img
          src={LEC_LOGO}
          alt="LEC Logo"
          className="h-full w-full object-contain"
        />
      </div>

      {/* Menu */}
      <div className="flex items-center gap-8 shrink-0">
        {menuItems.map((item, index) => (
          <h1
            key={index}
            className="text-[15px] font-semibold text-gray-700 hover:text-blue-700 cursor-pointer transition-colors duration-300"
          >
            {item}
          </h1>
        ))}
      </div>

    </nav>
  );
};

export default Navbar;