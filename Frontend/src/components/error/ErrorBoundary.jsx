import React, { Component } from 'react';
import { logNetworkError } from '../utils/errorLogger';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    // Log error with network context if available
    logNetworkError(error, 'ReactErrorBoundary');
    
    this.setState({
      errorInfo: errorInfo
    });
  }

  render() {
    if (this.state.hasError) {
      const errorCode = this.state.error?.status ? `Error ${this.state.error.status}: ` : '';
      const errorMessage = this.state.error?.message || 'Something went wrong';
      
      return (
        <div className="error-boundary" style={{
          padding: '2rem',
          textAlign: 'center',
          backgroundColor: '#f8d7da',
          color: '#721c24',
          borderRadius: '0.5rem',
          margin: '1rem'
        }}>
          <h2>Application Error</h2>
          <div className="error-details">
            <p><strong>{errorCode}{errorMessage}</strong></p>
            {this.state.errorInfo && (
              <details className="error-stack" style={{ marginTop: '1rem' }}>
                <summary>Error Details</summary>
                <pre style={{ 
                  textAlign: 'left',
                  backgroundColor: '#f1f1f1',
                  padding: '1rem',
                  borderRadius: '0.25rem',
                  overflow: 'auto'
                }}>
                  {this.state.errorInfo.componentStack}
                </pre>
              </details>
            )}
            <button 
              onClick={() => window.location.reload()} 
              className="reload-button"
              style={{
                marginTop: '1rem',
                padding: '0.5rem 1rem',
                backgroundColor: '#0d6efd',
                color: 'white',
                border: 'none',
                borderRadius: '0.25rem',
                cursor: 'pointer'
              }}
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;