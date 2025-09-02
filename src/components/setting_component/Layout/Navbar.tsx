import { Link } from "react-router-dom";
import NavLink from "./NavLink";
import { useDispatch, useSelector } from "react-redux";
import {
  setToggleNav,
  toggleNavState,
} from "store/setting_slice/toggleNavSlice";
import { useTranslation } from "react-i18next";

export default function Navbar() {
  const dispatch = useDispatch();
  const toggleNav: boolean = useSelector(toggleNavState).active;

  const { t } = useTranslation();

  const handleToggleNav = () => {
    dispatch(setToggleNav());
  };

  return (
    <>
      <div
        className={` h-full bg-white 
                     border-r-[1px] border-[#E5E5E5]
                     z-[1]
                     transition-all ${toggleNav ? `w-16` : `w-[220px]`}`}
      ></div>
      <div
        className={` h-full bg-white 
                     border-r-[1px] border-[#E5E5E5]
                     z-[1]
                     transition-all ${toggleNav ? `w-16` : `w-[220px]`} fixed`}
      >
        <nav>
          <ul className={`flex flex-col ${toggleNav ? "mr-4" : "mr-6"}`}>
            <li
              className={`flex transition-[width_justify-content] ${
                toggleNav ? `justify-center w-10` : ` justify-end w-full `
              } `}
            >
              {toggleNav ? (
                <i
                  className={`fa-solid fa-right-to-bracket
                          text-2xl 
                          cursor-pointer`}
                  onClick={handleToggleNav}
                />
              ) : (
                <i
                  className={`fa-solid fa-right-to-bracket
                          rotate-180
                          text-2xl 
                          cursor-pointer`}
                  onClick={handleToggleNav}
                />
              )}
            </li>
            <Link to={"/setting/customer"}>
              <NavLink
                to={"/setting/customer"}
                menu={t("customer")}
                toggleNav={toggleNav}
                icon="fa-brands fa-intercom"
              />
            </Link>
            <Link to={"/setting/person"}>
              <NavLink
                to={"/setting/person"}
                menu={t("person")}
                toggleNav={toggleNav}
                icon="fa-solid fa-person"
              />
            </Link>
            <Link to={"/setting/contact"}>
              <NavLink
                to={"/setting/contact"}
                menu={t("contact")}
                toggleNav={toggleNav}
                icon="fa-solid fa-address-book"
              />
            </Link>
            <Link to={"/setting/document"}>
              <NavLink
                to={"/setting/document"}
                menu={t("document")}
                toggleNav={toggleNav}
                icon="fa-solid fa-file"
              />
            </Link>
            <Link to={"/setting/card"}>
              <NavLink
                to={"/setting/card"}
                menu={t("card")}
                toggleNav={toggleNav}
                icon="fa-solid fa-address-card"
              />
            </Link>
            <Link to={"/setting/address"}>
              <NavLink
                to={"/setting/address"}
                menu={t("address")}
                toggleNav={toggleNav}
                icon="fa-solid fa-location-dot"
              />
            </Link>
            <Link to={"/setting/fleet"}>
              <NavLink
                to={"/setting/fleet"}
                menu={t("fleet")}
                toggleNav={toggleNav}
                icon="fa-solid fa-truck-fast"
              />
            </Link>
            <Link to={"/setting/vehicle"}>
              <NavLink
                to={"/setting/vehicle"}
                menu={t("vehicle")}
                toggleNav={toggleNav}
                icon="fa-solid fa-car"
              />
            </Link>
            <NavLink
              menu={t("wareHouse")}
              toggleNav={toggleNav}
              icon="fa-solid fa-warehouse"
            >
              <Link to={"/setting/device"}>
                <NavLink
                  to={"/setting/device"}
                  menu={t("device")}
                  toggleNav={toggleNav}
                  icon="fa-solid fa-gamepad"
                  child
                />
              </Link>
              <Link to={"/setting/device-serial"}>
                <NavLink
                  to={"/setting/device-serial"}
                  menu={t("inventory")}
                  toggleNav={toggleNav}
                  icon="fa-solid fa-microchip"
                  child
                />
              </Link>
            </NavLink>
            <NavLink
              menu={t("selectorOptions")}
              toggleNav={toggleNav}
              icon="fa-solid fa-file"
            >
              <Link to={"/setting/master-code"}>
                <NavLink
                  to={"/setting/master-code"}
                  menu={"MasterCode"}
                  toggleNav={toggleNav}
                  icon="fa-solid fa-code"
                  child
                />
              </Link>
              <Link to={"/setting/vehicle-model"}>
                <NavLink
                  to={"/setting/vehicle-model"}
                  menu={t("vehicleModel")}
                  toggleNav={toggleNav}
                  icon="fa-solid fa-copyright"
                  child
                />
              </Link>
            </NavLink>

            <NavLink
              menu={t("system-user")}
              toggleNav={toggleNav}
              icon="fa-solid fa-users"
            >
              <Link to={"/setting/user-account"}>
                <NavLink
                  to={"/setting/user-account"}
                  menu={t("userAccount")}
                  toggleNav={toggleNav}
                  icon="fa-solid fa-user"
                  child
                />
              </Link>
              <Link to={"/setting/profile"}>
                <NavLink
                  to={"/setting/profile"}
                  menu={t("profile")}
                  toggleNav={toggleNav}
                  icon="fa-solid fa-id-badge"
                  child
                />
              </Link>
            </NavLink>
            {/* <Link to={"/setting/package"}>
              <NavLink
                to={"/setting/package"}
                menu={t("package")}
                toggleNav={toggleNav}
                icon="fa-solid fa-box"
              />
            </Link>
            <Link to="/setting/test">
              <li>Test</li>
            </Link> */}
          </ul>
        </nav>
      </div>
    </>
  );
}
