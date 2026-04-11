function vibrate(pattern: number | number[]) {
  if (typeof navigator !== 'undefined' && navigator.vibrate) {
    navigator.vibrate(pattern);
  }
}

export function hapticLight() {
  vibrate(10);
}

export function hapticMedium() {
  vibrate(25);
}

export function hapticHeavy() {
  vibrate([50, 30, 50]);
}
