import { site } from '../content'
import about from '../assets/icons/about.svg'
import bin from '../assets/icons/bin.svg'
import contact from '../assets/icons/contact.svg'
import experience from '../assets/icons/experience.svg'
import github from '../assets/icons/github.svg'
import projects from '../assets/icons/projects.svg'
import resume from '../assets/icons/resume.svg'
import settings from '../assets/icons/settings.svg'
import skills from '../assets/icons/skills.svg'
import terminal from '../assets/icons/terminal.svg'

export type AppId =
  | 'about' | 'projects' | 'experience' | 'skills' | 'terminal'
  | 'github' | 'contact' | 'resume' | 'settings' | 'bin'

export interface AppMeta {
  id: AppId
  /** File-style name used on the desktop and taskbar. */
  name: string
  /** Short name for phones. */
  short: string
  windowTitle: string
  icon: string
  size: { w: number; h: number }
}

export const apps: AppMeta[] = [
  { id: 'about', name: 'About.exe', short: 'About', windowTitle: `About.exe — Welcome to ${site.name}`, icon: about, size: { w: 850, h: 578 } },
  { id: 'projects', name: 'Projects.app', short: 'Projects', windowTitle: 'Projects.app', icon: projects, size: { w: 860, h: 620 } },
  { id: 'experience', name: 'Experience.app', short: 'Experience', windowTitle: 'Experience.app — Personnel records', icon: experience, size: { w: 880, h: 620 } },
  { id: 'skills', name: 'Skills.app', short: 'Skills', windowTitle: 'Skills.app — Type case', icon: skills, size: { w: 940, h: 672 } },
  { id: 'terminal', name: 'Terminal', short: 'Terminal', windowTitle: `Terminal — ${site.name}`, icon: terminal, size: { w: 660, h: 440 } },
  { id: 'github', name: 'GitHub', short: 'GitHub', windowTitle: 'GitHub — Open-source shelf', icon: github, size: { w: 720, h: 520 } },
  { id: 'contact', name: 'Contact.app', short: 'Contact', windowTitle: 'Contact.app — New message', icon: contact, size: { w: 820, h: 580 } },
  { id: 'resume', name: 'Resume.pdf', short: 'Resume', windowTitle: 'Resume.pdf', icon: resume, size: { w: 740, h: 700 } },
  { id: 'settings', name: 'Settings.app', short: 'Settings', windowTitle: 'Settings.app', icon: settings, size: { w: 680, h: 650 } },
  { id: 'bin', name: 'Recycle Bin', short: 'Bin', windowTitle: 'Recycle Bin', icon: bin, size: { w: 560, h: 420 } },
]

export const appById = Object.fromEntries(apps.map((a) => [a.id, a])) as Record<AppId, AppMeta>
export const isAppId = (value: string): value is AppId =>
  Object.hasOwn(appById, value)
