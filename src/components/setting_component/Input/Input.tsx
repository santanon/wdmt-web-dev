import React, { Fragment } from "react";
import Button from "../Button/Button";

interface Props {
  label?: string;
  type:
    | "checkbox"
    | "filter"
    | "regular"
    | "file"
    | "date-time"
    | "number"
    | "checkbox-form"
    | "password"
    | "time"
    | "text";
  placeholder?: string;
  name?: string;
  defaultValue?: string | number | boolean;
  id?: string;
  refObject?: React.RefObject<HTMLInputElement>;
  disabled?: boolean;
  onClick?: () => void;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onEnter?: () => void;
  required?: boolean;
  onChecked?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleUploadFile?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleLimitChecked?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleCheckedBg?: (e: React.MouseEvent<HTMLInputElement>) => void;
  checked?: boolean;
}

export default function Input({
  label,
  type,
  placeholder,
  name,
  defaultValue,
  id,
  refObject,
  disabled,
  onClick,
  onChange,
  required,
  onEnter,
  onChecked,
  handleUploadFile,
  handleLimitChecked,
  handleCheckedBg,
  checked,
}: Props) {
  return (
    <Fragment>
      {type == "checkbox" ? (
        <input
          type="checkbox"
          className="h-[20px] aspect-square w-full"
          disabled={disabled}
          onChange={
            onChange
              ? onChange
              : handleLimitChecked
              ? handleLimitChecked
              : undefined
          }
          onClick={handleCheckedBg}
          checked={checked}
        />
      ) : type == "checkbox-form" ? (
        <div className={`flex gap-3`}>
          <input
            type="checkbox"
            className={`h-[25px]
                        aspect-square
                        ${required ? `ring-[2px] ring-red-400` : ``}
                        
            `}
            onChange={onChecked}
            checked={
              typeof defaultValue == "boolean" ? defaultValue : undefined
            }
            disabled={disabled}
            id={id}
          />
          <label className="text-[#344054]">{label}</label>
        </div>
      ) : (
        <div
          className={`flex ${
            type == "filter" ? "gap-5 items-center" : "flex-col"
          }`}
        >
          {label ? (
            <label htmlFor={""} className="text-[#344054]">
              {label}
            </label>
          ) : (
            <></>
          )}

          <input
            id={id}
            className={`px-3 h-[40px] shadow-sm
                        input-n-selector__border
                        focus:border-[#D6BBFB] focus:ring focus:ring-[#98A2B3]/[.14] outline-none
                        ${type == "text" ? "w-[600px]" : "w-[240px] "}
                        ${type == "file" ? "pt-1" : ""}
                        ${
                          required
                            ? "border-[#DC3545] ring ring-[#98A2B3]/[.14]"
                            : ""
                        }`}
            placeholder={placeholder}
            disabled={disabled}
            list="data"
            name={name}
            value={
              typeof defaultValue == "string" || typeof defaultValue == "number"
                ? defaultValue
                : undefined
            }
            ref={refObject}
            onChange={
              handleUploadFile
                ? handleUploadFile
                : onChange
                ? onChange
                : undefined
            }
            type={
              type == "file"
                ? "file"
                : type == "date-time"
                ? "datetime-local"
                : type == "number"
                ? "number"
                : type == "password"
                ? "password"
                : type == "time"
                ? "time"
                : ""
            }
            step={type == "time" ? "2" : ""}
            onKeyDown={
              onEnter
                ? (e: React.KeyboardEvent<HTMLInputElement>) => {
                    if (e.key == "Enter") onEnter();
                  }
                : undefined
            }
            // onKeyDown={handleEnter}
          />

          {type == "filter" ? <Button name="ค้นหา" onClick={onClick} /> : <></>}
        </div>
      )}
    </Fragment>
  );
}
