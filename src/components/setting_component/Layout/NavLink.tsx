import React, { useState } from "react";

interface Props {
  menu?: string;
  toggleNav?: boolean;
  icon?: string;
  children?: React.ReactNode;
  to?: string;
  child?: true;
}

export default function NavLink({
  menu,
  toggleNav,
  icon,
  children,
  to,
  child,
}: Props) {
  const [drop, setDrop] = useState<boolean>(false);

  const module = location.pathname.split("/").splice(2)[0];

  return (
    <>
      <li
        className={`grid items-center transition-all grid-cols-[auto_1fr_auto] 
                    py-1
                    cursor-pointer ${
                      to && module == to.split("/").splice(2)[0]
                        ? "bg-[#003E51] text-white rounded-md"
                        : ""
                    } ${child && !toggleNav ? "ml-5" : ""}`}
        onClick={() => setDrop((prev) => !prev)}
      >
        <i
          className={`${icon} w-10 
                       flex justify-center text-2xl`}
        />
        <h2
          className={`text-1xl truncate
                      overflow-hidden 
                      transition-all ${toggleNav ? `w-0` : `w-full`}`}
        >
          {menu}
        </h2>
        {children ? (
          <i
            className={`fa-solid fa-angle-down 
                        transition-all ${drop ? "rotate-180" : ""} `}
          />
        ) : (
          <></>
        )}
      </li>

      {children ? (
        <div
          className={`transition-all ${
            drop
              ? "h-full opacity-100 visible"
              : "h-0 opacity-0 -z-10 invisible"
          }`}
        >
          {children}
        </div>
      ) : (
        <></>
      )}
    </>
  );
}
