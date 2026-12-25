import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { profile, site } from '../content'
import { complete, host, runCommand, welcome, type Line } from '../lib/terminal'
import { usePreferences } from '../store/preferences'
import { useWindows } from '../store/windows'

const pyramid = String.raw`
          /\        .-.
         /  \      (   )
        /____\      '-'
       /   |  \
      /__|____|\
     /  |   |   \
    /_|___|___|__\
   ~~~~~~~~~~~~~~~~~~
     ~~~~ nile ~~~~`.slice(1)

const Prompt = () => (
  <span className="shrink-0">
    <span className="text-[#a5d88f]">{profile.terminalUser}@{host}</span>
    <span className="text-screen-ink">:~$</span>&nbsp;
  </span>
)

function Neofetch() {
  const { theme, accent } = usePreferences()
  const facts = [
    ['OS', site.name],
    ['User', profile.name],
    ['Role', profile.title],
    ['Host', profile.location],
    ['Shell', 'client-side, sandboxed'],
    ['Theme', `${theme}, ${accent}`],
    ['Built with', 'React, TypeScript, Vite'],
  ]
  return (
    <div className="flex flex-wrap gap-x-8 gap-y-2 py-1">
      <pre className="m-0 font-mono text-caption leading-tight text-gold" aria-hidden="true">{pyramid}</pre>
      <div>
        {facts.map(([k, v]) => (
          <div key={k}><span className="text-gold">{k}</span>: {v}</div>
        ))}
      </div>
    </div>
  )
}

function Output({ line }: { line: Line }) {
  switch (line.kind) {
    case 'input':
      return <div className="mt-2 flex"><Prompt /><span className="break-all">{line.text}</span></div>
    case 'row':
      return (
        <div className="grid gap-x-4 pl-3 @md:grid-cols-[150px_1fr]">
          <span className="text-gold">{line.key}</span>
          <span className="pl-3 @md:pl-0">{line.text}</span>
        </div>
      )
    case 'link':
      return <div className="pl-3"><a href={line.url} target="_blank" rel="noreferrer" className="text-[#d3bfe2] underline underline-offset-4">{line.text}</a></div>
    case 'heading':
      return <div className="font-medium text-gold">{line.text}</div>
    case 'error':
      return <div className="pl-3 text-[#f3a08d]">{line.text}</div>
    case 'neofetch':
      return <Neofetch />
    default:
      return <div className="pl-3">{line.text}</div>
  }
}

export default function Terminal() {
  const [lines, setLines] = useState<Line[]>(welcome)
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [cursor, setCursor] = useState(0)
  const field = useRef<HTMLInputElement>(null)
  const screen = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Not when this window is already behind another: focusing would raise it again.
    if (!field.current?.closest('[data-active="false"]')) field.current?.focus({ preventScroll: true })
  }, [])
  useEffect(() => {
    if (screen.current) screen.current.scrollTop = screen.current.scrollHeight
  }, [lines])

  const submit = () => {
    const { theme, set } = usePreferences.getState()
    const result = runCommand(input, { theme })
    if (result.theme) set({ theme: result.theme })
    setLines(result.clear ? [] : [...lines, { kind: 'input', text: input }, ...result.lines])
    if (input.trim()) {
      setHistory([...history, input])
      setCursor(history.length + 1)
    }
    setInput('')
    if (result.open) useWindows.getState().open(result.open)
  }
  const recall = (step: number) => {
    const next = Math.max(0, Math.min(cursor + step, history.length))
    setCursor(next)
    setInput(history[next] ?? '')
  }
  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') submit()
    else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault()
      recall(e.key === 'ArrowUp' ? -1 : 1)
    } else if (e.key === 'Tab' && !e.shiftKey && input) {
      // An empty prompt lets Tab move on, so keyboard users are never trapped.
      e.preventDefault()
      setInput(complete(input))
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault()
      setLines([])
    }
  }

  return (
    <div
      ref={screen}
      onClick={() => {
        if (!window.getSelection()?.toString()) field.current?.focus()
      }}
      className="scroll h-full overflow-auto bg-screen p-4 font-mono text-ui leading-[1.55] text-screen-ink"
    >
      <div aria-live="polite">{lines.map((line, i) => <Output key={i} line={line} />)}</div>
      <div className="mt-2 flex items-center">
        <Prompt />
        <input
          ref={field}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          aria-label="Terminal command"
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          className="min-w-0 flex-1 border-0 bg-transparent p-0 font-mono text-base text-screen-ink caret-gold outline-none!"
        />
      </div>
    </div>
  )
}
