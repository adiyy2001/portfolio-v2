export const sectionSteps = Array.from({ length: 21 }, (_, i) => i / 20);

const sectionShare = 0.35;
const screenShare = 0.5;

export function sectionSeen({ isIntersecting, intersectionRatio, intersectionRect, rootBounds }) {
  if (!isIntersecting) return false;
  if (intersectionRatio >= sectionShare) return true;
  const screen = rootBounds?.height ?? 0;
  return screen > 0 && intersectionRect.height >= screen * screenShare;
}

export const pageChanged = (location, prevLocation) =>
  !prevLocation || prevLocation.pathname !== location.pathname;
