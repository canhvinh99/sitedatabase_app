import { StyleSheet, View } from 'react-native';
import CText from './Text.jsx';
import { colors, sizes } from '../constants/theme.js';
import TextPrice from './TextPrice.jsx';
import React from 'react';
import Icon, { Icons } from './Icons.jsx';

const OrderRow = ({ iconName,iconType, label, value, type, color }) => {
  return (
    <View style={styles.orderRowContainer}>
      <View style={styles.left}>
        <Icon name={iconName} type={iconType} size={17} color={colors.blue} style={{ paddingRight: 10 }} />
        <CText type="bold" size={16} color={color||colors.black} style={styles.columnLeft}>
          {label}
        </CText>
      </View>
      <View style={styles.right}>
        <CText size={16} color={color||colors.black} style={styles.columnRight}>
          {value}
        </CText>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  orderRowContainer: {
    marginVertical: sizes.base / 2,
    flexDirection: 'row',
    justifyContent: 'space-between',
    // alignItems: 'center',
  },
  columnRight: {
    flex: 1,
    textAlign: 'right'
  },
  columnLeft: {
    flex: 1,
    textAlign: 'left'
  },
  left: {
    flex: 1, justifyContent: 'flex-start', alignItems: 'flex-start', flexDirection: 'row', paddingRight: 10
  },
  right: {
    flex: 1.3, justifyContent: 'flex-start', alignItems: 'flex-end', paddingLeft: 10
  }
});

export default OrderRow;
