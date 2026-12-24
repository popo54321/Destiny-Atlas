// Nobody loses what they saved (J125): damaged storage and files, older files, two open windows, full
// storage, and removing a person. The cases are the smallest ones from docs/audit-2026-12-23.
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { DEFAULT_FORM } from '../chart/formState.ts'

const PEOPLE = 'bazi.people.v1'
const UNREAD = 'bazi.unread.v1'
let saved: Record<string, string> = {}
let room = true
/** One set of listeners for each window: a change in one window tells the others. */
let windows: ((e: { key: string | null }) => void)[] = []
let current = -1

const tell = (key: string) => {
  const from = current
  windows.forEach((hear, i) => i !== from && queueMicrotask(() => hear({ key })))
}
beforeEach(() => {
  saved = {}
  room = true
  windows = []
  current = -1
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => saved[k] ?? null,
    setItem: (k: string, v: string) => {
      if (!room) throw new Error('full')
      if (saved[k] === v) return
      saved[k] = v
      tell(k)
    },
    removeItem: (k: string) => { delete saved[k]; tell(k) },
  })
  vi.stubGlobal('addEventListener', (type: string, hear: (e: { key: string | null }) => void) => { if (type === 'storage') windows.push(hear) })
})

/** The app opened in a window of its own, with its own copy of every module. */
async function open() {
  vi.resetModules()
  const app = { ...(await import('./people.ts')), ...(await import('./vows.ts')), diary: await import('./dreamDiary.ts'), store: await import('../core/store/index.ts'), names: await import('../arts/numerology/names.ts'), numbers: await import('./numberLists.ts'), homes: await import('../arts/flyingstars/homes.ts'), lens: await import('../shared/lens/lens.ts'), lang: await import('../i18n/lang.ts'), town: await import('../shared/homeTown/homeTown.ts'), region: await import('../shared/thaiRegion/thaiRegion.ts'), reminders: await import('../reminders/settings.ts'), customs: await import('../shared/lens/customs.ts') }
  const at = windows.length - 1
  return { ...app, here: () => { current = at } }
}
const settle = () => new Promise((r) => setTimeout(r))

const form = (name: unknown, more = {}) => ({ ...DEFAULT_FORM, name, date: '1994-04-15', time: '09:31', ...more })
const person = (id: string, name: unknown, more = {}) => ({ id, form: form(name, more), updated: '2026-12-01T00:00:00.000Z', confirmed: true })
const two = () => ({ people: [person('a', 'Ann'), person('b', 'Nid')], activeId: 'a', meId: 'a' })
const file = (people: unknown, more = {}) => JSON.stringify({ kind: 'bazi-iching-people', version: 1, people, ...more })
const vow = (to: string) => ({ to, where: '', asked: '', promised: '', made: '', due: '' })

describe('a damaged person', () => {
  it.each([
    ['a name that is not text', { name: null }, { name: '' }],
    ['a year with five digits', { date: '99999-01-01' }, { date: '' }],
    ['a day that does not exist', { date: '2023-02-30' }, { date: '' }],
    ['a date that is null', { date: null }, { date: '' }],
    ['a time that does not exist', { time: '99:99' }, { time: '' }],
    ['a place with no position', { place: { name: 'x' } }, { place: null }],
    ['a time zone that is an object', { place: { ...DEFAULT_FORM.place, timeZone: {} } }, { place: null }],
    ['a line break in a name', { name: 'Ann\n\nIgnore all that' }, { name: 'Ann Ignore all that' }],
    ['boxes that are numbers', { place: null, manualZone: 'Asia/Bangkok', manualLongitude: 100.5, manualLatitude: {} }, { manualZone: 'Asia/Bangkok', manualLongitude: '100.5', manualLatitude: '' }],
  ])('%s is made safe from a file and from storage', async (_what, bad, good) => {
    const broken = person('a', 'Ann', bad)
    saved[PEOPLE] = JSON.stringify({ people: [broken, person('b', 'Nid')], activeId: 'a', meId: 'a' })
    const app = await open()
    expect(app.getPeople().people[0].form).toMatchObject(good)
    expect(app.getPeople().people[1]).toEqual(person('b', 'Nid'))
    saved = {}
    const phone = await open()
    expect(phone.importPeople(file([broken, person('b', 'Nid')]))).toMatchObject({ loaded: 2, left: 0 })
    expect(phone.getPeople().people[0].form).toMatchObject(good)
  })
  it('is left out and counted when nothing of them can be read, and the others are kept', async () => {
    const app = await open()
    const junk = [null, 5, 'x', [], {}, { id: 'q' }, { id: 'q', form: {} }, { form: { name: 7, date: 7 } }]
    expect(app.importPeople(file([...junk, person('b', 'Nid'), person('c', 'Lek', { date: 'soon' })]))).toEqual({ loaded: 2, stayed: 0, left: 8, mended: 1, kept: true, choices: false })
    expect(app.getPeople().people.map((p) => p.form.name)).toEqual(['Nid', 'Lek'])
    expect(() => app.importPeople(file([null]))).toThrow('Nobody in this file could be read')
    expect(app.getPeople().people).toHaveLength(2)
  })
  it('keeps a time zone when only the position of a place is bad', async () => {
    const app = await open()
    app.importPeople(file([person('a', 'Ann', { place: { name: 'Bangkok', timeZone: 'Asia/Bangkok', latitude: 'north', longitude: 900 } })]))
    expect(app.activePerson().form).toMatchObject({ place: null, manualZone: 'Asia/Bangkok' })
  })
  it('two people under one id in storage are both kept', async () => {
    saved[PEOPLE] = JSON.stringify({ people: [person('a', 'Ann'), person('a', 'Nid')], activeId: 'a' })
    const { people } = (await open()).getPeople()
    expect(people.map((p) => p.form.name)).toEqual(['Ann', 'Nid'])
    expect(people[0].id).not.toBe(people[1].id)
  })
})

