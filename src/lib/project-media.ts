export const thumbnailWidths = [96, 176, 352, 528];
export const posterWidths = [384, 640, 960, 1280];

export function projectImage(name: string, width: number) {
  return `/project-media/${name}-${width}.webp`;
}
