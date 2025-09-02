import React from "react";

interface Props {
  children: React.ReactNode;
  onClick?: (id: number) => void;
  id?: string;
  handleClickFleetTree?: (e: React.MouseEvent<HTMLTableCellElement>) => void;
  hidden?: boolean;
}

export default function Td({
  children,
  onClick,
  id,
  handleClickFleetTree,
}: Props) {
  return (
    <td
      className={`px-3 
                  hover:outline hover:outline-1 hover:outline-gray-400
       ${onClick || handleClickFleetTree ? "cursor-pointer" : ""} ${
        onClick ? "hover:underline" : ""
      }
      
      `}
      onClick={
        onClick
          ? (e: React.MouseEvent<HTMLTableCellElement>) => {
              onClick(Number(e.currentTarget.id));
            }
          : handleClickFleetTree
          ? handleClickFleetTree
          : undefined
      }
      id={id}
    >
      {children}
    </td>
  );
}