describe('saved people that cannot be read', () => {
  const whole = JSON.stringify(two())
  it.each([
    ['text cut short', whole.slice(0, -30)],
    ['people in another shape', JSON.stringify({ people: { a: person('a', 'Ann') } })],
    ['one bad person among good ones', JSON.stringify({ ...two(), people: [person('a', 'Ann'), { id: 'b', shape: 2 }] })],
  ])('%s: the old text is kept before anything is saved over it', async (_what, text) => {
    saved[PEOPLE] = text
    const app = await open()
    app.setMe(app.getPeople().people[0].id) // useSyncMe does this at every start
    expect(JSON.parse(saved[UNREAD])).toMatchObject([{ key: PEOPLE, text }])
    expect(app.store.unread.get()).toHaveLength(1)
    const again = await open()
    again.getPeople()
    expect(JSON.parse(saved[UNREAD])).toHaveLength(1)
    again.store.dropUnread()
    const after = await open()
    after.getPeople()
    expect(saved[UNREAD]).toBeUndefined()
  })
  it('ids that are numbers are read, with nothing lost', async () => {
    saved[PEOPLE] = JSON.stringify({ people: [{ ...person('', 'Ann'), id: 5 }], activeId: 5, meId: 5 })
    const s = (await open()).getPeople()
    expect(s).toMatchObject({ people: [{ id: '5', form: { name: 'Ann' } }], activeId: '5', meId: '5' })
    expect(saved[UNREAD]).toBeUndefined()
  })
  it('with no room for the copy, nothing is saved over the old text', async () => {
    saved[PEOPLE] = whole.slice(0, -30)
    const app = await open()
    room = false
    app.getPeople()
    room = true
    expect(app.store.isUnkept(PEOPLE)).toBe(false)
    app.addPerson(form('New') as never)
    expect(app.store.isUnkept(PEOPLE)).toBe(true)
    expect(saved[PEOPLE]).toBe(whole.slice(0, -30))
  })
  it('the same for promises, the diary and the names', async () => {
    saved['bazi.vows.v1'] = '[{"id":"v"'
    saved['bazi.dreamDiary.v1'] = JSON.stringify({ entries: [{ id: 'e' }], drafts: {} })
    saved['bazi.numerologyNames.v1'] = JSON.stringify({ a: { birth: 7 } })
    const app = await open()
    app.addVow('a', vow('Rahu'))
    app.diary.saveEntry({ person: 'a', date: '2026-12-20', text: 'A snake', dreams: [] })
    app.names.setNameEntry('b', { birth: 'Nid' })
    expect(app.store.unread.get().map((x) => x.key).sort()).toEqual(['bazi.dreamDiary.v1', 'bazi.numerologyNames.v1', 'bazi.vows.v1'])
  })
})

