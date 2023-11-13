import {
    StyleSheet, TouchableOpacity, View, Animated
} from 'react-native';
import { colors } from '../constants/theme.js';
import React, { useEffect, useState, memo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import CText from './Text.jsx';
import { Divider } from 'react-native-paper';
import { generateRandomColor } from '../utils/helper.js';
import { useRef } from 'react';
import CheckBox from '@react-native-community/checkbox';
import { TYPES } from '../store/types.js';
import { selecteCell } from '../store/actions/kpi.action.js';
var isDay = new Date();
const ItemKpiOss = ({
    item, index, setLstCellName, lstCellName
}) => {
    const kpiState = useSelector((state) => state.kpiState);

    const navigation = useNavigation();
    const dispatch = useDispatch();
    const translateX = useRef(new Animated.Value(50)).current;
    const opacity = useRef(new Animated.Value(0)).current;
    // const [checkbox, setCheckBox] = useState(false);
    useEffect(() => {
        Animated.parallel([
            Animated.timing(translateX, {
                toValue: 0,
                duration: 400,
                delay: index * (400 / 3),
                useNativeDriver: true,
            }),
            Animated.timing(opacity, {
                toValue: 1,
                duration: 400,
                delay: index * (400 / 3),
                useNativeDriver: true,
            }),
        ]).start();
    });

    const { languageData, code, name, flag } = useSelector((state) => state.languageState);
    const authState = useSelector((state) => state.authState);
    const { admin } = useSelector((state) => state.authState);
    console.log(lstCellName);
    return (
        <Animated.View
            style={[style.edit, { backgroundColor: lstCellName.find(cell => cell == item.cellName) == 0 ? colors.primary : 'white' }, { opacity, transform: [{ translateX }] }]}
        >
            <TouchableOpacity style={{ flex: 1 }}
                onPress={() => { navigation.navigate('KpiMimoScreen', { lstCellName: [item.cellName] }) }}
                onLongPress={() => { setLstCellName([item.cellName]); }}
            >
                {/* <View style={{ flex: 1, flexDirection: 'row' }}>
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
            </View> */}
                <View style={[style.oneRow, { marginHorizontal: 8, justifyContent: 'space-between', alignItems: 'center' }]}>
                    <CText label={item.cellName} size={20} type={'bold'} color={generateRandomColor()} />
                    <CheckBox
                        value={item.selected}
                        onValueChange={(value) => {
                            // setCheckBox(value);
                            dispatch(selecteCell(index,value));
                            // setCheckBox(value);
                        }}
                    />
                </View>
                <Divider />
                <View style={style.oneRow}>
                    <View style={style.oneCol}>
                        <CText label={'nodeId'} size={10} />
                        <CText label={item.nodeId} size={16} type={'bold'} />
                    </View>
                    <View style={style.oneCol}>
                        <CText label={"cellId: "} size={10} />
                        <CText label={item.cellId} size={16} type={'bold'} />
                    </View>
                    <View style={style.oneCol}>
                        <CText label={"euTranCell: "} size={10} />
                        <CText label={item.euTranCell} size={16} type={'bold'} />
                    </View>
                </View>
                <View style={{ flex: 1, marginHorizontal: 8 }}>
                    <CText label={'moName'} size={10} />
                    <CText label={item.moName} size={16} type={'bold'} />
                </View>

            </TouchableOpacity>
        </Animated.View>
    );
};
const style = StyleSheet.create({
    edit: {
        // justifyContent: 'center',
        // alignItems: 'center',
        borderColor: colors.gray,
        // borderWidth: 0.2,
        // backgroundColor: "#FFFFCC",
        borderRadius: 10,
        margin: 7,
        padding: 5,
        elevation: 7,
        shadowColor: 'black',
        shadowOffset: { width: 5, height: 5 },
        shadowOpacity: 1,
        shadowRadius: 8,
    },
    left: {
        flex: 1, justifyContent: 'flex-start', alignItems: 'flex-start', flexDirection: 'row', marginRight: 5
    },
    right: {
        flex: 1.3, justifyContent: 'flex-start', alignItems: 'flex-start', marginLeft: 5
    },
    oneRow: { flex: 1, marginTop: 5, marginHorizontal: 4, flexDirection: 'row', alignItems: 'flex-end' },
    oneCol: { flex: 1, marginTop: 5, marginHorizontal: 4 }
});
export default memo(ItemKpiOss);