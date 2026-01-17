import React from 'react';
import { View, StyleSheet, TextInput } from 'react-native';
import { colors, sizes } from '../constants/theme';

export default Input = React.forwardRef(
  (
    {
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
      editable,
      placeholderTextColor,
      onFocus,
      maxLength,
      numberOfLines,
      multiline,
      onSubmitEditing,
      onKeyPress
    },
    ref
  ) => {
    const passedStyles = Array.isArray(style)
      ? Object.assign({}, ...style)
      : style;

    return (
      <View style={[styles.inputContainer, { ...passedStyles }]}>
        {leftAction && <View style={{ marginRight: 10 }}>{leftAction}</View>}
        <TextInput
          onBlur={onBlur}
          keyboardType={keyboardType}
          placeholder={placeholder}
          style={[styles.input, { flex: 1 }, inputStyle]}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={isSecure}
          placeholderStyle={{ ...styles.input, color: colors.black }}
          editable={editable}
          placeholderTextColor={placeholderTextColor}
          onFocus={onFocus}
          maxLength={maxLength}
          numberOfLines={numberOfLines}
          multiline={multiline}
          onSubmitEditing={onSubmitEditing}
          onKeyPress={onKeyPress}
          ref={ref}
        />
        {rightAction && <View style={{ marginLeft: 10 }}>{rightAction}</View>}
      </View>
    );
  })

const styles = StyleSheet.create({
  inputContainer: {
    height: sizes.height / 17,
    paddingHorizontal: sizes.base,
    backgroundColor: colors.lightGray,
    borderRadius: 30,
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    color: colors.black,
    fontSize: 13,
  },
});
