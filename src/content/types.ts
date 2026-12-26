/*
 * Shape of the content in portfolio.ts.
 * An image is a file name in src/content/assets, or a full https URL.
 */

interface Site {
  /** Name of the "operating system". */
  name: string
  /** Address of the live site, without a slash at the end. Link previews need it. */
  url: string
  /** Browser tab title. */
  pageTitle: string
  description: string
  ogDescription: string
  /** Describes public/og.jpg, the picture in link previews. */
  ogImageAlt: string
  /** First notification of a visit. */
  welcome: { title: string; text: string }
}

interface Profile {
  name: string
  title: string
  tagline: string[]
  location: string
  /** Photo file name. null shows a view of the Giza pyramids. */
  portrait: string | null
  intro: string
  bio: string
  expertise: { title: string; text: string }[]
  /** Home screen card on phones. */
  mobile: { greeting: string; intro: string }
  /** The name before the @ in the terminal prompt. */
  terminalUser: string
}

interface Contact {
  email: string
  blurb: string
  /** Optional. Leave out to hide every LinkedIn row. */
  linkedin?: { label: string; url: string }
  /** Optional. Leave out to hide every GitHub row. note (optional) sits under the repository list. */
  github?: { user: string; url: string; note?: string }
}

interface Resume {
  /**
   * Optional. The CV itself: a path to a file in public/ ('/cv/My_CV.pdf'),
   * or a full https URL to a copy hosted elsewhere. null hides Open and Download.
   */
  file?: string | null
  /** Optional. One image per page, for reading on screen. */
  pages?: string[]
  /** Optional. File name the visitor gets from a local file. Defaults to its own name. */
  downloadName?: string
  /** Optional. Description of the page images for screen readers. */
  alt?: string
}

export interface Project {
  /** Unique, used in links between apps and in the terminal. */
  id: string
  name: string
  category: string
  status: string
  featured: boolean
  /** Optional. Image file name. Missing shows a placeholder. */
  cover?: string
  coverAlt: string
  summary: string
  problem: string
  idea: string
  features: string[]
  responsibilities: string[]
  tech: string[]
  /** Request and data path, first step to last. */
  architecture: { name: string; role: string }[]
  /** src is an image file name. An empty list hides the section. */
  screenshots: { src: string; alt: string }[]
  /** Optional. */
  github?: string
  /** Optional. */
  demo?: string
}

export interface CareerRecord {
  /** Unique. */
  id: string
  kind: 'Employment' | 'Education' | 'Award'
  organisation: string
  role: string
  type: string
  /** YYYY-MM. */
  start: string
  /** Optional. YYYY-MM. A missing end means the record is current. */
  end?: string
  duties: string[]
  /** Optional. */
  achievement?: string
  tech: string[]
}

interface SkillGroup {
  name: string
  skills: string[]
  /** Optional. 'small' takes one column of the type case instead of two. */
  size?: 'small'
}

export interface Portfolio {
  site: Site
  profile: Profile
  contact: Contact
  /** null when there is no CV to show. */
  resume: Resume | null
  projects: Project[]
  career: CareerRecord[]
  skillGroups: SkillGroup[]
  /** Optional. The skill picked when Skills opens. Defaults to the first one. */
  featuredSkill?: string
  recycleBin: { name: string; reason: string }[]
}
