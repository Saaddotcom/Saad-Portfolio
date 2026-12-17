import { Component } from 'react'

export default class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    console.error('Portfolio rendering error:', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="app-error" role="alert">
          <div className="app-error-card">
            <p className="app-error-index">Unexpected render error</p>
            <h1>Something went wrong</h1>
            <p>
              Something broke while rendering this page. Reload to try again, or return home.
            </p>
            <div className="app-error-actions">
              <button
                type="button"
                className="btn btn-primary btn-small"
                onClick={() => window.location.reload()}
              >
                Reload page
              </button>
              <a className="btn btn-ghost btn-small" href="/">
                Back to home
              </a>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
