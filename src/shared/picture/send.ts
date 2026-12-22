// Hands a finished picture over: Android's share sheet in the app, the browser's own where it takes
// pictures, and a download everywhere else.
import { isNative, shareFile } from '../../install/native.ts'

const fileOf = (blob: Blob, name: string) => new File([blob], name, { type: 'image/png' })

/** Does this browser's share sheet take a picture? */
export function canSharePicture(blob: Blob): boolean {
  return typeof navigator.share === 'function' && typeof navigator.canShare === 'function' && navigator.canShare({ files: [fileOf(blob, 'holy-moo.png')] })
}

export async function sharePicture(blob: Blob, name: string): Promise<void> {
  if (isNative()) return shareFile(name, blob)
  try {
    await navigator.share({ files: [fileOf(blob, name)] })
  } catch (e) {
    // Closing the share sheet is no fault. Anything else: a download still works.
    if ((e as Error).name !== 'AbortError') savePicture(blob, name)
  }
}

export function savePicture(blob: Blob, name: string): void {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = name
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 10_000)
}
