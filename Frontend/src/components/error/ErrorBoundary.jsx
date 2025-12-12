import React, { Component } from 'react';
import { logNetworkError } from '../../utils/errorLogger';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    console.log('🔴 ErrorBoundary caught error:', error.message);
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.log('📝 Logging error details:');
    console.log('- Error:', error);
    console.log('- Error Info:', errorInfo);
    
    // Log with your errorLogger
    logNetworkError(error, 'ReactErrorBoundary');
    
    this.setState({
      errorInfo: errorInfo
    });
  }

  render() {
    console.log('🔄 ErrorBoundary rendering, hasError:', this.state.hasError);
    
    if (this.state.hasError) {
      const errorCode = this.state.error?.status ? `[Error ${this.state.error.status}] ` : '';
      const errorMessage = this.state.error?.message || 'Something went wrong';
      
      return (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 999999,
          padding: '20px'
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '40px',
            maxWidth: '600px',
            width: '100%',
            boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
            overflow: 'auto',
            maxHeight: '90vh'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: '24px',
              color: '#d32f2f'
            }}>
              <span style={{ fontSize: '32px', marginRight: '12px' }}>⚠️</span>
              <h1 style={{ margin: 0, fontSize: '24px' }}>Application Error</h1>
            </div>
            
            <div style={{
              backgroundColor: '#fff5f5',
              borderLeft: '4px solid #d32f2f',
              padding: '16px',
              marginBottom: '24px',
              borderRadius: '0 4px 4px 0'
            }}>
              <p style={{ margin: 0, fontWeight: 'bold', fontSize: '18px' }}>
                {errorCode}{errorMessage}
              </p>
              {this.state.error?.status && (
                <p style={{ margin: '8px 0 0 0', color: '#666' }}>
                  HTTP Status: {this.state.error.status} {this.state.error.statusText || ''}
                </p>
              )}
            </div>
            
            {this.state.errorInfo && (
              <details style={{ marginBottom: '24px' }}>
                <summary style={{
                  cursor: 'pointer',
                  padding: '8px',
                  backgroundColor: '#f5f5f5',
                  borderRadius: '4px',
                  fontWeight: 'bold'
                }}>
                  Technical Details
                </summary>
                <pre style={{
                  backgroundColor: '#1e1e1e',
                  color: '#fff',
                  padding: '16px',
                  borderRadius: '4px',
                  overflow: 'auto',
                  fontSize: '12px',
                  marginTop: '8px'
                }}>
                  {this.state.errorInfo.componentStack}
                </pre>
              </details>
            )}
            
            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                onClick={() => window.location.reload()}
                style={{
                  flex: 1,
                  padding: '14px',
                  backgroundColor: '#1976d2',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s'
                }}
                onMouseOver={(e) => e.target.style.backgroundColor = '#1565c0'}
                onMouseOut={(e) => e.target.style.backgroundColor = '#1976d2'}
              >
                Reload Page
              </button>
              
              <button
                onClick={() => this.setState({ hasError: false, error: null, errorInfo: null })}
                style={{
                  flex: 1,
                  padding: '14px',
                  backgroundColor: '#4caf50',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s'
                }}
                onMouseOver={(e) => e.target.style.backgroundColor = '#388e3c'}
                onMouseOut={(e) => e.target.style.backgroundColor = '#4caf50'}
              >
                Try to Recover
              </button>
            </div>
            
            <p style={{
              marginTop: '20px',
              fontSize: '12px',
              color: '#666',
              textAlign: 'center'
            }}>
              Error logged at: {new Date().toLocaleString()}
            </p>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;