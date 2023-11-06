import React, { useState, useEffect } from 'react';
import { colors, sizes } from '../constants/theme.js';
import CText from './Text.jsx';
import { TouchableOpacity, View, StyleSheet } from 'react-native';
import Input from './Input.jsx';
import Icon from 'react-native-vector-icons/Feather.js';
import TextPrice from '../components/TextPrice.jsx';
import { formatCurrency } from 'react-native-format-currency';


export default function AttributeItem({
  item,
  index,
  addPress,
  removePress,
  inputChange,
}) {
  const isZero = parseInt(item.quantity) <= 0;
  const [show, setShow] = useState((item.chargeExtOfParcel==0||item.chargeExtOfParcel==null||item.chargeExtOfParcel=='NaN')?false:true);
  return (
    <View key={item.colorName}>
      <View style={{ flex: 1, flexDirection: 'row' }}>
        <View style={styles.wrap}>
          <CText style={styles.colorName} type='bold' size={18} color={colors.black}>
            {item.name}
          </CText>
          <View style={styles.rootInput}>
            <Input
              keyboardType='numeric'
              value={item.quantity}
              onChangeText={(value) => inputChange('input', index, value)}
              inputStyle={styles.inputStyle}
              style={styles.inputWrap}
              onBlur={() => {
                if (item.quantity === '' || item.quantity <= 0) {
                  inputChange('input', index, '0');
                  setShow(false);
                }
              }}
              leftAction={
                <TouchableOpacity
                  disabled={isZero}
                  style={[
                    styles.actionIcon,
                    { backgroundColor: isZero ? colors.darkgray : '#FF7465' },
                  ]}
                  onPress={() => { removePress('remove', index); if (item.quantity == 1) { setShow(false), item.chargeExtOfParcel =false, item.notes =false } }}
                >
                  <Icon name='minus' color={colors.white} size={13} />
                </TouchableOpacity>
              }
              rightAction={
                <TouchableOpacity
                  style={styles.actionIcon}
                  onPress={() => { addPress('add', index) }}>
                  <Icon name='plus' color={colors.white} size={13} />
                </TouchableOpacity>
              }
            />
          </View>
          <View style={styles.price}>
            <TextPrice
              style={{ color: '#FF7465' }}
              value={item.transportPrice * item.quantity}
              fontSize={16}
            />

          </View>
        </View>
        <TouchableOpacity style={{ flex: 0.1, justifyContent: 'center', alignItems: 'center' }} onPress={() => { setShow(!show) }} disabled={(item.chargeExtOfParcel||item.notes || item.quantity == '0') ? true : false}>
          {show ? <Icon name='chevron-down' size={25} color={colors.black} /> : <Icon name='chevron-up' size={30} color={colors.black} />}
        </TouchableOpacity>
      </View>
      <View style={{ display: (show ? 'flex' : 'none') }}>
        <View style={{ flexDirection: 'row' }}>
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'flex-end' }}><CText label={'Chi phí phát sinh:'} size={16} /></View>
          <View style={{ flex: 1.5 }}>
            <Input
              value={item.chargeExtOfParcel}
              keyboardType='numeric'
              onChangeText={(value) => inputChange('chargeExtOfParcel', index, value)}
              style={styles.chargeExt}
              placeholder={'Nhập chi phí phát sinh'}
              placeholderTextColor={'gray'}
            />
          </View>
        </View>
        <View style={{ flexDirection: 'row' }}>
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'flex-end' }}><CText label={'Ghi chú:'} size={16} /></View>
          <View style={{ flex: 1.5 }}>
            <Input
              value={item.notes}
              onChangeText={(d) => inputChange('notes', index, d)}
              style={styles.chargeExt}
              placeholder={'Nhập ghi chú'}
              placeholderTextColor={'gray'}
              maxLength={30}
            />
          </View>
        </View>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginVertical: sizes.padding,
    marginHorizontal: sizes.padding,
    flex: 1
  },
  rootInput: { flex: 1 },
  inputStyle: {
    textAlign: 'center',
    fontSize: 14,
    lineHeight: 14,
  },
  colorName: {
    opacity: 0.7,
    flex: 1
  },
  inputWrap: {
    paddingHorizontal: 5,
    height: 35,
    width: sizes.width / 3.2
  },
  actionIcon: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    width: 35,
    height: 35,
    backgroundColor: '#FF7465',
  },
  price: {
    flex: 1.7,
    flexDirection: 'row',
    justifyContent: 'flex-end'
  },
  chargeExt: {
    // justifyContent: 'center',
    // alignItems: 'center',
    marginVertical: sizes.padding,
    marginHorizontal: sizes.padding,
    flex: 1,
  }
});
