import { FormEvent, KeyboardEvent, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Mail, Menu, Phone, Search, X } from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const navLinks = [
  { name: "Home", to: "/" },
  { name: "About", to: "/about" },
  { name: "Services", to: "/services" },
  { name: "Village NetAcad", to: "/training/village-netacad" },
];

const contactLink = { name: "Contact", to: "/contact" };
const onlineStoreUrl = "https://shop.digititan.co.za/";

const ciscoTrainingProgrammes = [
  { name: "IT Essential", to: "/training/cisco/it-essential" },
  { name: "CCST", to: "/training/cisco/ccst" },
  { name: "CCNA", to: "/training/cisco/ccna" },
  { name: "Train the Trainer", to: "/training/cisco/train-the-trainer" },
];
const additionalProgrammes = [
  { name: "CompTIA", to: "/training/inquiry?programme=CompTIA" },
  { name: "Microsoft", to: "/training/inquiry?programme=Microsoft" },
  { name: "IBM", to: "/training/inquiry?programme=IBM" },
];

const normalizeSearch = (value: string) =>
  value.toLowerCase().replace(/[^a-z0-9]/g, "");

const findSearchMatch = (query: string, links: { name: string; to: string }[]) => {
  const normalizedQuery = normalizeSearch(query);
  const queryWords = query.toLowerCase().split(/\s+/).filter(Boolean);
  return links.find((item) => {
    const normalizedName = normalizeSearch(item.name);
    const lowerName = item.name.toLowerCase();
    return (
      normalizedName.includes(normalizedQuery) ||
      queryWords.every((word) => lowerName.includes(word))
    );
  });
};