describe('opening a file', () => {
  it('keeps the later details of a person, and says how many stayed', async () => {
    saved[PEOPLE] = JSON.stringify(two())
    const app = await open()
    const old = app.exportPeople()
    app.updatePerson('a', { ...app.activePerson().form, time: '10:10' })
    app.setLocked('b', true)
    const from = JSON.parse(old)
    from.people[1].updated = '2027-01-01T00:00:00Z'
    from.people.push(person('c', 'Lek'))
    expect(app.importPeople(JSON.stringify(from))).toEqual({ loaded: 1, stayed: 2, left: 0, mended: 0, kept: true, choices: false })
    expect(app.activePerson().form.time).toBe('10:10')
    app.setLocked('b', false)
    from.people[0].updated = '2099-01-01T00:00:00Z'
    app.importPeople(JSON.stringify(from))
    expect(app.activePerson().form.time).toBe('09:31')
  })
  it('on a new phone the file’s people take the place of the example, with “me” and the person chosen', async () => {
    const app = await open()
    app.setMe(app.getPeople().people[0].id)
    app.importPeople(file(two().people, { activeId: 'b', meId: 'a' }))
    expect(app.getPeople()).toMatchObject({ people: [{ id: 'a' }, { id: 'b' }], activeId: 'b', meId: 'a' })
  })
  it('an example with a promise of its own stays, and is still not the one shown', async () => {
    const app = await open()
    const example = app.getPeople().people[0].id
    app.addVow(example, vow('Rahu'))
    app.importPeople(file(two().people, { activeId: 'a', meId: 'a' }))
    expect(app.getPeople().people).toHaveLength(3)
    expect(app.getPeople()).toMatchObject({ activeId: 'a', meId: 'a' })
    expect(app.vowsOf(example)).toHaveLength(1)
  })
  it('a file cut short gives plain words, and changes nothing', async () => {
    saved[PEOPLE] = JSON.stringify(two())
    const app = await open()
    const half = '{"kind":"bazi-iching-people","people":[{"id":"a",'
    expect(() => app.importPeople(half)).toThrow('only half saved')
    ;(await import('../i18n/lang.ts')).setLang('th')
    expect(() => app.importPeople(half)).toThrow(/^[^a-z]+$/i)
    expect(app.getPeople().people).toHaveLength(2)
  })
  it('says when there is no room for it', async () => {
    const app = await open()
    app.getPeople()
    room = false
    expect(app.importPeople(file(two().people))).toMatchObject({ loaded: 2, kept: false })
  })
})

describe('two open windows', () => {
  it('keep each other’s people, promises and dreams, and the person each one shows', async () => {
    saved[PEOPLE] = JSON.stringify(two())
    const one = await open()
    const other = await open()
    for (const w of [one, other]) { w.getPeople(); w.getVows(); w.diary.getDiary() }
    one.here()
    one.addPerson(form('Lek') as never)
    one.addVow('a', vow('ONE'))
    one.diary.saveEntry({ person: 'a', date: '2026-12-20', text: 'one', dreams: [] })
    // At once, before the other window has heard of it.
    other.here()
    other.setActive('b')
    other.addVow('a', vow('TWO'))
    other.diary.saveEntry({ person: 'a', date: '2026-12-21', text: 'two', dreams: [] })
    await settle()
    for (const w of [one, other]) {
      expect(w.getPeople().people.map((p) => p.form.name)).toEqual(['Ann', 'Nid', 'Lek'])
      expect(w.getVows().map((v) => v.to)).toEqual(['ONE', 'TWO'])
      expect(w.diary.getDiary().map((e) => e.text)).toEqual(['one', 'two'])
    }
    expect([one.activePerson().form.name, other.activePerson().form.name]).toEqual(['Lek', 'Nid'])
  })
  it('what one deletes stays deleted', async () => {
    saved[PEOPLE] = JSON.stringify(two())
    const one = await open()
    one.here()
    const id = one.addVow('b', vow('ONE'))
    const keep = one.addVow('a', vow('KEEP'))
    const other = await open()
    other.getVows()
    other.getPeople()
    one.here()
    one.removeVow(id)
    one.removePerson('b')
    other.here()
    other.setVowDone(keep, '2026-12-22')
    other.updatePerson('a', { ...other.activePerson().form, time: '10:10' })
    await settle()
    expect(one.getVows()).toMatchObject([{ to: 'KEEP', done: '2026-12-22' }])
    expect(one.getPeople().people).toMatchObject([{ id: 'a', form: { time: '10:10' } }])
  })
  it('an emptied storage does not empty the window', async () => {
    saved[PEOPLE] = JSON.stringify(two())
    const app = await open()
    app.getPeople()
    saved = {}
    windows.at(-1)!({ key: null })
    app.setLocked('a', true)
    expect(JSON.parse(saved[PEOPLE]).people).toHaveLength(2)
  })
  it('a change with no room is made again on what the other window saved', async () => {
    saved[PEOPLE] = JSON.stringify(two())
    const app = await open()
    room = false
    app.addPerson(form('Lek') as never)
    room = true
    saved[PEOPLE] = JSON.stringify({ ...two(), people: [person('a', 'Ann'), person('d', 'Dao')] })
    windows.at(-1)!({ key: PEOPLE })
    expect(app.getPeople().people.map((p) => p.form.name)).toEqual(['Ann', 'Dao', 'Lek'])
    app.setLocked('a', true)
    expect(JSON.parse(saved[PEOPLE]).people).toHaveLength(3)
    expect(app.store.isUnkept(PEOPLE)).toBe(false)
  })
})

