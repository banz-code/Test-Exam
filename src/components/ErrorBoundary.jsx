import React from 'react';
import ErrorPage from './ErrorPage.jsx';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('KAPLAG application error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <ErrorPage
          code="500"
          title="We hit an unexpected interruption"
          description="The page could not finish loading. Your browser data has not been sent anywhere."
          runtimeError
        />
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
