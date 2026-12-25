import { Component, type ReactNode } from 'react'

interface Props {
  children: ReactNode
  /** Called instead of a plain re-render when the app's code never arrived. */
  onLoadError: () => void
}

/** Keeps one broken app from taking the rest of the system down. */
export default class ErrorBoundary extends Component<Props, { error: Error | null }> {
  state = { error: null as Error | null }

  static getDerivedStateFromError(error: Error) {
    return { error }
  }

  retry = () => {
    if (this.state.error?.name === 'LoadError') this.props.onLoadError()
    else this.setState({ error: null })
  }

  render() {
    if (!this.state.error) return this.props.children
    return (
      <div role="alert" className="scroll h-full overflow-auto p-6">
        <h3 className="headline m-0 text-head">This app stopped working</h3>
        <p className="mt-2 mb-4">Something went wrong while showing it. The rest of the system is fine.</p>
        <button type="button" className="key key-primary" onClick={this.retry}>
          Try again
        </button>
      </div>
    )
  }
}
