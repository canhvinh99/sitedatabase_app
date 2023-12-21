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
const ItemCellConfigInfo = ({
    item, index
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
            style={[style.edit, { backgroundColor: 'white' }, { opacity, transform: [{ translateX }] }]}
        >
            <View style={{ flex: 1 }} >
                <View style={[style.oneRow, { marginHorizontal: 8, justifyContent: 'space-between', alignItems: 'center' }]}>
                    <CText label={item.cellName} size={20} type={'bold'} color={item.result > item.value ? "red" : "green"} />
                </View>
                <Divider />
                <View >
                    <View style={style.oneRow}>

                        <View style={style.oneCol}>
                            <View style={style.top}>
                                <CText label={"Vendor: "} size={8} />
                            </View>
                            <View style={style.bot}>
                                <CText label={item.vendor != undefined ? item.vendor : null} size={12} type={'bold'} />
                            </View>
                        </View>
                        <View style={style.oneCol}>
                            <View style={style.top}>
                                <CText label={languageData.NODE_ID + " :"} size={8} style={style.padd2} />
                            </View>
                            <View style={style.bot}>
                                <CText label={item.nodeId != undefined ? item.nodeId.toString() : null} size={12} type={'bold'} />
                            </View>
                        </View>
                        <View style={style.oneCol}>
                            <View style={style.top}>
                                <CText label={languageData.CELL_ID} size={8} style={style.padd2} />
                            </View>
                            <View style={style.bot}>
                                <CText label={item.cellId != undefined ? item.cellId.toString() : null} size={12} type={'bold'} />
                            </View>
                        </View>
                        <View style={style.oneCol}>
                            <View style={style.top}>
                                <CText label={"Band: "} size={8} />
                            </View>
                            <View style={style.bot}>
                                <CText label={item.band != undefined ? item.band : null} size={12} type={'bold'} />
                            </View>
                        </View>

                    </View>
                    <View style={style.oneRow}>


                        <View style={style.oneCol}>
                            <View style={style.top}>
                                <CText label={"Config: "} size={8} />
                            </View>
                            <View style={style.bot}>
                                <CText label={item.config != undefined ? item.config : null} size={12} type={'bold'} />
                            </View>
                        </View>
                        <View style={style.oneCol}>
                            <View style={style.top}>
                                <CText label={"Port RRU: "} size={8} />
                            </View>
                            <View style={style.bot}>
                                <CText label={item.port != undefined ? item.port : null} size={12} type={'bold'} />
                            </View>
                        </View>
                        <View style={style.oneCol}>
                            <View style={style.top}>
                                <CText label={"RRU Id: "} size={8} />
                            </View>
                            <View style={style.bot}>
                                <CText label={typeof item.rruId != "undefined" ? item.rruId.toString() : null} size={12} type={'bold'} />
                            </View>
                        </View>
                        <View style={style.oneCol}>
                            <View style={style.top}>
                                <CText label={"Slot_Port optic BBU"} size={8} style={style.padd2} />
                            </View>
                            <View style={style.bot}>
                                <CText label={item.slotPort != undefined ? item.slotPort.toString() : null} size={12} type={'bold'} />
                            </View>
                        </View>
                    </View>
                    <View style={{}}>
                        <View style={style.oneRow}>
                            <View style={{ marginTop: 5, marginHorizontal: 4 }}>
                                <View style={style.top}>
                                    <CText label={"Serial Number RRU: "} size={8} />
                                </View>
                                <View style={style.bot}>
                                    <CText label={typeof item.serialNumber != "undefined" ? item.serialNumber.toString() : null} size={12} type={'bold'} />
                                </View>
                            </View>
                            <View style={style.oneCol}>
                                <View style={style.top}>
                                    <CText label={"RF Port: "} size={8} />
                                </View>
                                <View style={style.bot}>
                                    <CText label={item.rfPort != undefined ? item.rfPort : null} size={12} type={'bold'} />
                                </View>
                            </View>
                        </View>
                        <View style={style.oneRow}>
                            {item.dlPort && <View style={style.oneCol}>
                                <View style={style.top}>
                                    <CText label={"Downlink Port"} size={8} style={style.padd2} />
                                </View>
                                <View style={style.bot}>
                                    <CText label={item.dlPort != undefined ? item.dlPort.toString() : null} size={12} type={'bold'} />
                                </View>
                            </View>}
                            {/* <View style={style.oneCol}>
                                <View style={style.top}>
                                    <CText label={"Uplink Port"} size={8} style={style.padd2} />
                                </View>
                                <View style={style.bot}>
                                    <CText label={item.ulPort != undefined ? item.ulPort.toString() : null} size={12} type={'bold'} />
                                </View>
                            </View> */}
                        </View>
                        <View style={style.oneRow}>
                            {/* <View style={style.oneCol}>
                                <View style={style.top}>
                                    <CText label={"Downlink Port"} size={8} style={style.padd2} />
                                </View>
                                <View style={style.bot}>
                                    <CText label={item.dlPort != undefined ? item.dlPort.toString() : null} size={12} type={'bold'} />
                                </View>
                            </View> */}
                            {item.ulPort && <View style={style.oneCol}>
                                <View style={style.top}>
                                    <CText label={"Uplink Port"} size={8} style={style.padd2} />
                                </View>
                                <View style={style.bot}>
                                    <CText label={item.ulPort != undefined ? item.ulPort.toString() : null} size={12} type={'bold'} />
                                </View>
                            </View>}
                        </View>
                    </View>
                </View>
                <Divider />
                <View style={[style.oneRow, { marginHorizontal: 8, justifyContent: 'space-between', alignItems: 'center' }]}>
                    <CText
                        label={item.collectTimeLabel}
                        size={15} color={item.result > item.value ? "red" : "green"} />
                    {/* <CText
                        label={item.result > item.value ? languageData.NOT_PASS : languageData.PASS}
                        size={15} type={'bold'} color={item.result > item.value ? "red" : "green"}
                        style={{
                            backgroundColor: item.result > item.value ? 'rgba(218, 37, 29, 0.1)' : 'rgba(0, 130, 13, 0.1)',
                            padding: 5, borderRadius: 5
                        }} /> */}
                </View>
            </View>
        </Animated.View>
    );
};
const style = StyleSheet.create({
    edit: {
        // justifyContent: 'center',
        // alignItems: 'center',
        borderColor: colors.lightGray,
        borderWidth: 0.5,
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
    },
    top: { flex: 1 },
    bot: { flex: 2 }
});
export default memo(ItemCellConfigInfo);