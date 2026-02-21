import imageCompression from "browser-image-compression";

export const avatarCompress = async (file: File) => {
  const options = {
    maxSizeMB: 0.5,
    useWebWorker: true,
    fileType: "image/webp",
  };

  return await imageCompression(file, options);
};
