export interface Project {
  name: string
  description: string
  url: string
}

// The projects on the homepage, in the order they're shown.
export const projects: Project[] = [
  {
    name: 'Growth',
    description: 'A tabletop RPG. Make and track characters, read the rules, and run a game.',
    url: 'https://growth.findict.net',
  },
]