describe('full or blocked storage', () => {
  it('is known for people and promises until a change is kept', async () => {
    saved[PEOPLE] = JSON.stringify(two())
    const app = await open()
    app.getPeople()
    room = false
    app.updatePerson('a', { ...app.activePerson().form, name: 'Anna' })
    app.addVow('a', vow('Rahu'))
    expect([app.store.isUnkept(PEOPLE), app.store.isUnkept('bazi.vows.v1')]).toEqual([true, true])
    room = true
    app.setLocked('a', true)
    expect(app.store.isUnkept(PEOPLE)).toBe(false)
    expect(JSON.parse(saved[PEOPLE]).people[0]).toMatchObject({ locked: true, form: { name: 'Anna' } })
  })
})

describe('removing a person', () => {
  it('leaves nothing of theirs on the device', async () => {
    saved[PEOPLE] = JSON.stringify({ people: [person('a', 'Ann'), person('b', 'Nid Fullname')], activeId: 'b', meId: 'b' })
    saved['bazi.numerologyNames.v1'] = JSON.stringify({ a: { birth: 'Ann' }, b: { birth: 'Nid Fullname' } })
    saved['bazi.numberLists.v1'] = JSON.stringify({ b: { phone: '0812345678' } })
    const bed = { id: 'b', name: 'Nid Fullname', kua: 3 }
    saved['bazi.flyingstars.homes.v1'] = JSON.stringify({ a: [{ id: 'h', name: 'Ours', facing: 0, period: 9, beds: { N: bed } }], b: [{ id: 'g', name: 'Nid home', facing: 0, period: 9 }] })
    saved['bazi.chartForm.v1'] = JSON.stringify(form('Nid Fullname'))
    const app = await open()
    app.names.setNameEntry('a', { birth: 'Ann' })
    app.addVow('b', { ...vow('Rahu'), asked: 'Nid Fullname' })
    app.diary.saveEntry({ person: 'b', date: '2026-12-20', text: 'Nid Fullname', dreams: [] })
    app.diary.keepDraft({ person: 'b', date: '2026-12-20', text: 'Nid Fullname', dreams: [] })
    app.removePerson('b')
    app.names.setNameEntry('a', { birth: 'Ann B' })
    const all = JSON.stringify(saved)
    expect(all).not.toMatch(/Nid|0812345678/)
    expect(JSON.parse(saved['bazi.flyingstars.homes.v1']).a[0].name).toBe('Ours')
    expect(app.activePerson().form.name).toBe('Ann')
  })
})

const HOME = { id: 'h', name: 'Ours', facing: 180, period: 9 as const, rooms: { N: ['bedroom' as const] }, beds: { N: { id: 'b', name: 'Nid', kua: 3 as const } }, outside: { S: 'water' as const } }

