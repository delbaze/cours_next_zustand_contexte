"use client";

import { Component, type ErrorInfo, type ReactNode } from "react";

type Props = { children: ReactNode; message?: string };
type State = { erreur: Error | null };

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { erreur: null };

  static getDerivedStateFromError(erreur: Error): State {
    return { erreur };
  }

  componentDidCatch(erreur: Error, info: ErrorInfo) {
    console.error("Erreur capturée :", erreur, info.componentStack);
  }

  render() {
    if (this.state.erreur) {
      return <p role="alert">{this.props.message ?? "Une erreur est survenue."}</p>;
    }
    return this.props.children;
  }
}
