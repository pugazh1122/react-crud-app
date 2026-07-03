import React from "react";

const Commoninputbox = ({ type, placeholder, value, onChange }) => {
  return (
    <div>
      {" "}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
      />
    </div>
  );
};

export default Commoninputbox;
