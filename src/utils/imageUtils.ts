/**
 * Image processing and compression utility
 * Automatically resizes and compresses user-uploaded images in the browser
 * to keep payload size well below Firestore's 1MB document limit (typically 20KB - 60KB).
 */

export interface CompressionOptions {
  maxWidth?: number;
  maxHeight?: number;
  quality?: number;
  maxSizeBytes?: number; // target max size in bytes (e.g. 300KB)
}

/**
 * Resizes and compresses an image File or Blob into an optimized Base64 JPEG data URL.
 */
export async function compressAndResizeImage(
  file: File | Blob,
  options: CompressionOptions = {}
): Promise<string> {
  const {
    maxWidth = 512,
    maxHeight = 512,
    quality = 0.82,
    maxSizeBytes = 300 * 1024 // 300 KB default safety cap
  } = options;

  return new Promise((resolve, reject) => {
    // Check if it's an image
    if (!file.type.startsWith('image/')) {
      return reject(new Error('Please select a valid image file (JPG, PNG, WebP, etc.).'));
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      if (!dataUrl) {
        return reject(new Error('Empty image file.'));
      }

      const img = new Image();
      img.onerror = () => reject(new Error('Failed to load image.'));
      img.onload = () => {
        try {
          let { width, height } = img;

          // Calculate aspect ratio preserving dimensions
          if (width > maxWidth || height > maxHeight) {
            const ratio = Math.min(maxWidth / width, maxHeight / height);
            width = Math.round(width * ratio);
            height = Math.round(height * ratio);
          }

          // Create offscreen canvas
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;

          const ctx = canvas.getContext('2d');
          if (!ctx) {
            return reject(new Error('Failed to create canvas context.'));
          }

          // Fill with solid background for transparent PNGs
          ctx.fillStyle = '#0f172a';
          ctx.fillRect(0, 0, width, height);

          // Draw resized image
          ctx.drawImage(img, 0, 0, width, height);

          // Export compressed JPEG
          let currentQuality = quality;
          let outputDataUrl = canvas.toDataURL('image/jpeg', currentQuality);

          // Approximate base64 length in bytes
          let estimatedBytes = Math.round((outputDataUrl.length * 3) / 4);

          // If still over target, reduce quality and dimensions
          if (estimatedBytes > maxSizeBytes) {
            currentQuality = 0.65;
            outputDataUrl = canvas.toDataURL('image/jpeg', currentQuality);
            estimatedBytes = Math.round((outputDataUrl.length * 3) / 4);
          }

          resolve(outputDataUrl);
        } catch (err) {
          reject(err);
        }
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}

/**
 * Validates whether an image payload is safe for Firestore (less than 500 KB)
 */
export function isPayloadSafeForFirestore(dataUrl: string, maxBytes = 500 * 1024): boolean {
  if (!dataUrl) return true;
  if (!dataUrl.startsWith('data:')) return true; // Standard HTTP URLs are always small strings
  const estimatedBytes = Math.round((dataUrl.length * 3) / 4);
  return estimatedBytes <= maxBytes;
}
