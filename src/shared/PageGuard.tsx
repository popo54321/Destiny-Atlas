// Catches a crash inside one tab, so the rest of the app stays on screen and the
// person sees what went wrong instead of a blank page.
import { Component, type ReactNode } from 'react'
import { isMissingFileError, repairIfMissing } from '../install/missingFile.ts'
import { pick } from '../i18n/lang.ts'
import { KEYS, remove, type StorageKey } from '../core/store/index.ts'
import { PAGE_GUARD_WORDS as W } from './pageGuardWords.ts'

/** The saved choices of how each page looks, by tab: one of them may be what it stumbles over. Never people or what they wrote. */
const VIEW_KEYS: Record<string, readonly StorageKey[]> = {
  home: [KEYS.today, KEYS.homeArt, KEYS.birthWeekday],
  today: [KEYS.today],
  read: [KEYS.group, KEYS.system, KEYS.groupOpen, KEYS.readingMode, KEYS.vedicStyle, KEYS.westernHouses],
  year: [KEYS.yearAhead],
  match: [KEYS.match],
  gooddays: [KEYS.goodDaysArt],
  calendar: [
    KEYS.calendarView, KEYS.calendarArt, KEYS.today, KEYS.calendarSettings, KEYS.thaiCalendar, KEYS.westernCalendar, KEYS.ninestarCalendar, KEYS.sukuyoCalendar,
    KEYS.burmeseCalendar, KEYS.tibetanCalendar, KEYS.javaBaliCalendar, KEYS.sajuCalendar, KEYS.numerologyCalendar, KEYS.flyingstarsCalendar, KEYS.ziweiCalendar,
    KEYS.vedicCalendar, KEYS.vedicCalendarPlace,
  ],
  export: [KEYS.calendarExport, KEYS.today],
  chants: [KEYS.chantSize],
  learn: [KEYS.learn],
}

interface Props {
  page: string
  children: ReactNode
}
interface State {
  error: Error | null
  copied: boolean
}

export default class PageGuard extends Component<Props, State> {
  state: State = { error: null, copied: false }

  static getDerivedStateFromError(error: Error): Partial<State> {
    return { error }
  }

  componentDidCatch(error: Error, info: { componentStack?: string | null }) {
    console.error(`Page "${this.props.page}" crashed`, error, info.componentStack)
    // A part of the app that failed to load (an update half-arrived): fetch good files instead of showing the error.
    repairIfMissing(error)
  }

  private details(): string {
    const e = this.state.error
    return [`Page: ${this.props.page}`, `Error: ${e?.message ?? ''}`, e?.stack?.split('\n').slice(0, 6).join('\n') ?? ''].join('\n')
  }

  private copy = () => {
    navigator.clipboard?.writeText(this.details()).then(
      () => this.setState({ copied: true }),
      () => {},
    )
  }

  private resetView = () => {
    for (const k of VIEW_KEYS[this.props.page] ?? []) remove(k)
    this.setState({ error: null, copied: false })
  }

  render() {
    if (!this.state.error) return this.props.children
    // A page's file that didn't load: React keeps the failure until the app itself reloads.
    if (isMissingFileError(this.state.error))
      return (
        <div className="card error page-guard" role="alert">
          <h2>{pick(W).notLoaded}</h2>
          <p>{pick(W).connectAndTry}</p>
          <div className="page-guard-actions">
            <button onClick={() => location.reload()}>{pick(W).tryAgain}</button>
          </div>
        </div>
      )
    return (
      <div className="card error page-guard" role="alert">
        <h2>{pick(W).pageError}</h2>
        <p>
          {pick(W).theOtherTabsStill}
        </p>
        <p className="small muted">{this.state.error.message}</p>
        <div className="page-guard-actions">
          <button onClick={() => this.setState({ error: null, copied: false })}>{pick(W).tryAgain}</button>
          <button onClick={this.resetView}>{pick(W).resetThisPageS}</button>
          <button onClick={this.copy}>{this.state.copied ? pick(W).copied : pick(W).copyTheError}</button>
        </div>
      </div>
    )
  }
}
