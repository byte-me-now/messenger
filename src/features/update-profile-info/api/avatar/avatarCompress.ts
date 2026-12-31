// Ограничение включает префикс data URL и накладные расходы Base64.
const maxLength = 65536;

export async function avatarCompress(file: File) {
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
    throw new TypeError("Выберите изображение JPEG, PNG или WebP.");
  }
  if (file.size > 10 * 1024 * 1024)
    throw new TypeError("Размер фото не должен превышать 10 МБ.");

  const bitmap = await createImageBitmap(file);
  const canvas = document.createElement("canvas");

  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext("2d");

  try {
    if (!ctx) throw new Error();
    const { width, height } = bitmap;
    const side = Math.min(width, height);

    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(
      bitmap,
      (width - side) / 2,
      (height - side) / 2,
      side,
      side,
      0,
      0,
      256,
      256,
    );
  } finally {
    bitmap.close();
  }

  for (const quality of [0.86, 0.73, 0.58, 0.4]) {
    let url = canvas.toDataURL("image/webp", quality);

    // Некоторые браузеры при запросе WebP возвращают PNG.
    if (!url.startsWith("data:image/webp;"))
      url = canvas.toDataURL("image/jpeg", quality);
    if (url.length <= maxLength) return url;
  }
  throw new TypeError("Не удалось сжать фото. Выберите другое изображение.");
}
