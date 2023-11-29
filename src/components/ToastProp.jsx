import React from 'react';
import { StyleSheet } from 'react-native';
import { colors } from '../constants/theme.js';
import NumberFormat from 'react-number-format';
import CText from './Text.jsx';
import { View } from 'react-native';

export default function ToastProp({props}) {
    return (
        <View style={{ width: '95%', backgroundColor: 'white', borderRadius: 10, marginHorizontal: 20, marginVertical: 5, minHeight: 40, elevation: 4 }}>
            <View style={{ backgroundColor: props.type == 'error'?'red':'green', paddingHorizontal: 5, borderTopStartRadius: 5, borderTopEndRadius: 5 }}>
                <CText style={{ fontSize: 17 }} color={'white'} type={'bold'}>{props.text1}</CText>
            </View>
            <View style={{ paddingVertical: 5, paddingHorizontal: 5 }}>
                <CText style={{ fontSize: 17 }} type={'bold'}>{props.text2}</CText>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    priceText: {
        color: colors.primary,
    },
});
