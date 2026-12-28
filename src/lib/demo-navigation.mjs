export function shouldFocusDemoOnRestore(hash) {
  if (hash === "") return true;
  try {
    return decodeURIComponent(hash) === "#demos";
  } catch {
    return false;
  }
}
