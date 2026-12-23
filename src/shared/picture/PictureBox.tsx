// A finished picture with its buttons: the preview, share and save. Used by the share cards and
// the wallpaper page. The picture is ready before any tap, because an iPhone opens its share sheet
// only straight from one.
import { useEffect, useState } from 'react'
import { useWords } from '../../core/text/t.ts'
import { isNative } from '../../install/native.ts'
import { canSharePicture, savePicture, sharePicture } from './send.ts'
import { PICTURE_WORDS } from './words.ts'
import './picture.css'

/** `make` draws the picture; a new function draws a new one. */
export function PictureBox({ make, name, alt }: { make: () => Promise<Blob>; name: string; alt?: string }) {
  const w = useWords(PICTURE_WORDS)
  // Kept with the `make` it came from: an older picture may still hold the name just unticked, so it goes at once.
  const [done, setDone] = useState<{ of: typeof make; pic: { blob: Blob; url: string } | null } | null>(null)
  useEffect(() => {
    let live = true
    let url = ''
    make().then(
      (blob) => {
        if (!live) return
        url = URL.createObjectURL(blob)
        setDone({ of: make, pic: { blob, url } })
      },
      () => live && setDone({ of: make, pic: null }),
    )
    return () => {
      live = false
      if (url) URL.revokeObjectURL(url)
    }
  }, [make])

  if (done?.of !== make) return <p className="muted">{w.making}</p>
  const { pic } = done
  if (!pic) return <p role="alert">{w.failed}</p>
  const app = isNative()
  const share = app || canSharePicture(pic.blob)
  return (
    <div className="pic-box">
      <img src={pic.url} alt={alt ?? w.alt} />
      <div className="btn-row pic-buttons">
        {share && <button type="button" className="btn" onClick={() => void sharePicture(pic.blob, name)}>{app ? w.saveOrShare : w.share}</button>}
        {!app && <button type="button" className={share ? 'btn secondary' : 'btn'} onClick={() => savePicture(pic.blob, name)}>{w.save}</button>}
      </div>
      <p className="small muted">{app ? w.howApp : w.howWeb}</p>
    </div>
  )
}
