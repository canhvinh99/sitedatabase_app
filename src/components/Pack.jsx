import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { color } from 'react-native-reanimated';
import { colors, sizes } from '../constants/theme.js';

const Pack = (props) => {

  return (
    <View style={style.item}>
            <View style={style.itemLeft}>
                <View style={style.square}></View>
                <Text style={style.itemText}>{props.text.code}</Text>
            </View>
                <Text style={style.itemText}>{props.text.type}</Text>
                <Text style={style.circular}>{props.text.price}</Text>
    </View>
  )
}

const style = StyleSheet.create({
  item: {
    backgroundColor: colors.lightGreen ,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 5,
    flex:1
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    flex:3
  },
  square: {
    width: 24,
    height: 24,
    backgroundColor: '#55BCF6',
    opacity: 0.4,
    borderRadius: 5,
    marginRight: 15,
  },
  itemText: {
    maxWidth: '80%',
    flex:1
  },
  circular: {
    maxWidth: '80%',
    flex:1,
    textAlign:'center'
  },
});

export default Pack;