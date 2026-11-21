import React from "react";

const defaultOptions = {
  width: 20,
  height: 20,
  fill: "currentColor",
};

const Icon = ({ iconName, options = {} }) => {
  const iconsFolderPath = "./assets/icons/icons.svg";

  const mergedOptions = { ...options, ...defaultOptions };

  return (
    <svg
      width={`${mergedOptions.width}px`}
      height={`${mergedOptions.height}px`}
      fill={mergedOptions.fill}
    >
      <use href={`${iconsFolderPath}#icon-${iconName}`} />
    </svg>
  );
};

export default Icon;