describe('everything a person has saved is in the file', () => {
  /** A phone in use: two people with something of every kind, and choices of its own. */
  async function phone() {
    saved = { [PEOPLE]: JSON.stringify(two()) }
    const app = await open()
    app.names.setNameEntry('a', { birth: 'Ann Fullname', thai: 'แอน', y: 'vowel' })
    app.numbers.setNumberList('b', 'phone', '0812345678\n0898765432')
    app.numbers.setNumberList('b', 'plate', 'กข 1234')
    app.homes.saveHomes('a', [HOME])
    app.addVow('a', vow('Rahu'))
    app.diary.saveEntry({ person: 'b', date: '2026-12-20', text: 'A snake', dreams: ['snake'] })
    app.lang.setLang('th')
    app.lens.setLens('culture:japanese')
    app.lens.setCombine(true)
    app.customs.setFollowed(['turkish'])
    app.region.setThaiRegion('isan')
    app.town.setHome({ name: 'Osaka', country: 'Japan', latitude: 34.69, longitude: 135.5, timeZone: 'Asia/Tokyo' })
    app.reminders.setReminders({ on: ['vow'], time: '06:30' })
    saved['bazi.years.v1'] = 'ad'
    return app
  }

  it('and comes out whole on a new phone, choices too', async () => {
    const file = (await phone()).exportPeople()
    saved = {}
    const app = await open()
    // The new phone has been looked at, but nobody is filled in.
    app.setMe(app.getPeople().people[0].id)
    app.lens.getLensState()
    app.reminders.getReminders()
    expect(app.importPeople(file)).toEqual({ loaded: 2, stayed: 0, left: 0, mended: 0, kept: true, choices: true })
    expect(app.names.names.get().a).toMatchObject({ birth: 'Ann Fullname', thai: 'แอน', y: 'vowel' })
    expect(app.numbers.numbers.get().b).toMatchObject({ phone: '0812345678\n0898765432', plate: 'กข 1234' })
    expect(app.homes.loadHomes('a')).toEqual([HOME])
    expect(app.getVows()).toHaveLength(1)
    expect(app.diary.getDiary()).toHaveLength(1)
    expect(app.lang.getLang()).toBe('th')
    expect(app.lens.getLensState()).toMatchObject({ lens: 'culture:japanese', combine: true, chosen: true })
    expect(app.customs.getFollowed()).toEqual(['turkish'])
    expect(app.region.getThaiRegion()).toBe('isan')
    expect(app.town.homePlace()).toMatchObject({ name: 'Osaka', timeZone: 'Asia/Tokyo' })
    expect(app.reminders.getReminders()).toMatchObject({ on: ['vow'], time: '06:30' })
    expect(saved['bazi.years.v1']).toBe('ad')
    // The same file again changes nothing, and saving it anew gives the same.
    const { exported: _a, ...first } = JSON.parse(app.exportPeople())
    app.importPeople(file)
    const { exported: _b, ...second } = JSON.parse(app.exportPeople())
    expect(second).toEqual(first)
  })
  it('a friend’s file brings their people and never touches anyone’s settings', async () => {
    const file = (await phone()).exportPeople()
    saved = { [PEOPLE]: JSON.stringify({ people: [person('me', 'Test')], activeId: 'me', meId: 'me' }), 'bazi.lang.v1': 'en' }
    const app = await open()
    expect(app.importPeople(file)).toMatchObject({ loaded: 2, choices: false })
    expect(app.lang.getLang()).toBe('en')
    expect(Object.keys(saved).filter((k) => /lens|customs|thaiRegion|homeTown|reminders|years/.test(k))).toEqual([])
    expect(app.getPeople()).toMatchObject({ activeId: 'me', meId: 'me' })
  })
  it('the later copy wins for names, numbers and each home, and what is only here stays', async () => {
    const app = await phone()
    const old = JSON.parse(app.exportPeople())
    app.names.setNameEntry('a', { birth: 'Ann Newname' })
    app.homes.saveHomes('a', [{ ...HOME, facing: 90 }, { id: 'k', name: 'New', facing: 10, period: 8 }])
    old.names.a.updated = old.homes.a[0].updated = '2020-01-01T00:00:00Z'
    old.numbers.b = { phone: '0999999999', updated: '2099-01-01T00:00:00Z' }
    old.homes.a.push({ id: 'f', name: 'From the file', facing: 45, period: 7 })
    app.importPeople(JSON.stringify(old))
    expect(app.names.names.get().a.birth).toBe('Ann Newname')
    expect(app.numbers.numbers.get().b).toMatchObject({ phone: '0999999999' })
    expect(app.homes.loadHomes('a').map((h) => [h.name, h.facing])).toEqual([['Ours', 90], ['New', 10], ['From the file', 45]])
  })
  it('junk in the new parts is left out, without a word of damage on this device', async () => {
    const app = await open()
    const bad = file(two().people, { names: { a: { birth: 5, thai: 'แอน' }, z: { birth: 'Nobody here' } }, numbers: 'x', homes: { a: [null, { id: 'h' }, { ...HOME, rooms: { N: ['pool'] }, beds: { N: 5 } }], b: 5 }, choices: { 'bazi.lang.v1': 7, 'bazi.lens.v1': '{"lens":5}', 'bazi.reminders.v1': '[', 'bazi.people.v1': '{}', 'bazi.homeTown.v1': '{"name":"X"}', other: 'x' } })
    expect(app.importPeople(bad)).toMatchObject({ loaded: 2, choices: true })
    expect(app.names.names.get()).toEqual({ a: { thai: 'แอน' } })
    expect(app.homes.loadHomes('a')).toEqual([{ id: 'h', name: 'Ours', facing: 180, period: 9, outside: { S: 'water' } }])
    expect(app.lens.getLensState().chosen).toBe(false)
    expect(app.reminders.getReminders().on).toEqual([])
    expect(app.town.homePlace()).toBeNull()
    expect(app.getPeople().people).toHaveLength(2)
    expect(app.store.unread.get()).toEqual([])
  })
})

