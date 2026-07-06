import { FormEvent, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const navLinks = [
  { name: "Home", to: "/" },
  { name: "About", to: "/about" },
  { name: "Services", to: "/services" },
];

const contactLink = { name: "Contact", to: "/contact" };
const onlineStoreUrl = "https://shop.digititan.co.za/";

const trainingProgrammes = [
  { name: "Village NetAcad", to: "/training/village-netacad" },
  { name: "CISCO", to: "/training/cisco" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showTrainingMobile, setShowTrainingMobile] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const searchableLinks = useMemo(
    () => [
      ...navLinks,
      contactLink,
      ...trainingProgrammes.map((programme) => ({
        name: programme.name,
        to: programme.to,
      })),
    ],
    [],
  );

  const handleSearchSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const query = searchQuery.trim().toLowerCase();
    if (!query) return;

    const match = searchableLinks.find((item) => item.name.toLowerCase().includes(query));
    if (!match) return;

    navigate(match.to);
    setIsOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl border-b border-gray-200"
      style={{ backgroundColor: "#f5fffa" }}
    >
      <div className="container-tight section-padding !py-6">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="h-20 w-20 rounded-full overflow-hidden bg-white flex items-center justify-center p-1">
              <img
                src="/images/logo.png"
                alt="Digititan Holdings Logo"
                className="h-full w-full object-contain"
              />
            </div>
            <span className="font-display font-bold text-xl text-gray-900">
              Digititan <span className="text-cyan-600">Holdings</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.to}
                className={({ isActive }) =>
                  [
                    "text-sm font-medium transition-colors duration-300",
                    isActive
                      ? "text-cyan-600"
                      : "text-gray-500 hover:text-gray-900",
                  ].join(" ")
                }
              >
                {link.name}
              </NavLink>
            ))}

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="inline-flex items-center gap-1 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors duration-300">
                  Training Programmes
                  <ChevronDown className="w-4 h-4" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                {trainingProgrammes.map((programme) => (
                  <DropdownMenuItem key={programme.name} asChild>
                    <Link to={programme.to}>{programme.name}</Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <a
              href={onlineStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium transition-colors duration-300 text-gray-500 hover:text-gray-900"
            >
              Online Store
            </a>

            <NavLink
              to={contactLink.to}
              className={({ isActive }) =>
                [
                  "text-sm font-medium transition-colors duration-300",
                  isActive
                    ? "text-cyan-600"
                    : "text-gray-500 hover:text-gray-900",
                ].join(" ")
              }
            >
              {contactLink.name}
            </NavLink>
          </div>

          <form onSubmit={handleSearchSubmit} className="hidden lg:block w-64">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search page or programme..."
                className="pl-9 h-10 bg-white border-gray-200"
              />
            </div>
          </form>

          <button
            className="md:hidden text-gray-900 p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden mt-5 pb-6"
            >
              <form onSubmit={handleSearchSubmit} className="mb-5">
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <Input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search page or programme..."
                    className="pl-9 h-11 bg-white border-gray-200"
                  />
                </div>
              </form>

              <div className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.name}
                    to={link.to}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      [
                        "text-sm font-medium py-2 transition-colors duration-300",
                        isActive
                          ? "text-cyan-600"
                          : "text-gray-500 hover:text-gray-900",
                      ].join(" ")
                    }
                  >
                    {link.name}
                  </NavLink>
                ))}

                <button
                  type="button"
                  className="text-left text-sm font-medium py-2 transition-colors duration-300 text-gray-500 hover:text-gray-900 flex items-center justify-between"
                  onClick={() => setShowTrainingMobile((prev) => !prev)}
                >
                  Training Programmes
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${showTrainingMobile ? "rotate-180" : ""}`}
                  />
                </button>
                {showTrainingMobile ? (
                  <div className="pl-3 border-l border-gray-200 flex flex-col gap-2">
                    {trainingProgrammes.map((programme) => (
                      <Link
                        key={programme.name}
                        to={programme.to}
                        onClick={() => setIsOpen(false)}
                        className="text-sm text-gray-500 hover:text-gray-900 transition-colors duration-300 py-1"
                      >
                        {programme.name}
                      </Link>
                    ))}
                  </div>
                ) : null}

                <a
                  href={onlineStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium py-2 transition-colors duration-300 text-gray-500 hover:text-gray-900"
                >
                  Online Store
                </a>

                <NavLink
                  to={contactLink.to}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    [
                      "text-sm font-medium py-2 transition-colors duration-300",
                      isActive
                        ? "text-cyan-600"
                        : "text-gray-500 hover:text-gray-900",
                    ].join(" ")
                  }
                >
                  {contactLink.name}
                </NavLink>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default Navbar;