import {
    StyleSheet, TouchableOpacity, View
} from 'react-native';
import { colors } from '../constants/theme.js';
import React, { useEffect, useState, memo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import CText from './Text.jsx';

var isDay = new Date();
const ItemKpiOss = ({
    item, index
}) => {
    const navigation = useNavigation();
    const dispatch = useDispatch();
    const { languageData, code, name, flag } = useSelector((state) => state.languageState);
    const authState = useSelector((state) => state.authState);
    const { admin } = useSelector((state) => state.authState);

    return (
        <TouchableOpacity style={[style.edit, { backgroundColor: index % 2 == 0 ? '#fff4de' : 'white' }]}
            onPress={() => { navigation.navigate('KpiMimoScreen', { cellName: item.cellName }) }}
        >
            <View style={{ flex: 1, flexDirection: 'row' }}>
                <View style={{ flex: 1, marginHorizontal: 4 }}>
                    <CText label={'cell'} size={10} />
                    <CText label={item.cellName} size={16} type={'bold'} />
                </View>
                <View style={{ flex: 1, marginHorizontal: 4 }}>
                    <CText label={'cellId'} size={10} />
                    <CText label={item.cellId} size={16} type={'bold'} />
                </View>
                <View style={{ flex: 1, marginHorizontal: 4 }}>
                    <CText label={'nodeId'} size={10} />
                    <CText label={item.nodeId} size={16} type={'bold'} />
                </View>
            </View>
            <View style={{ flex: 1, marginTop: 5, marginHorizontal: 4 }}>
                <CText label={'moName'} size={10} />
                <CText label={item.moName} size={16} type={'bold'} />
            </View>
        </TouchableOpacity>
    );
};
const style = StyleSheet.create({
    edit: {
        // justifyContent: 'center',
        // alignItems: 'center',
        borderColor: colors.primary,
        borderWidth: 1,
        // backgroundColor: "#FFFFCC",
        borderRadius: 10,
        margin: 2,
        padding: 5
    },
    left: {
        flex: 1, justifyContent: 'flex-start', alignItems: 'flex-start', flexDirection: 'row', marginRight: 5
    },
    right: {
        flex: 1.3, justifyContent: 'flex-start', alignItems: 'flex-start', marginLeft: 5
    }
});
export default memo(ItemKpiOss);