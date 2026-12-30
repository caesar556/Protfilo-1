import { useEffect, useState } from "react";
import { navLinks } from "../constants/constants";
import { RiMenu3Line } from "react-icons/ri";
import { IoCloseSharp } from "react-icons/io5";

const MobileNav = ({ active }) => {
  const [toggle, setToggle] = useState(false);

  useEffect(() => {
    if (!toggle) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setToggle(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [toggle]);

  return (
    <section className="sm:hidden flex flex-1 justify-end items-center">
      <button
        type="button"
        aria-label={toggle ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={toggle}
        aria-controls="mobile-menu"
        className="text-white border-2 p-2 rounded-md hover:border-red-600 hover:text-red-600 transition"
        onClick={() => setToggle((prev) => !prev)}
      >
        {toggle ? (
          <IoCloseSharp className="text-[22px] text-red-700" />
        ) : (
          <RiMenu3Line className="text-[22px]" />
        )}
      </button>
      <div
        id="mobile-menu"
        className={`${
          toggle ? "flex" : "hidden"
        } p-6 black-gradient absolute top-20 right-0 z-50 mx-4 rounded-xl my-2 min-w-[160px] shadow-card`}
      >
        <ul className="list-none flex justify-end items-start flex-1 flex-col gap-3">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                className={`
                  ${active === link.id ? "text-white bg-[#5A0000]" : "text-third"}
                  text-[16px] font-medium transition duration-300 hover-mobile-nav
                  py-2.5 px-5 rounded-lg block
                `}
                href={`#${link.id}`}
                onClick={() => setToggle(false)}
                aria-current={active === link.id ? "page" : undefined}
              >
                {link.title}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default MobileNav;
