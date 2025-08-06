/* Image utilities */

/**
 * Loads an image and returns a promise that resolves when the image is loaded.
 * @param src - The source URL of the image.
 * @returns A promise that resolves with the Image object.
 */
export function loadImage(src: string): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = (err) => reject(new Error(`Failed to load image: ${src}`));
        img.src = src;
    });
}
