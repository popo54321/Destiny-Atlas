// The sheets open now, newest last (Sheet.tsx), so the Android back button can close the one on
// top before it steps back a screen.

const openSheets: (() => void)[] = []

/** Closes the sheet on top, if one is open. True when it closed one (for the Android back button). */
export function closeTopSheet(): boolean {
  const close = openSheets[openSheets.length - 1]
  if (!close) return false
  close()
  return true
}

/** Puts an open sheet's close on the stack; the function returned takes it off again. */
export function pushSheet(close: () => void): () => void {
  openSheets.push(close)
  return () => {
    const i = openSheets.lastIndexOf(close)
    if (i >= 0) openSheets.splice(i, 1)
  }
}

/** Whether this close belongs to the sheet on top. */
export const isTopSheet = (close: () => void) => openSheets[openSheets.length - 1] === close