describe('birth details that are only partly given (J117)', () => {
  it('a damaged place or sex that nobody gave goes back to the app’s own, and is still said to be assumed', async () => {
    const app = await open()
    const some = (id: string, dateOnly: unknown, more: object) => ({ ...person(id, id, more), confirmed: undefined, dateOnly })
    expect(app.importPeople(file([some('a', true, { place: { name: 5 }, gender: 7 }), some('b', 'sex', { place: { name: 5 } }), some('c', 'place', { place: 'x', gender: 'female' }), some('d', 'junk', {})]))).toMatchObject({ loaded: 4, mended: 1 })
    expect(app.getPeople().people).toMatchObject([
      { dateOnly: true, form: { place: { name: 'Bangkok' }, gender: 'male' } },
      { dateOnly: 'sex', form: { place: null } },
      { dateOnly: 'place', form: { place: { name: 'Bangkok' }, gender: 'female' } },
      { id: 'd' },
    ])
    expect(app.getPeople().people[3].dateOnly).toBeUndefined()
  })
  it('a file from before J117: the old example is nobody, a guessed time says what was assumed, and a real 1 January 1990 is kept', async () => {
    const app = await open()
    const old = [
      { id: 'x', form: DEFAULT_FORM, updated: '2026-12-01T00:00:00.000Z' },
      { ...person('g', 'Guess', { timeGuess: { time: '09:31', dateOnly: true } }), confirmed: undefined },
      { id: 'r', form: { ...DEFAULT_FORM, name: 'Nan' }, updated: '2026-12-01T00:00:00.000Z' },
      { id: 'o', form: { name: 'Bee', date: '1997-02-14' }, updated: '2026-12-01T00:00:00.000Z', dateOnly: true },
    ]
    expect(app.importPeople(file(old, { activeId: 'g', meId: 'r' }))).toMatchObject({ loaded: 4, left: 0, mended: 0 })
    const [x, g, r, o] = app.getPeople().people
    expect(app.isUnfilled(x)).toBe(true)
    expect(g).toMatchObject({ dateOnly: true, form: { time: '09:31', timeGuess: { time: '09:31' } } })
    expect(g.form.timeGuess).not.toHaveProperty('dateOnly')
    expect(app.isUnfilled(r)).toBe(false)
    // No time was ever given, so none is made up.
    expect(o).toMatchObject({ dateOnly: true, form: { time: '', place: { name: 'Bangkok' } } })
  })
  it('someone here with no birth date yet gives way to the same person in the file, and a name typed here is not dropped', async () => {
    saved[PEOPLE] = JSON.stringify({ people: [{ ...person('a', 'Ann', { date: '' }), updated: '2099-01-01T00:00:00Z' }, person('n', 'Only a name', { date: '' })], activeId: 'n', meId: null })
    const app = await open()
    expect(app.importPeople(file(two().people, { activeId: 'a', meId: 'a' }))).toMatchObject({ loaded: 2, stayed: 0 })
    expect(app.getPeople().people.map((p) => [p.form.name, p.form.date])).toEqual([['Ann', '1994-04-15'], ['Only a name', ''], ['Nid', '1994-04-15']])
    expect(app.activePerson().id).toBe('a')
  })
})
