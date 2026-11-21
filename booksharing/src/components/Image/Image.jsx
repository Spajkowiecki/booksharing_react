const defaultOptions = {
  width: 50,
  height: 50,
};

const Image = ({ imageName, options = {}, className }) => {
  const imagesFolderPath = "./assets/images/";
  const { width, height } = { ...defaultOptions, ...options };
  return (
    <img
      className={className}
      width={`${width}px`}
      height={`${height}px`}
      src={`${imagesFolderPath}${imageName}.png`}
      alt={`Image ${imageName}`}
    />
  );
};

export default Image;
