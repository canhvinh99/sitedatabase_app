import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import KeyboardAvoidingView from 'react-native/Libraries/Components/Keyboard/KeyboardAvoidingView';
import { colors } from '../constants/theme.js';
const Container = ({ children, center, style }) => {
  let passedStyle = {};

  if (center) {
    passedStyle = {
      ...passedStyle,
      justifyContent: 'center',
      alignItems: 'center',
      flex: null,
    };
  }

  return (

    <SafeAreaView style={[styles.container, passedStyle, style]}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 40 : 0}
        style={[styles.container, passedStyle, style]}>
        {children}
      </KeyboardAvoidingView>
    </SafeAreaView>

  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
});

export default Container;
