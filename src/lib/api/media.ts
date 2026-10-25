export type ImageReference = {
  imageUrl: string;
  imageKey?: string;
  alt: string;
};

export function imageReference(imageUrl: string, alt: string, imageKey?: string): ImageReference {
  return { imageUrl, alt, ...(imageKey ? { imageKey } : {}) };
}
