import {
    StyleSheet, TouchableOpacity, View, Animated, Platform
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
    const [showMore, setShowMore] = useState(false);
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
    return (
        <Animated.View
            style={[style.edit, { backgroundColor: lstCellName.find(cell => cell == item.cellName) == 0 ? colors.primary : 'white' }, { opacity, transform: [{ translateX }] }]}
        >
            <View style={{ flex: 1 }} >
                <View style={[style.oneRow, { marginHorizontal: 8, justifyContent: 'space-between', alignItems: 'center' }]}>
                    <CText label={item.cellName} size={20} type={'bold'} color={item.result > item.value ? "red" : "green"} />
                    <View style={style.checkBChooseImage}>
                        <CheckBox
                            value={item.selected}
                            onValueChange={(value) => {
                                // setCheckBox(value);
                                dispatch(selecteCell(index, value));
                                // setCheckBox(value);
                            }}
                            boxType='square'
                        />
                    </View>
                </View>
                <Divider />
                <TouchableOpacity onPress={() => { setShowMore(!showMore) }}>
                    <View style={style.oneRow}>

                        {item.tu ? <View style={style.oneCol}>
                            <CText label={"TU PRB DL: "} size={10} />
                            <CText label={item.tu} size={16} type={'bold'} />
                        </View> : null}
                        {item.value ? <View style={style.oneCol}>
                            <CText label={"%RI2 Report: "} size={10} />
                            <CText label={item.value} size={16} type={'bold'} />
                        </View> : null}
                        {item.target ? <View style={style.oneCol}>
                            <CText label={"Target MIMO: "} size={10} />
                            <CText label={item.target} size={16} type={'bold'} />
                        </View> : null}
                        {item.vendor ? <View style={style.oneCol}>
                            <CText label={"Vendor: "} size={10} />
                            <CText label={item.vendor} size={16} type={'bold'} />
                        </View> : null}
                    </View>
                    <View style={{ display: showMore ? "flex" : 'none' }}>
                        <View style={style.oneRow}>
                            {item.psTraffic ? <View style={style.oneRow}>
                                <CText label={"PS Traffic: "} size={10} style={style.padd2} />
                                <CText label={item.psTraffic} size={16} type={'bold'} />
                            </View> : null}
                            {item.maxUser ? <View style={style.oneRow}>
                                <CText label={"MaxUser: "} size={10} style={style.padd2} />
                                <CText label={item.maxUser} size={16} type={'bold'} />
                            </View> : null}
                            {item.thrputDl ? <View style={style.oneRow}>
                                <CText label={"Thrput DL: "} size={10} style={style.padd2} />
                                <CText label={item.thrputDl} size={16} type={'bold'} />
                            </View> : null}
                        </View>
                        <View style={style.oneRow}>
                            {item.nodeId ? <View style={style.oneRow}>
                                <CText label={languageData.NODE_ID + " :"} size={10} style={style.padd2} />
                                <CText label={item.nodeId} size={16} type={'bold'} />
                            </View> : null}
                            {item.cellId ? <View style={style.oneRow}>
                                <CText label={languageData.CELL_ID + " :"} size={10} style={style.padd2} />
                                <CText label={item.cellId} size={16} type={'bold'} />
                            </View> : null}
                            {item.euTranCell ? <View style={style.oneRow}>
                                <CText label={"ECI: "} size={10} style={style.padd2} />
                                <CText label={item.euTranCell} size={16} type={'bold'} />
                            </View> : null}
                        </View>
                    </View>
                </TouchableOpacity>
                <Divider />
                <View style={[style.oneRow, { marginHorizontal: 8, justifyContent: 'space-between', alignItems: 'center' }]}>
                    <CText
                        label={item.collectTimeLabel}
                        size={15} color={item.result > item.value ? "red" : "green"} />
                    <CText
                        label={item.result > item.value ? languageData.NOT_PASS : languageData.PASS}
                        size={15} type={'bold'} color={item.result > item.value ? "red" : "green"}
                        style={{
                            backgroundColor: item.result > item.value ? 'rgba(218, 37, 29, 0.1)' : 'rgba(0, 130, 13, 0.1)',
                            padding: 5, borderRadius: 5
                        }} />
                </View>
            </View>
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
        elevation: Platform.OS === 'android' ? 7 : 3,
        shadowColor: 'gray',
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
    oneCol: { flex: 1, marginTop: 5, marginHorizontal: 4 },
    checkBChooseImage: {
        backgroundColor: '#FFFF',
        transform: Platform.OS === 'ios' ? [{ scaleX: 0.7 }, { scaleY: 0.7 }] : [{ scaleX: 1 }, { scaleY: 1 }]
    },
    padd2: {
        padding: 2
    }
});
export default memo(ItemKpiOss);