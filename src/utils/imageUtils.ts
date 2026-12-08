const ALLOWED_TYPES = new Set(['image/jpeg', 'image/jpg', 'image/png', 'image/webp']);
const MAX_RAW_BYTES = 12 * 1024 * 1024; // 12 MB raw upload limit

export interface PreparedImage {
  analysisBase64: string;
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp';
  previewDataUrl: string;
  storageThumbnailUrl: string;
  originalSizeKb: number;
  compressedSizeKb: number;
}

export function validateImageFile(file: File): 'ok' | 'invalid_format' | 'too_large' {
  if (!ALLOWED_TYPES.has(file.type.toLowerCase())) {
    return 'invalid_format';
  }
  if (file.size > MAX_RAW_BYTES) {
    return 'too_large';
  }
  return 'ok';
}

function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Could not decode the selected image.'));
    img.src = src;
  });
}

function drawResizedDataUrl(
  img: HTMLImageElement,
  maxDimension: number,
  quality: number,
): string {
  const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
  const width = Math.max(1, Math.round(img.width * scale));
  const height = Math.max(1, Math.round(img.height * scale));

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas 2D context unavailable.');
  }
  ctx.drawImage(img, 0, 0, width, height);
  return canvas.toDataURL('image/jpeg', quality);
}

export async function prepareImageFromFile(
  file: File,
  autoCompress = true,
): Promise<PreparedImage> {
  const rawDataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.readAsDataURL(file);
  });

  const img = await loadImageElement(rawDataUrl);
  const analysisUrl = autoCompress
    ? drawResizedDataUrl(img, 1280, 0.84)
    : drawResizedDataUrl(img, 1600, 0.9);
  const thumbnailUrl = drawResizedDataUrl(img, 480, 0.72);

  const base64Part = analysisUrl.split(',')[1] || '';
  const compressedBytes = Math.floor((base64Part.length * 3) / 4);

  return {
    analysisBase64: base64Part,
    mimeType: 'image/jpeg',
    previewDataUrl: analysisUrl,
    storageThumbnailUrl: thumbnailUrl,
    originalSizeKb: Math.max(1, Math.round(file.size / 1024)),
    compressedSizeKb: Math.max(1, Math.round(compressedBytes / 1024)),
  };
}

export async function prepareImageFromDataUrl(dataUrl: string): Promise<PreparedImage> {
  const img = await loadImageElement(dataUrl);
  const analysisUrl = drawResizedDataUrl(img, 1280, 0.84);
  const thumbnailUrl = drawResizedDataUrl(img, 480, 0.72);
  const base64Part = analysisUrl.split(',')[1] || '';
  const compressedBytes = Math.floor((base64Part.length * 3) / 4);

  return {
    analysisBase64: base64Part,
    mimeType: 'image/jpeg',
    previewDataUrl: analysisUrl,
    storageThumbnailUrl: thumbnailUrl,
    originalSizeKb: Math.max(1, Math.round((dataUrl.length * 0.75) / 1024)),
    compressedSizeKb: Math.max(1, Math.round(compressedBytes / 1024)),
  };
}
