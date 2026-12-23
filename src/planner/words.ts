// English words for "Your month in plain words" and "Print my year" (ROADMAP J15). Thai: words.th.ts.
import type { PlannerWords } from './words.types.ts'
import { TH } from './words.th.ts'
import { MONTHS_EN, SHORT_DAYS_EN } from '../i18n/dates.ts'
import { yearIn } from '../i18n/years.ts'

const EN: PlannerWords = {
  tip: {
    建: 'Start plans, apply for things and meet senior people. Don’t dig or break ground.',
    除: 'Clear clutter, pay off debts and finish old jobs. Don’t lend money or marry today.',
    满: 'Stock up, save and make offerings. Don’t take up a new post or go to court.',
    平: 'Fine for repairs and routine work. Keep big openings for another day.',
    定: 'Sign contracts, settle deals and hire people. Skip lawsuits and long trips.',
    执: 'Firm up plans, build and plant. Don’t move house or open a shop.',
    破: 'Only for breaking up the old. Put off weddings, moves, contracts and openings.',
    危: 'Work quietly and carefully. Stay off heights and boats, and take no risky bets.',
    成: 'Good for almost anything: a wedding, a move, opening a business, starting school. Stay out of court.',
    收: 'Collect money you are owed, buy and store things. Don’t start medical treatment.',
    开: 'Open, launch, start a job or a course, move in. A good day to begin.',
    闭: 'Rest, save and wrap things up. Don’t open anything, travel or start treatment.',
  },
  brings: (w) => `Theme of the day: ${w}`,
  you: { good: 'Good for you', bad: 'Needs care' },
  clash: { day: 'Clashes with your birth day', year: 'Clashes with your birth year' },
  friend: { day: 'Gets on with your birth day', year: 'Gets on with your birth year' },
  direction: (d) => `Lucky direction: ${d}`,
  wear: 'Wear:',
  together: 'All traditions:',
  viewPlain: 'For you, in plain words',
  viewArts: 'Each art’s calendar',
  title: (m, y) => `Your month: ${m} ${yearIn(y, 'en')}`,
  noPerson: 'The dots are the same for everyone. A month of your own needs your birth details first.',
  enterBirthDetails: 'Enter birth details',
  prevMonth: 'Previous month',
  nextMonth: 'Next month',
  thisMonth: 'This month',
  best: 'Best days this month',
  noBest: 'No day this month is good for you without a clash or a no-new-starts day. Pick from the green days above.',
  key: 'Green: good for you. Red: needs care. “Clashes” marks a day at odds with your birth year or birth day: go easy and leave big decisions for another day.',
  howTitle: 'Where this comes from',
  how: [
    'The kind of day and its tip come from the twelve day officers of the Chinese almanac (建除十二神).',
    'The theme of the day comes from comparing the day with your own element (十神, the Ten Gods).',
    'A day is good for you or needs care by whether it brings the elements that help you (用神).',
    'Clashes and friendly days compare the day with the animal of your birth year and your birth day (六冲, 六合, 三合).',
    'The lucky direction is where the almanac puts the god of joy that day (喜神), and the colours are your Chinese colours for the day.',
  ],
  printButton: 'Print my year',
  printHelp: 'One page for the whole year to print or save as a PDF: the year at a glance, how to use your elements, and every month day by day.',
  printHelpShort: 'The year at a glance on one page, to print or save as a PDF.',
  printNow: 'Print or save as PDF',
  back: 'Back to Year ahead',
  preparing: (d, a) => `Working out the months: ${d} of ${a}…`,
  printTitle: (n) => `${n}’s year`,
  printFor: (f, t, b) => `${f} to ${t} · born ${b}`,
  printHowTo: 'In the print window, choose “Save as PDF” as the printer to keep a file. Landscape pages fit the month grids best.',
  yearAtAGlance: 'The year at a glance',
  monthOutlook: 'The month for you, all traditions together:',
  months: MONTHS_EN,
  weekdays: SHORT_DAYS_EN,
}

export const PLANNER_WORDS = { en: EN, th: TH }
