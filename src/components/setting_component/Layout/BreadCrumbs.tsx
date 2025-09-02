import { Fragment } from "react";
import { useTranslation } from "react-i18next";
import { Link, useLocation } from "react-router-dom";
import { translateMenu } from "shared/setting/translateMenuOAdd1OId";

export default function BreadCrumbs() {
  const location = useLocation();
  const segments = location.pathname.split("/").splice(2);

  const menu = segments[0];
  const addNew1OId = segments[1];
  const addNew2OEdit = segments[2];
  const addNew2 = segments[3];

  const { t, i18n } = useTranslation();

  return (
    <div className="font-bold text-[#344054] text-2xl col-span-2 flex items-center">
      <div>
        {segments.length >= 1 ? (
          <nav>
            <ul className="flex gap-2 items-center">
              <li>
                <Link to={`/setting/${menu}`}>
                  {menu == "fleet-management" ? (
                    <>{t("fleet-management")}</>
                  ) : menu == "driver-management" ? (
                    <>{t("driver-management")}</>
                  ) : (
                    <>{`${i18n.language == "th" ? "รายการ" : ""}${translateMenu(
                      menu,
                      t
                    )} ${i18n.language == "en" ? "Lists" : ""}`}</>
                  )}
                </Link>
              </li>
              {segments.length >= 2 ? (
                <Fragment>
                  <div>
                    <i className="fa-solid fa-greater-than"></i>
                  </div>

                  <li>
                    <Link
                      to={
                        addNew2OEdit &&
                        addNew2OEdit == "edit" &&
                        !isNaN(Number(addNew1OId))
                          ? `/setting/${menu}/${addNew1OId}/${addNew2OEdit}`
                          : `/setting/${menu}/${addNew1OId}`
                      }
                    >
                      {!isNaN(Number(addNew1OId))
                        ? addNew2OEdit == "edit"
                          ? `${t("edit-data")}`
                          : `${t("view-data")}`
                        : `${t("add-new-data")}`}
                      {translateMenu(menu, t)}
                    </Link>
                  </li>
                  {segments.length >= 3 ? (
                    addNew2OEdit !== "edit" ? (
                      <Fragment>
                        <div>
                          <i className="fa-solid fa-greater-than"></i>
                        </div>
                        <li>
                          <Link to=".">
                            {`${t("add-new-data")}${translateMenu(
                              addNew2OEdit,
                              t
                            )}`}
                          </Link>
                        </li>
                      </Fragment>
                    ) : (
                      <Fragment>
                        {segments.length >= 4 ? (
                          <Fragment>
                            <div>
                              <i className="fa-solid fa-greater-than"></i>
                            </div>
                            <li>
                              <Link to=".">
                                {`${t("add-new-data")}${translateMenu(
                                  addNew2,
                                  t
                                )}`}
                              </Link>
                            </li>
                          </Fragment>
                        ) : (
                          <Fragment />
                        )}
                      </Fragment>
                    )
                  ) : (
                    <Fragment />
                  )}
                </Fragment>
              ) : (
                <Fragment />
              )}
            </ul>
          </nav>
        ) : (
          <></>
        )}
      </div>
    </div>
  );
}
