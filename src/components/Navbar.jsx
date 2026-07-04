import {
  Home,
  Box,
  ClipboardList,
  CircleDollarSign,
  CircleUserRound,
} from "lucide-react";

const navItems = [
  {
    title: "Home",
    icon: Home,
  },
  {
    title: "Services",
    icon: Box,
  },
  {
    title: "Tracking",
    icon: ClipboardList,
  },
  {
    title: "Pricing",
    icon: CircleDollarSign,
  },
  {
    title: "About Us",
    icon: CircleUserRound,
  },
];

export default function Navbar() {
  return (
    <header className="absolute left-0 top-0 z-50 w-full">
      <div className="mx-auto flex max-w-[1700px] items-center justify-between border-b border-white/20 px-14 py-7">
        {/* Left */}
        <div className="flex items-center gap-6">
          <h1 className="text-[34px] font-semibold tracking-[-1px] text-white">
            SwiftContainers
          </h1>

          <button className="relative h-9 w-16 rounded-full bg-white/30 transition">
            <span className="absolute right-1 top-1 h-7 w-7 rounded-full bg-white shadow-lg" />
          </button>
        </div>

        {/* Right */}
        <nav>
          <ul className="flex items-center gap-12">
            {navItems.map(({ title, icon: Icon }) => (
              <li key={title}>
                <a
                  href="#"
                  className="flex items-center gap-2 text-[17px] font-normal text-white transition duration-300 hover:opacity-70"
                >
                  <Icon size={18} strokeWidth={1.8} />
                  {title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}