const getSearchMatches = (query: string, links: { name: string; to: string }[]) => {
  const trimmed = query.trim();
  if (trimmed.length < 2) return [];

  const normalizedQuery = normalizeSearch(trimmed);
  const queryWords = trimmed.toLowerCase().split(/\s+/).filter(Boolean);

  const scored = links
    .map((item) => {
      const normalizedName = normalizeSearch(item.name);
      const lowerName = item.name.toLowerCase();
      const starts = normalizedName.startsWith(normalizedQuery);
      const contains = normalizedName.includes(normalizedQuery);
      const hasAllWords = queryWords.every((word) => lowerName.includes(word));

      if (!contains && !hasAllWords) return null;

      const score = starts ? 3 : contains ? 2 : 1;
      return { item, score };
    })
    .filter((entry): entry is { item: { name: string; to: string }; score: number } => !!entry)
    .sort((a, b) => b.score - a.score || a.item.name.localeCompare(b.item.name))
    .slice(0, 5)
    .map((entry) => entry.item);

  return scored;
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showTrainingMobile, setShowTrainingMobile] = useState(false);
  const [showCiscoTrainingMobile, setShowCiscoTrainingMobile] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const navigate = useNavigate();
  const desktopSearchRef = useRef<HTMLDivElement | null>(null);
  const mobileSearchRef = useRef<HTMLDivElement | null>(null);

  const searchableLinks = useMemo(
    () => [
      ...navLinks,
      contactLink,
      ...ciscoTrainingProgrammes,
      ...additionalProgrammes,
    ],
    [],
  );

  const searchResults = useMemo(
    () => getSearchMatches(searchQuery, searchableLinks),
    [searchQuery, searchableLinks],
  );

  const handleSelectSearchResult = (to: string) => {
    navigate(to);
    setSearchQuery("");
    setShowSearchResults(false);
    setHighlightedIndex(-1);
    setIsOpen(false);
  };

  const handleSearchSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const query = searchQuery.trim();
    if (!query) return;

    const highlightedMatch =
      highlightedIndex >= 0 ? searchResults[highlightedIndex] : undefined;
    const match = highlightedMatch ?? findSearchMatch(query, searchableLinks);
    if (!match) return;

    handleSelectSearchResult(match.to);
  };

  useEffect(() => {
    setHighlightedIndex(searchResults.length ? 0 : -1);
  }, [searchResults.length]);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target as Node;
      const isDesktopInside = !!desktopSearchRef.current?.contains(target);
      const isMobileInside = !!mobileSearchRef.current?.contains(target);
      if (!isDesktopInside && !isMobileInside) {
        setShowSearchResults(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const handleSearchKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (!showSearchResults || !searchResults.length) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightedIndex((prev) => (prev + 1) % searchResults.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightedIndex((prev) => (prev <= 0 ? searchResults.length - 1 : prev - 1));
    } else if (e.key === "Escape") {
      setShowSearchResults(false);
    }
  };

  return (
    <motion.nav
      initial={{ y: -60 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-primary/15 bg-white/95 backdrop-blur-md"
    >
      <div className="bg-primary text-primary-foreground text-xs">
        <div className="container-tight px-6 py-2 md:px-10 lg:px-16 flex items-center justify-between">
          <div className="hidden md:flex items-center gap-6">
            <span className="inline-flex items-center gap-2">
              <Phone className="h-3.5 w-3.5" />
              012 844 0176/0184
            </span>
            <span className="inline-flex items-center gap-2">
              <Mail className="h-3.5 w-3.5" />
              info@digititan.co.za
            </span>
          </div>
        </div>
      </div>

      <div className="container-tight px-6 py-3 md:px-10 lg:px-16">
        <div className="flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-full overflow-hidden border border-primary/20 bg-white">
              <img
                src="/images/logo.png"
                alt="Digititan Holdings Logo"
                className="h-full w-full object-contain p-1"
              />
            </div>
            <span className="font-display text-lg font-bold leading-none text-primary">
              Digititan <span className="text-accent">Holdings</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-5">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.to}
                className={({ isActive }) =>
                  [
                    "text-sm font-semibold transition-colors",
                    isActive ? "text-primary" : "text-slate-600 hover:text-primary",
                  ].join(" ")
                }
              >
                {link.name}
              </NavLink>
            ))}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="inline-flex items-center gap-1 text-sm font-semibold text-slate-600 hover:text-primary">
                  Programmes
                  <ChevronDown className="w-4 h-4" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuSub>
                  <DropdownMenuSubTrigger>CISCO</DropdownMenuSubTrigger>
                  <DropdownMenuSubContent className="w-56">
                    {ciscoTrainingProgrammes.map((programme) => (
                      <DropdownMenuItem key={programme.name} asChild>
                        <Link to={programme.to}>{programme.name}</Link>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuSubContent>
                </DropdownMenuSub>
                {additionalProgrammes.map((programme) => (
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
              className="text-sm font-semibold text-slate-600 hover:text-primary"
            >
              Online Store
            </a>
            <NavLink
              to={contactLink.to}
              className={({ isActive }) =>
                [
                  "text-sm font-semibold transition-colors",
                  isActive ? "text-primary" : "text-slate-600 hover:text-primary",
                ].join(" ")
              }
            >
              {contactLink.name}
            </NavLink>
          </div>

          <div className="hidden lg:flex items-center">
            <form onSubmit={handleSearchSubmit} className="w-64">
              <div ref={desktopSearchRef} className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 pointer-events-none" />
                <Input
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setShowSearchResults(true);
                  }}
                  onFocus={() => setShowSearchResults(true)}
                  onKeyDown={handleSearchKeyDown}
                  placeholder="Search programme..."
                  className="h-10 pl-9 border-primary/20 focus-visible:ring-primary"
                />
                {showSearchResults && searchResults.length ? (
                  <div className="absolute z-50 mt-2 w-full overflow-hidden rounded-md border border-primary/20 bg-white shadow-lg">
                    {searchResults.map((result, index) => (
                      <button
                        key={`${result.name}-${result.to}`}
                        type="button"
                        onClick={() => handleSelectSearchResult(result.to)}
                        className={`w-full text-left px-3 py-2 text-sm transition-colors ${
                          highlightedIndex === index
                            ? "bg-primary/10 text-primary"
                            : "text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        {result.name}
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
            </form>
          </div>

          <button className="md:hidden p-2 text-primary" onClick={() => setIsOpen(!isOpen)}>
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
              className="md:hidden mt-4 border-t border-primary/15 pt-4 pb-3"
            >
              <form onSubmit={handleSearchSubmit} className="mb-4">
                <div ref={mobileSearchRef} className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <Input
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setShowSearchResults(true);
                    }}
                    onFocus={() => setShowSearchResults(true)}
                    onKeyDown={handleSearchKeyDown}
                    placeholder="Search programme..."
                    className="h-10 pl-9 border-primary/20 focus-visible:ring-primary"
                  />
                  {showSearchResults && searchResults.length ? (
                    <div className="absolute z-50 mt-2 w-full overflow-hidden rounded-md border border-primary/20 bg-white shadow-lg">
                      {searchResults.map((result, index) => (
                        <button
                          key={`${result.name}-${result.to}-mobile`}
                          type="button"
                          onClick={() => handleSelectSearchResult(result.to)}
                          className={`w-full text-left px-3 py-2 text-sm transition-colors ${
                            highlightedIndex === index
                              ? "bg-primary/10 text-primary"
                              : "text-slate-700 hover:bg-slate-50"
                          }`}
                        >
                          {result.name}
                        </button>
                      ))}
                    </div>
                  ) : null}
                </div>
              </form>

              <div className="flex flex-col gap-3">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.name}
                    to={link.to}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      [
                        "text-sm font-medium py-1.5",
                        isActive ? "text-primary" : "text-slate-700 hover:text-primary",
                      ].join(" ")
                    }
                  >
                    {link.name}
                  </NavLink>
                ))}
                <button
                  type="button"
                  className="flex items-center justify-between py-1.5 text-left text-sm font-medium text-slate-700 hover:text-primary"
                  onClick={() => setShowTrainingMobile((prev) => !prev)}
                >
                  Programmes
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${showTrainingMobile ? "rotate-180" : ""}`}
                  />
                </button>
                {showTrainingMobile ? (
                  <div className="pl-3 border-l border-primary/20 flex flex-col gap-2">
                    {additionalProgrammes.map((programme) => (
                      <Link
                        key={programme.name}
                        to={programme.to}
                        onClick={() => setIsOpen(false)}
                        className="text-sm text-slate-700 hover:text-primary"
                      >
                        {programme.name}
                      </Link>
                    ))}
                    <button
                      type="button"
                      className="flex items-center justify-between py-1 text-left text-sm text-slate-700 hover:text-primary"
                      onClick={() => setShowCiscoTrainingMobile((prev) => !prev)}
                    >
                      CISCO
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${showCiscoTrainingMobile ? "rotate-180" : ""}`}
                      />
                    </button>
                    {showCiscoTrainingMobile ? (
                      <div className="pl-3 border-l border-primary/20 flex flex-col gap-2">
                        {ciscoTrainingProgrammes.map((programme) => (
                          <Link
                            key={programme.name}
                            to={programme.to}
                            onClick={() => setIsOpen(false)}
                            className="text-sm text-slate-700 hover:text-primary"
                          >
                            {programme.name}
                          </Link>
                        ))}
                      </div>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default Navbar;