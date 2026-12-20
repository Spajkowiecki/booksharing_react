import React from "react";

const defaultOptions = {
  width: 20,
  height: 20,
  fill: "none",
  stroke: "currentColor",
};

const Icon = ({ iconName, options = {}, className }) => {
  const iconsFolderPath = "./assets/icons/icons.svg";

  const mergedOptions = { ...defaultOptions, ...options };
  // console.log(mergedOptions);
  return (
    <svg
      className={className}
      width={`${mergedOptions.width}px`}
      height={`${mergedOptions.height}px`}
      fill={mergedOptions.fill}
      stroke={mergedOptions.stroke}
    >
      <use href={`${iconsFolderPath}#icon-${iconName}`} />
    </svg>
  );
};

export default Icon;
