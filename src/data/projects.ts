export interface Project {
  name: string
  description: string
  url: string
}

// The projects on the homepage, in the order they're shown.
export const projects: Project[] = [
  {
    name: 'SSR Grand Prix Classics',
    description: 'Seasons, race results and drivers of the SemiSlickRacing Grand Prix Classics.',
    url: 'https://ssr.findict.net',
  },
  {
    name: 'Growth',
    description: 'A tabletop RPG. Make and track characters, read the rules, and run a game.',
    url: 'https://growth.findict.net',
  },
  {
    name: 'Blood on the Clocktower',
    description: 'A site for Blood on the Clocktower, the social deduction game.',
    url: 'https://botc.findict.net',
  },
  {
    name: 'Scoring',
    description: 'A scoring app for various board and card games.',
    url: 'https://scoring.findict.net',
  },
]
