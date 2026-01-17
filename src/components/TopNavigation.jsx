import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors, sizes } from '../constants/theme.js';
import CText from './Text.jsx';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function TopNavigation({
  leftAction,
  rightAction,
  title,
  colorTitle,
  style,
}) {
  let justifyContent;

  if (title && !leftAction && !rightAction) {
    justifyContent = 'center';
  } else {
    justifyContent = 'space-between';
  }
  const insets = useSafeAreaInsets()

  return (
    <View style={[styles.container, { justifyContent: justifyContent, paddingTop: insets.top }, style]}>
      {leftAction ? (
        leftAction
      ) : (
        <View
          style={[
            styles.iconContainer,
            { backgroundColor: colors.white, opacity: 0 },
          ]}
        />
      )}
      {title ? <CText type='bold' size={20} label={title} color={colorTitle || 'white'} /> : null}
      {rightAction ? (
        rightAction
      ) : (
        <View
          style={[
            styles.iconContainer,
            { backgroundColor: colors.white, opacity: 0 },
          ]}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flexDirection: 'row',
    // height: sizes.height / 14,
  },
  iconContainer: {
    borderRadius: 25,
    width: 35,
    height: 35,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.lightGray,
  },
});
