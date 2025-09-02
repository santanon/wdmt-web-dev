import { useState } from "react";
import { Fragment } from "react/jsx-runtime";

import { t } from "i18next";

interface optionType {
  code_id: string,
  value: string
}

interface SelectorClassicProps {
  defaultValue: any,
  label: string,
  name: string,
  options: optionType[],
  type: "selector" | "multi-selector" | "search-selector";
  onChange?: (name: string, value: any) => void,
  disabled?: boolean,
  required?: boolean,
}

export default function SelectorClassic({ defaultValue, label, name, options, disabled, onChange, type, required }: SelectorClassicProps) {

  const [toggle, setToggle] = useState<boolean>(false);
  const [page, setPage] = useState<number>(10);

  const handleToggleSearchSelector = () => {
    setToggle(!toggle);
  };

  const handleShowMultiSelector: () => React.ReactNode = () => {
    if (options.length) {
      return (
        <>
          {options.length > 0 ? (
            <ul className="flex flex-row gap-2 ">
              {options.map((data: optionType) => (
                <li
                  className="input-n-selector__border p-1 whitespace-nowrap"
                  key={data.code_id}
                >
                  {data.value}
                </li>
              ))}
            </ul>
          ) : (
            <></>
          )}
        </>
      );
    } else {
      return <span className="opacity-50">{t("pleaseSelect")}</span>;
    }
  };

  const handleScroll: (e: React.UIEvent<HTMLUListElement>) => void = (e) => {
    const ulElem = e.currentTarget;
    if (ulElem.clientHeight + ulElem.scrollTop >= ulElem.scrollHeight - 10) {
      setPage((prev: number) => prev + 10);
    }
  };

  return (
    <Fragment>
      {/* invisible bg */}
      <div
        className={`fixed left-0 top-0 z-[1000]
                    w-screen h-screen
                  bg-black opacity-0
                    ${toggle ? "" : "hidden"}`}
        onClick={handleToggleSearchSelector}
      ></div>

      {/* selector */}
      <div
        className={`flex flex-col relative
              ${disabled ? "" : "cursor-pointer"}`}
      >
        <label>{label}</label>
        <div
          tabIndex={0}
          className={`focus:border-[#D6BBFB] focus:ring focus:ring-[#98A2B3]/[.14] 
                              shadow-sm
                              overflow-hidden ${required
              ? "border border-[#DC3545] rounded-md ring ring-[#98A2B3]/[.14]"
              : "input-n-selector__border"
            } input-n-selector__size flex items-center ${disabled ? "bg-[#EFEFEF4D]" : ""
            }`}
          onClick={disabled ? undefined : handleToggleSearchSelector}
        >
          <span
            className={`w-[200px] hide-scroll-bar
                  overflow-x-scroll whitespace-nowrap ${type == "selector" && !defaultValue ? `opacity-50` : ``
              }`}
          >
            {type == "selector"
              ? options.find((e: any) => e.code_id == defaultValue)?.value || t("pleaseSelect")
              : type == "multi-selector"
                ? handleShowMultiSelector()
                : undefined}
          </span>

          {/* ปุ่มกากบาท */}
          {disabled ? (
            <></>
          ) : (
            <>
              {defaultValue ? (
                <i
                  className="fa-solid fa-x"
                  onClick={() => onChange && onChange("", name)}
                />
              ) : (
                <i className="fa-solid fa-chevron-down" />
              )}
            </>
          )}
        </div>
        {/* selector dropdown */}
        <div
          className={`input-n-selector__shadow 
                input-n-selector__border 
                w-[240px] 
                absolute top-[70px] z-[2000]
                bg-white
                 ${toggle ? "" : "hidden"}`}
        >
          <div
            className={`input-n-selector__border p-2 m-1 
                grid grid-cols-[auto_1fr] gap-3`}
          >
            <label htmlFor="">
              <i className="fa-solid fa-magnifying-glass" />
            </label>

            <input
              className="w-full"
              placeholder="ค้นหา"
            // onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
            //   setSearchString(e.currentTarget.value);
            //   setPage(10);
            // }}
            />
          </div>
          {/* selector */}

          <ul
            className={`max-h-60 overflow-y-scroll overflow-hidden`}
            onScroll={handleScroll}
          >
            {
              options
                // .filter((data: any) => data.value.match(pattern))
                .map((data: optionType) => (
                  <li
                    className={`px-3 grid grid-cols-[auto_1fr] items-center 
                        overflow-hidden
                        hover:bg-[#007FA4]/30 h-[50px]
                      `}
                    key={data.code_id}
                    data-name={data.value}
                    value={data.code_id}
                    onClick={(e: any) => {
                      onChange && onChange(name, e.currentTarget.value);
                      handleToggleSearchSelector()
                    }}
                  >
                    {data.value}
                  </li>
                ))
                .slice(0, page)
            }
          </ul>
        </div>
      </div>

    </Fragment>
  );
}