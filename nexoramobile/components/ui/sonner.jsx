import React from 'react';
import Toast, { BaseToast, ErrorToast } from 'react-native-toast-message';

/**
 * Native version of your Toaster configuration.
 * This maps the styling you had in CSS variables to Native objects.
 */
export const toastConfig = {
  success: (props) => (
    <BaseToast
      {...props}
      style={{ borderLeftColor: '#22c55e', backgroundColor: '#ffffff' }}
      contentContainerStyle={{ paddingHorizontal: 15 }}
      text1Style={{
        fontSize: 15,
        fontWeight: '600',
        color: '#1f2937'
      }}
      text2Style={{
        fontSize: 13,
        color: '#6b7280'
      }}
    />
  ),
  error: (props) => (
    <ErrorToast
      {...props}
      style={{ borderLeftColor: '#dc2626', backgroundColor: '#ffffff' }}
      text1Style={{
        fontSize: 15,
        color: '#1f2937'
      }}
      text2Style={{
        fontSize: 13,
        color: '#dc2626'
      }}
    />
  ),
};

// This is the component you place at the bottom of App.js
export function Toaster() {
  return <Toast config={toastConfig} />;
}