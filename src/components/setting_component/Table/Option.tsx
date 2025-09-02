import Td from "./Td";
import { Link } from "react-router-dom";

interface Props {
  full?: true;
  onView?: string;
  onEdit?: string;
  id: string;
  onDelete?: (e: React.MouseEvent<HTMLLIElement>) => void;
  name?: string;
  dataName?: string;
  // handleClickSwap?: (e: HTMLLIElement) => void;
  hidden?: boolean;
  disabled?: boolean;
}

export default function Option({
  full,
  onView,
  onEdit,
  id,
  onDelete,
  dataName,
  hidden,
  disabled,
}: // handleClickSwap,
Props) {
  return (
    <Td hidden={hidden}>
      <ul className="flex gap-5 text-lg">
        {full ? (
          <>
            {onView ? (
              <Link to={onView ? onView : ""}>
                <i
                  className="fa-regular fa-eye hover:text-gray-500"
                  title="ดู"
                ></i>
              </Link>
            ) : (
              <></>
            )}
            {onEdit ? (
              <Link to={onEdit ? onEdit : ""}>
                <i
                  className="fa-regular fa-pen-to-square hover:text-gray-500"
                  title="แก้ไข"
                ></i>
              </Link>
            ) : (
              <></>
            )}
          </>
        ) : (
          <></>
        )}
        {/* {handleClickSwap ? (
          <li className={`cursor-pointer`} onClick={handleClickSwap}>
            <i className="fa-solid fa-right-left" />
          </li>
        ) : (
          <></>
        )} */}

        {/* old Version */}
        {/* {typeof onDelete == "function" ? (
          <li
            onClick={onDelete}
            id={id}
            className="cursor-pointer"
            data-name={dataName}
            title="ลบ"
          >
            <i className="fa-regular fa-trash-can hover:text-gray-500"></i>
          </li>
        ) : (
          <></>
        )} */}
        {/* new Verion */}
        {typeof onDelete == "function" ? (
          <li
            onClick={disabled ? undefined : onDelete}
            id={id}
            className={`cursor-pointer ${disabled ? "opacity-50 pointer-events-none" : ""}`}
            data-name={dataName}
            title="ลบ"
            aria-disabled={disabled}
          >
            <i className="fa-regular fa-trash-can hover:text-gray-500"></i>
          </li>
        ) : (
          <></>
        )}
      </ul>
    </Td>
  );
}
