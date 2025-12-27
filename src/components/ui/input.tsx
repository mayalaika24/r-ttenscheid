import React from "react";
type Data = {
  type: "text" | "email";
  placeholder: string;
  className?: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};
const Input: React.FC<Data> = ({
  type,
  placeholder,
  className = "",
  name,
  value,
  onChange,
}) => {
  return (
    <input
      onChange={onChange}
      name={name}
      value={value}
      type={type}
      placeholder={placeholder}
      className={`
    lg:w-[275px]
    lg:min-w-0
    w-full 
    placeholder:font-somar 
    font-[500] 
    placeholder:text-sm 
    border-2 
    px-4
    border-[#EAECF1] 
    bg-white 
    rounded-xl 
    outline-0 
    h-12
    ${className}
    `}
    />
  );
};

export default Input;
