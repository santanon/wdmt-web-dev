import React from "react";

interface Props {
  children: React.ReactNode;
}

export default function InputNAddNewFrame({ children }: Props) {
  return <div className="flex justify-end gap-3 items-center">{children}</div>;
}
