import { Fragment } from "react/jsx-runtime";

interface InputClassicProps {
  defaultValue: any,
  label: string,
  name: string,
  placeholder: string,
  onChange?: (value: any, name: string) => void,
  type?: string,
  disabled?: boolean,
  required?: boolean,
}

export default function InputClassic({ defaultValue, label, name, placeholder, onChange, type="text", disabled, required }: InputClassicProps) {
  return (
    <Fragment>
      <div
        className={`flex flex-col relative
              ${disabled ? "" : "cursor-pointer"}`}
      >
        {label ? (
          <label htmlFor={""} className="text-[#344054]">
            {label}
          </label>
        ) : (
          <></>
        )}

        <input
          className={`px-3 h-[40px] shadow-sm
                        input-n-selector__border
                        focus:border-[#D6BBFB] focus:ring focus:ring-[#98A2B3]/[.14] outline-none
                        w-[600px]"
                        ${required
              ? "border-[#DC3545] ring ring-[#98A2B3]/[.14]"
              : ""
            }`}
          placeholder={placeholder}
          list="data"
          name={name}
          value={defaultValue}
          onChange={(e: any) => { onChange && onChange(name, e.target.value) }}
          type={type}
          disabled={disabled}
        />
      </div>
    </Fragment>
  );
}