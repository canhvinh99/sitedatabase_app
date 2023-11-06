import React from 'react';
import { View, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { colors, sizes } from '../constants/theme';

export default function Combobox({
  keyboardType,
  style,
  value,
  onChangeText,
  placeholder,
  isSecure = false,
  leftAction,
  rightAction,
  inputStyle,
  onBlur,
  placeholderTextColor,
  maxLength,
  numberOfLines,
  multiline,
  onSubmitEditing, 
  onKeyPress,
  onPress,
  disable
}) {
  const passedStyles = Array.isArray(style)
    ? Object.assign({}, ...style)
    : style;

  return (
    <TouchableOpacity style={[styles.inputContainer, { ...passedStyles }]} onPress={onPress} disabled={disable}>
      {leftAction && <View style={{ marginRight: 10 }}>{leftAction}</View>}
      <TextInput
        onBlur={onBlur}
        keyboardType={keyboardType}
        placeholder={placeholder}
        style={[styles.input, { flex: 1 }, inputStyle]}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={isSecure}
        placeholderStyle={{...styles.input, color: colors.black}}
        editable={false}
        placeholderTextColor={placeholderTextColor}
        maxLength={maxLength}
        numberOfLines={numberOfLines}
        multiline={multiline}
        onSubmitEditing={onSubmitEditing}
        onKeyPress={onKeyPress}
      />
      {rightAction && <View style={{ marginLeft: 10 }}>{rightAction}</View>}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  inputContainer: {
    height: sizes.height/17,
    paddingHorizontal: sizes.base,
    backgroundColor: colors.lightGray,
    borderRadius: 30,
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center'
  },
  input: {
    fontFamily: 'HelveticaNeue-Medium',
    fontWeight: '500',
    color: colors.black,
    fontSize: 15,
  },
});
