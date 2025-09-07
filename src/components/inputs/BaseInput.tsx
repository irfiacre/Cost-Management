import React from "react";

interface InputProps {
  label: string;
  value: string;
  error?: string | null;
  placeholder?: string;
  required?: boolean;
  onInputChange: (e: any) => void;
  disabled?: boolean;
  inputType?: string;
  containerStyle?: string;
  id?: string;
}

const BaseInput = ({
  label,
  value,
  error,
  required,
  placeholder,
  onInputChange,
  disabled,
  inputType,
  containerStyle,
  id,
}: InputProps) => {
  return (
    <div className={`px-3.5 py-2 ${containerStyle}`}>
      <label htmlFor={id} className={`block mb-2 ${error && "text-red-500"}`}>
        {label} {required && "*"}
      </label>
      <input
        type={inputType}
        id={id}
        className={`block w-full p-1 ${
          error
            ? "bg-red-50 border border-red-500 text-red-900"
            : "border border-borderColorLight focus:bg-white focus:border-borderColorLight"
        } text-md rounded-md  focus:outline-none disabled:bg-backgroundColor2`}
        placeholder={`Enter ${placeholder || ""}`}
        required={required || true}
        value={value}
        onChange={onInputChange}
        disabled={disabled}
      />
    </div>
  );
};

export default BaseInput;
