import { Component } from "react";

/*
  ErrorBoundary
  - Catches runtime errors in child components
  - Prevents full app crash
  - Demonstrates class-based lifecycle usage
*/

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false
    };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.log("Error caught:", error);
    console.log("Error details:", info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="survey-card thank-you-card">
          <h2>Something went wrong 🌸</h2>
          <p>Please refresh and try again.</p>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;