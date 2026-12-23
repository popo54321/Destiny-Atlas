// A page whose file is gone reloads the app once. With session storage blocked it can't tell a first
// time from a second, so it never reloads, and pages that do load are left alone.
import { afterEach, describe, expect, it, vi } from 'vitest'
import { reloadOnce } from './lazyPage.ts'

afterEach(() => vi.unstubAllGlobals())
const gone = () => Promise.reject(new Error('gone'))

describe('reloadOnce', () => {
  it('reloads the first time, and gives the error the second', async () => {
    const notes = new Map<string, string>()
    const reload = vi.fn()
    vi.stubGlobal('location', { reload })
    vi.stubGlobal('sessionStorage', { getItem: (k: string) => notes.get(k) ?? null, setItem: (k: string, v: string) => notes.set(k, v), removeItem: (k: string) => notes.delete(k) })
    void reloadOnce(gone)
    await vi.waitFor(() => expect(reload).toHaveBeenCalledTimes(1))
    await expect(reloadOnce(gone)).rejects.toThrow('gone')
    expect(await reloadOnce(async () => 1)).toBe(1)
    expect(notes.size).toBe(0)
    expect(reload).toHaveBeenCalledTimes(1)
  })
  it('works with session storage blocked', async () => {
    const reload = vi.fn()
    const denied = () => { throw new DOMException('denied', 'SecurityError') }
    vi.stubGlobal('location', { reload })
    vi.stubGlobal('sessionStorage', { getItem: denied, setItem: denied, removeItem: denied })
    expect(await reloadOnce(async () => 1)).toBe(1)
    await expect(reloadOnce(gone)).rejects.toThrow('gone')
    expect(reload).not.toHaveBeenCalled()
  })
})
