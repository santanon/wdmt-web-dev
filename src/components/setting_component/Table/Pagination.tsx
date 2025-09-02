import { t } from "i18next";
import { ChangeEvent } from "react";

interface Props {
  handleIncrePageNo: () => void;
  handleDecrePageNo: () => void;
  maxPage: number;
  currentPageNo: number | "";
  handleSetPageNo: (e: ChangeEvent<HTMLInputElement>) => void;
}

export default function Pagination({
  handleDecrePageNo,
  handleIncrePageNo,
  currentPageNo,
  handleSetPageNo,
  maxPage,
}: Props) {
  return (
    <div className="col-span-2 w-full grid-cols">
      <div className="flex gap-3 justify-between w-full items-center">
        <div
          onClick={handleDecrePageNo}
          className="cursor-pointer border border-[#EAECF0] py-2 px-4 rounded-md shadow-sm hover:bg-gray-100"
        >
          <i className="fa-solid fa-arrow-left" /> {" " + t("previous")}
        </div>
        <nav>
          <ul className="flex gap-3 items-center">
            {/* {createPagi()} */}
            <li>
              Page{" "}
              <input
                className={`border border-[#D0D5DD] rounded-md
                            px-1 w-16`}
                type="number"
                value={currentPageNo}
                onChange={handleSetPageNo}
                max={maxPage}
                min={1}
              />{" "}
              of {maxPage}
            </li>
          </ul>
        </nav>
        <div
          onClick={handleIncrePageNo}
          className="cursor-pointer border border-[#EAECF0] py-2 px-4 rounded-md shadow-sm hover:bg-gray-100"
        >
          {t("next") + " "}
          <i className="fa-solid fa-arrow-right" />
        </div>
      </div>
    </div>
  );
}
