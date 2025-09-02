import React from "react";

interface Props {
  children: React.ReactNode;
}

export default function Table({ children }: Props) {
  return (
    <>
      <table
        className={`col-span-2 
      table-auto border-collapse 
      w-full
      text-[#344054]
      shadow-sm
      
      `}
      >
        {children}
      </table>
    </>
  );
}
