const defaultOptions = {
  width: 50,
  height: 50,
};

const Image = ({ imageName, options = {}, alt, className }) => {
  const imagesFolderPath = "./assets/images/";
  const { width, height } = { ...defaultOptions, ...options };
  return (
    <img
      className={className}
      width={`${width}`}
      height={`${height}`}
      src={`${imagesFolderPath}${imageName}.png`}
      alt={alt}
    />
  );
};

export default Image;
