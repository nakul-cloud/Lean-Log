import React, { Component, type ErrorInfo, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { APP_STRINGS } from '../config/strings';
import { THEME } from '../config/theme';
import { logger } from '../utils/logger';

interface AppErrorBoundaryProps {
  readonly children: ReactNode;
}

interface AppErrorBoundaryState {
  readonly hasError: boolean;
  readonly errorMessage: string | null;
}

/**
 * Global React error boundary preventing uncaught UI exceptions from crashing the app.
 */
export class AppErrorBoundary extends Component<AppErrorBoundaryProps, AppErrorBoundaryState> {
  state: AppErrorBoundaryState = {
    hasError: false,
    errorMessage: null,
  };

  static getDerivedStateFromError(error: Error): AppErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || APP_STRINGS.errors.unexpectedBody,
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    logger.error('Uncaught UI error caught by AppErrorBoundary', {
      message: error.message,
      componentStack: info.componentStack,
    });
  }

  private handleReset = (): void => {
    this.setState({ hasError: false, errorMessage: null });
  };

  render(): ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>{APP_STRINGS.errors.unexpectedTitle}</Text>
          <Text style={styles.body}>{APP_STRINGS.errors.unexpectedBody}</Text>
          {this.state.errorMessage ? (
            <Text style={styles.detail} numberOfLines={3}>
              {this.state.errorMessage}
            </Text>
          ) : null}
          <Pressable
            accessibilityRole="button"
            onPress={this.handleReset}
            style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
          >
            <Text style={styles.buttonText}>{APP_STRINGS.errors.reloadAction}</Text>
          </Pressable>
        </View>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background,
    justifyContent: 'center',
    padding: THEME.spacing.pageMargin,
  },
  card: {
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.radii.md,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    padding: THEME.spacing.lg,
    gap: THEME.spacing.md,
  },
  title: {
    ...THEME.typography.headlineMd,
    color: THEME.colors.onSurface,
  },
  body: {
    ...THEME.typography.bodyMd,
    color: THEME.colors.onSurfaceSubtle,
  },
  detail: {
    ...THEME.typography.bodySm,
    color: THEME.colors.onSurfaceMuted,
    backgroundColor: THEME.colors.surfaceSubtle,
    padding: THEME.spacing.sm,
    borderRadius: THEME.radii.sm,
  },
  button: {
    backgroundColor: THEME.colors.primary,
    borderRadius: THEME.radii.default,
    paddingVertical: THEME.spacing.md,
    paddingHorizontal: THEME.spacing.lg,
    alignItems: 'center',
  },
  buttonPressed: {
    opacity: 0.85,
  },
  buttonText: {
    ...THEME.typography.labelLg,
    color: THEME.colors.onPrimary,
  },
});
