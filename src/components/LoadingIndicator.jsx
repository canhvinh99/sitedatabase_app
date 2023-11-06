import { colors, sizes } from '../constants/theme.js';
import { ActivityIndicator, View, StyleSheet } from 'react-native';
import React from 'react';

export default function LoadingIndicator({ size, color,styleLoad }) {
  return (
    <View style={[style.container, styleLoad]}>
      <ActivityIndicator
        color={color || colors.primary}
        size={size || 'large'}
      />
    </View>
  );
}

const style = StyleSheet.create({
  container: {
    marginVertical: sizes.padding,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
