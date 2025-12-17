import React, { Component } from "react";
import { logNetworkError } from "../../utils/errorLogger";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    console.log("ErrorBoundary caught error:", error.message);
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.log("Logging error details:");
    console.log("- Error:", error);
    console.log("- Error Info:", errorInfo);

    // Log with errorLogger
    logNetworkError(error, "ReactErrorBoundary");

    this.setState({
      errorInfo: errorInfo
    });
  }

  render() {
    console.log("ErrorBoundary rendering, hasError:", this.state.hasError);

    if (this.state.hasError) {
      const status = Number(this.state.error?.status) || 500;

      const messageByCode = {
        404: "We don’t sell lip gloss here.",
        403: "You’re not allowed in this locker room.",
        500: "Our server pulled a hamstring."
      };

      const fallbackMessage =
        messageByCode[status] || "Something went wrong. Please try again.";

      const showTechnicalDetails = Boolean(import.meta?.env?.DEV);

      return (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.8)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 999999,
            padding: "20px"
          }}
        >
          <div
            style={{
              backgroundColor: "white",
              borderRadius: "12px",
              padding: "40px",
              maxWidth: "600px",
              width: "100%",
              boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
              overflow: "auto",
              maxHeight: "90vh",
              textAlign: "center"
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                marginBottom: "18px"
              }}
            >
              <div
                style={{
                  fontSize: "64px",
                  fontWeight: "800",
                  lineHeight: "1",
                  color: "#1976d2"
                }}
              >
                {status}
              </div>

              <h1 style={{ margin: "10px 0 0 0", fontSize: "24px" }}>
                Whoops.
              </h1>

              <p style={{ margin: "10px 0 0 0", color: "#444" }}>
                {fallbackMessage}
              </p>
            </div>

            {/* Error imag */}
            <img
              src="/images/lip-gloss.png"
              alt="Lip gloss"
              style={{
                width: "min(360px, 100%)",
                margin: "18px auto 22px",
                display: "block"
              }}
            />

            <div style={{ display: "flex", gap: "12px", marginBottom: "14px" }}>
              <button
                onClick={() => (window.location.href = "/")}
                style={{
                  flex: 1,
                  padding: "14px",
                  backgroundColor: "#1976d2",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  fontSize: "16px",
                  fontWeight: "bold",
                  cursor: "pointer",
                  transition: "background-color 0.2s"
                }}
                onMouseOver={(e) =>
                  (e.target.style.backgroundColor = "#1565c0")
                }
                onMouseOut={(e) => (e.target.style.backgroundColor = "#1976d2")}
              >
                Back Home
              </button>

              <button
                onClick={() => window.location.reload()}
                style={{
                  flex: 1,
                  padding: "14px",
                  backgroundColor: "#4caf50",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  fontSize: "16px",
                  fontWeight: "bold",
                  cursor: "pointer",
                  transition: "background-color 0.2s"
                }}
                onMouseOver={(e) =>
                  (e.target.style.backgroundColor = "#388e3c")
                }
                onMouseOut={(e) => (e.target.style.backgroundColor = "#4caf50")}
              >
                Reload Page
              </button>
            </div>

            <button
              onClick={() =>
                this.setState({ hasError: false, error: null, errorInfo: null })
              }
              style={{
                width: "100%",
                padding: "12px",
                backgroundColor: "transparent",
                color: "#1976d2",
                border: "1px solid rgba(25,118,210,0.35)",
                borderRadius: "6px",
                fontSize: "14px",
                fontWeight: "bold",
                cursor: "pointer"
              }}
            >
              Try to Recover
            </button>

            {showTechnicalDetails && this.state.errorInfo && (
              <details style={{ marginTop: "18px", textAlign: "left" }}>
                <summary
                  style={{
                    cursor: "pointer",
                    padding: "8px",
                    backgroundColor: "#f5f5f5",
                    borderRadius: "4px",
                    fontWeight: "bold"
                  }}
                >
                  Technical Details
                </summary>
                <pre
                  style={{
                    backgroundColor: "#1e1e1e",
                    color: "#fff",
                    padding: "16px",
                    borderRadius: "4px",
                    overflow: "auto",
                    fontSize: "12px",
                    marginTop: "8px"
                  }}
                >
                  {this.state.errorInfo.componentStack}
                </pre>
              </details>
            )}

            <p
              style={{
                marginTop: "18px",
                fontSize: "12px",
                color: "#666",
                textAlign: "center"
              }}
            >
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
