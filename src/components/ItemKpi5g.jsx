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
import { selecteCell5g } from '../store/actions/kpi.5g.action.js';
var isDay = new Date();
const ItemKpi5g = ({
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
                delay: index,
                useNativeDriver: true,
            }),
            Animated.timing(opacity, {
                toValue: 1,
                duration: 400,
                delay: index,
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
                                dispatch(selecteCell5g(index, value));
                                // setCheckBox(value);
                            }}
                            boxType='square'
                        />
                    </View>
                </View>
                <Divider />
                <TouchableOpacity onPress={() => { setShowMore(!showMore) }}>
                    <View style={style.oneRow}>

                        <View style={style.oneCol}>
                            <View style={style.top}>
                                <CText label={"Vendor: "} size={8} />
                            </View>
                            <View style={style.bot}>
                                <CText label={item.vendor != undefined ? item.vendor : null} size={14} type={'bold'} />
                            </View>
                        </View>
                        <View style={style.oneCol}>
                            <View style={style.top}>
                                <CText label={"TU RBSym (%): "} size={8} />
                            </View>
                            <View style={style.bot}>
                                <CText label={typeof item.tu != "undefined" ? item.tu.toString() : null} size={14} type={'bold'} />
                            </View>
                        </View>
                        <View style={style.oneCol}>
                            <View style={style.top}>
                                <CText label={"Intra-SgNB PSCell Change SR (%): "} size={8} />
                            </View>
                            <View style={style.bot}>
                                <CText label={typeof item.intraSgnbChangeSr != "undefined" ? item.intraSgnbChangeSr.toString() : null} size={14} type={'bold'} />
                            </View>
                        </View>
                        <View style={style.oneCol}>
                            <View style={style.top}>
                                <CText label={"Inter-SgNB PSCell Change SR (%):"} size={8} />
                            </View>
                            <View style={style.bot}>
                                <CText label={typeof item.interSgnbChangeSr != "undefined" ? item.interSgnbChangeSr.toString() : null} size={14} type={'bold'} />
                            </View>
                        </View>
                    </View>
                    <View style={style.oneRow}>

                        <View style={style.oneCol}>
                            <View style={style.top}>
                                <CText label={"Target MIMO: "} size={8} />
                            </View>
                            <View style={style.bot}>
                                <CText label={item.target != undefined ? item.target : null} size={14} type={'bold'} />
                            </View>
                        </View>
                        <View style={style.oneCol}>
                            <View style={style.top}>
                                <CText label={"Result MIMO: "} size={8} style={style.padd2} />
                            </View>
                            <View style={style.bot}>
                                <CText label={item.result < item.dlRank1 ? languageData.NOT_PASS : languageData.PASS}
                                    size={14} type={'bold'}
                                    color={item.result < item.dlRank1 ? "red" : "green"} />
                            </View>
                        </View>
                        <View style={style.oneCol}>
                            <View style={style.top}>
                                <CText label={"RTWP"} size={8} style={style.padd2} />
                            </View>
                            <View style={style.bot}>
                                <CText label={item.rtwp != undefined ? item.rtwp.toString() : null} size={14} type={'bold'} />
                            </View>
                        </View>
                    </View>
                    <View style={{ display: showMore ? "flex" : 'none' }}>
                        <View style={style.oneRow}>
                            <View style={style.oneCol}>
                                <View style={style.top}>
                                    <CText label={"NR PS Traffic (MB)"} size={8} style={style.padd2} />
                                </View>
                                <View style={style.bot}>
                                    <CText label={item.psTraffic != undefined ? item.psTraffic.toString() : null} size={14} type={'bold'} />
                                </View>
                            </View>
                            <View style={style.oneCol}>
                                <View style={style.top}>
                                    <CText label={"DL user Thrput (Mbps)"} size={8} style={style.padd2} />
                                </View>
                                <View style={style.bot}>
                                    <CText label={item.thrputDl != undefined ? item.thrputDl.toString() : null} size={14} type={'bold'} />
                                </View>
                            </View>
                            <View style={style.oneCol}>
                                <View style={style.top}>
                                    <CText label={"Max RRC Connected NR EN-DC User"} size={8} style={style.padd2} />
                                </View>
                                <View style={style.bot}>
                                    <CText label={item.maxUser != undefined ? item.maxUser.toString() : null} size={14} type={'bold'} />
                                </View>
                            </View>
                            <View style={style.oneCol}>
                                <View style={style.top}>
                                    <CText label={languageData.CELL_ID} size={8} style={style.padd2} />
                                </View>
                                <View style={style.bot}>
                                    <CText label={item.cellId != undefined ? item.cellId.toString() : null} size={14} type={'bold'} />
                                </View>
                            </View>
                        </View>
                        <View style={style.oneRow}>
                            <View style={style.oneCol}>
                                <View style={style.top}>
                                    <CText label={languageData.NODE_ID + " :"} size={8} style={style.padd2} />
                                </View>
                                <View style={style.bot}>
                                    <CText label={item.nodeId != undefined ? item.nodeId.toString() : null} size={14} type={'bold'} />
                                </View>
                            </View>
                            <View style={style.oneCol}>
                                <View style={style.top}>
                                    <CText label={"NCGI"} size={8} style={style.padd2} />
                                </View>
                                <View style={style.bot}>
                                    <CText label={item.euTranCell != undefined ? item.euTranCell.toString() : null} size={14} type={'bold'} />
                                </View>
                            </View>
                            <View style={style.oneCol}>
                                <View style={style.top}>
                                    <CText label={"ENDC SSR (%)"} size={8} style={style.padd2} />
                                </View>
                                <View style={style.bot}>
                                    <CText label={item.snAdditionSr != undefined ? item.snAdditionSr.toString() : null} size={14} type={'bold'} />
                                </View>
                            </View>
                            <View style={style.oneCol}>
                                <View style={style.top}>
                                    <CText label={"ENDC CDR (%)"} size={8} style={style.padd2} />
                                </View>
                                <View style={style.bot}>
                                    <CText label={item.snDropRate != undefined ? item.snDropRate.toString() : null} size={14} type={'bold'} />
                                </View>
                            </View>
                        </View>
                        <View style={style.oneRow}>
                            <View style={style.oneCol}>
                                <View style={style.top}>
                                    <CText label={"MIMO DL RANK1 TB ratio(%)"} size={8} style={style.padd2} />
                                </View>
                                <View style={style.bot}>
                                    <CText label={item.dlRank1 != undefined ? item.dlRank1.toString() : null} size={14} type={'bold'} />
                                </View>
                            </View>
                            <View style={style.oneCol}>
                                <View style={style.top}>
                                    <CText label={"MIMO DL RANK2 TB ratio(%)"} size={8} style={style.padd2} />
                                </View>
                                <View style={style.bot}>
                                    <CText label={item.dlRank2 != undefined ? item.dlRank2.toString() : null} size={14} type={'bold'} />
                                </View>
                            </View>
                            <View style={style.oneCol}>
                                <View style={style.top}>
                                    <CText label={"MIMO DL RANK3 TB ratio(%)"} size={8} style={style.padd2} />
                                </View>
                                <View style={style.bot}>
                                    <CText label={item.dlRank3 != undefined ? item.dlRank3.toString() : null} size={14} type={'bold'} />
                                </View>
                            </View>
                            <View style={style.oneCol}>
                                <View style={style.top}>
                                    <CText label={"MIMO DL RANK4 TB ratio(%)"} size={8} style={style.padd2} />
                                </View>
                                <View style={style.bot}>
                                    <CText label={item.dlRank4 != undefined ? item.dlRank4.toString() : null} size={14} type={'bold'} />
                                </View>
                            </View>
                        </View>
                    </View>
                </TouchableOpacity>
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
    },
    top: { flex: 1 },
    bot: { flex: 2 }
});
export default memo(ItemKpi5g);