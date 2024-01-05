import React, { memo, useEffect, useRef } from 'react';
import {
    Alert,
    Animated,
    Platform,
    StyleSheet, TouchableOpacity,
    View
} from 'react-native';
import IconAntDesign from 'react-native-vector-icons/AntDesign.js';
import IconEntypo from 'react-native-vector-icons/Entypo.js';
import Icon from 'react-native-vector-icons/Feather.js';
import IconFontAwesome from 'react-native-vector-icons/FontAwesome';
import IconMaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import IconMaterialIcons from 'react-native-vector-icons/MaterialIcons.js';
import Divider from '../components/Divider.jsx';
import CText from '../components/Text.jsx';
import { colors, sizes } from '../constants/theme.js';

import { useNavigation } from '@react-navigation/native';
import { Toast } from 'react-native-toast-message/lib/src/Toast.js';
import { useDispatch, useSelector } from 'react-redux';
import { getListCellSector } from '../services/cellsector.service.js';
import { deleteStationHouse } from '../services/stationhouse.service.js';
import { getLstStationHouse } from '../store/actions/stationhouse.action.js';
import { convert, mappingBackgroundColorStatus, mappingColorStatus, mappingResolveStatus, mappingStatus } from '../utils/helper.js';


var isDay = new Date();
const ItemStationHouse = ({
    item,
    index,
    setImage,
    setVisibleModalImage,
    setSpin,
    fromDate,
    toDate,
    setIndexImg,
    searchBody
}) => {
    // console.log(item);
    const navigation = useNavigation();
    const dispatch = useDispatch();
    const { languageData, code, name, flag } = useSelector((state) => state.languageState);
    const { admin } = useSelector((state) => state.authState);
    const authState = useSelector((state) => state.authState);
    const translateX = useRef(new Animated.Value(50)).current;
    const opacity = useRef(new Animated.Value(0)).current;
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

    const validEdit = () => {
        if (authState.admin == 0) {
            if (authState.userName.toLowerCase() == item.createdBy?.toLowerCase()) {
                return true;
            } else {
                return false;
            }
        } else {
            return true;
        }
    };

    const onDelete = (id) => {
        Alert.alert(languageData.NOTIFICATION, languageData.CONFIRM_DELETE,
            [
                {
                    text: languageData.CONFIRM,
                    onPress: async () => {
                        try {
                            setSpin(true);
                            const data = await deleteStationHouse(id);
                            console.log(data);
                            if (data.errorCode == "0") {
                                Toast.show({
                                    type: 'success',
                                    text1: languageData.NOTIFICATION,
                                    text2: data.description,
                                    autoHide: true,
                                    visibilityTime: 2000
                                });
                                dispatch(getLstStationHouse({ fromDate: convert(fromDate), toDate: convert(toDate), isAdmin: admin }));
                            } else {
                                Toast.show({
                                    type: 'error',
                                    text1: languageData.NOTIFICATION,
                                    text2: data.description,
                                    autoHide: true,
                                    visibilityTime: 2000
                                });
                            }
                            setSpin(false);
                        } catch (e) {
                            setSpin(false);
                            Toast.show({
                                type: 'error',
                                text1: languageData.NOTIFICATION,
                                text2: languageData.SYSTEM_ERROR,
                                autoHide: true,
                                visibilityTime: 2000
                            });
                        }
                    },
                },
                {
                    text: languageData.CANCEL
                },
            ])

    };
    const drawAzimuthFan = (propData, azimuthAngle, technology) => {
        // Draw azimuth fan here...
        const startPoint = { latitude: parseFloat(propData.latitude), longitude: parseFloat(propData.longitude) };
        const fanRadius = sizes["FAN_" + propData.technology.toUpperCase()];
        const fanSector = 20;

        const startAngleRad = (azimuthAngle - fanSector / 2) * (Math.PI / 180);
        const endAngleRad = (azimuthAngle + fanSector / 2) * (Math.PI / 180);

        const fanSectorPath = [
            startPoint,
            {
                latitude: startPoint.latitude + (fanRadius * Math.cos(startAngleRad)) / (6371000 * Math.PI / 180),
                longitude: startPoint.longitude + (fanRadius * Math.sin(startAngleRad)) / (6371000 * Math.PI / 180),
            },
            {
                latitude: startPoint.latitude + (fanRadius * Math.cos(endAngleRad)) / (6371000 * Math.PI / 180),
                longitude: startPoint.longitude + (fanRadius * Math.sin(endAngleRad)) / (6371000 * Math.PI / 180),
            },
        ];
        let colorAzimuth = propData.cellColor;
        // var lst = listPolygon;
        // lst.push({ fanSectorPath, colorAzimuth: colorAzimuth ? colorAzimuth : colors.OTHER, cellInfo: propData });
        // setListPolygon([...lst]);
        return { fanSectorPath, colorAzimuth: colorAzimuth ? colorAzimuth : colors.OTHER, cellInfo: propData };
    };

    const onViewPress = async () => {
        try {
            setSpin(true);
            const { data } = await getListCellSector({ fromDate: searchBody.fromDate, toDate: searchBody.toDate, isAdmin: admin, stationHouseCode: item.stationHouseCode, createdBy: item.createdBy });
            var lstMap = [];
            console.log(data.length);

            if (data.length > 0) {
                data.forEach((e) => {
                    let azimuth = parseFloat(e.azimuth);
                    const long = parseFloat(e.longitude ? e.longitude : item.longitude);
                    const lat = parseFloat(e.latitude ? e.latitude : item.latitude);
                    const startPoint = { ...e, latitude: lat, longitude: long };
                    // Draw azimuth fan for each cell
                    var rs = drawAzimuthFan(startPoint, azimuth, e.technology);
                    lstMap.push({ ...rs });
                });
            } else {
                lstMap.push({
                    fanSectorPath: [{ latitude: parseFloat(item.latitude), longitude: parseFloat(item.longitude) }],
                    colorAzimuth: colors.OTHER,
                    cellInfo: { ...item, cellCode: item.stationHouseCode }
                });
            }

            //sắp xếp theo thứ tự 4G,3G,2G
            const customSort = (a, b) => {
                const techOrder = { "4G": 0, "3G": 1, "2G": 2 };
                return techOrder[a.cellInfo.technology] - techOrder[b.cellInfo.technology];
            };
            lstMap.sort((a, b) => customSort(a, b));

            setSpin(false);
            navigation.navigate("StationHouseDetailScreen", { item: item, searchBody, listCoordinates: lstMap, listCellSectorOfStationHouse: data })
        } catch (e) {
            setSpin(false);
            throw e;
        }
    };

    return (
        <Animated.View
            style={[style.ani, { opacity, transform: [{ translateX }] }]}
        >
            <View style={style.edit} key={item.id}>
                <View style={[style.oneRow, style.titleHeader, { backgroundColor: mappingBackgroundColorStatus(item.status) }]}>
                    <CText label={item.stationHouseCode} size={20} type={'bold'} />
                    <CText size={14} color={mappingColorStatus(item.status)} type={'bold'}>{mappingStatus(item.status, languageData)}</CText>
                </View>
                <Divider />
                <View style={{ flex: 1, flexDirection: 'row', paddingHorizontal: 5 }}>
                    <TouchableOpacity style={{ flex: 1 }} onPress={() => { onViewPress() }}>
                        <View style={style.oneRow}>
                            <View style={style.oneCol}>
                                <View style={style.top}>
                                    <CText label={languageData.LONGITUDE} size={10} />
                                </View>
                                <View style={style.bot}>
                                    <CText label={item.longitude != undefined ? item.longitude : null} size={16} type={'bold'} />
                                </View>
                            </View>
                            <View style={style.oneCol}>
                                <View style={style.top}>
                                    <CText label={languageData.LATITUDE} size={10} />
                                </View>
                                <View style={style.bot}>
                                    <CText label={item.latitude != undefined ? item.latitude : null} size={16} type={'bold'} />
                                </View>
                            </View>
                            <View style={style.oneCol}>
                                <View style={style.top}>
                                    <CText label={languageData.MASTER_COLUMN} size={10} />
                                </View>
                                <View style={style.bot}>
                                    <CText label={item.masterColumnCode != undefined ? item.masterColumnCode : null} size={16} type={'bold'} />
                                </View>
                            </View>
                        </View>
                        <View style={style.oneRow}>
                            <View style={style.oneCol}>
                                <View style={style.top}>
                                    <CText label={languageData.HEIGHT} size={10} />
                                </View>
                                <View style={style.bot}>
                                    <CText label={item.height != undefined ? item.height : null} size={16} type={'bold'} />
                                </View>
                            </View>
                            <View style={style.oneCol}>
                                <View style={style.top}>
                                    <CText label={languageData.COLUMN_TYPE} size={10} />
                                </View>
                                <View style={style.bot}>
                                    <CText label={item.columnTypeName != undefined ? item.columnTypeName : null} size={16} type={'bold'} />
                                </View>
                            </View>
                            {item.status == 3 ? <View style={style.oneCol}>
                                <View style={style.top}>
                                    <CText label={languageData.RESOLVE_STATUS} size={10} />
                                </View>
                                <View style={style.bot}>
                                    <CText label={mappingResolveStatus(item.resolveStatus, languageData)} size={16} type={'bold'} color={mappingColorStatus(item.resolveStatus)} />
                                </View>
                            </View> : null}
                        </View>
                        <View style={style.oneRow}>
                            {item.groupProblemName ? <View style={style.oneCol}>
                                <View style={style.top}>
                                    <CText label={languageData.GROUP_PROBLEM} size={10} />
                                </View>
                                <View style={style.bot}>
                                    <CText label={item.groupProblemName != undefined ? item.groupProblemName : null} size={16} type={'bold'} color={colors.red} />
                                </View>
                            </View> : null}
                            {item.problem ? <View style={style.oneCol}>
                                <View style={style.top}>
                                    <CText label={languageData.PROBLEM} size={10} />
                                </View>
                                <View style={style.bot}>
                                    <CText label={item.problem != undefined ? item.problem : null} size={16} type={'bold'} color={colors.red} />
                                </View>
                            </View> : null}
                        </View>
                        {authState.admin ?
                            <>
                                <Divider />
                                <View style={style.oneRow}>

                                    <View style={style.oneCol}>
                                        <View style={style.top}>
                                            <CText label={languageData.CREATED_DATE} size={10} />
                                        </View>
                                        <View style={style.bot}>
                                            <CText label={item.createdDatetime != undefined ? item.createdDatetime : null} size={16} type={'bold'} />
                                        </View>
                                    </View>
                                    <View style={style.oneCol}>
                                        <View style={style.top}>
                                            <CText label={languageData.CREATED_BY} size={10} />
                                        </View>
                                        <View style={style.bot}>
                                            <CText label={item.createdBy != undefined ? item.createdBy : null} size={16} type={'bold'} />
                                        </View>
                                    </View>
                                </View>
                            </>
                            : null}
                    </TouchableOpacity>
                    <View style={{ justifyContent: 'space-around', paddingHorizontal: 5 }}>
                        <TouchableOpacity style={{ display: validEdit() ? 'flex' : 'none' }}
                            onPress={async () => {
                                try {
                                    setSpin(true);
                                    navigation.navigate('EditStationHouseScreen', { stationHouseDTO: item });
                                    setSpin(false);
                                } catch (e) {
                                    setSpin(false);
                                    throw e;
                                }
                            }}
                        >
                            <Icon name='edit' size={20} color={colors.green} style={{}} />
                        </TouchableOpacity>
                        <TouchableOpacity style={{ opacity: item.status == 3 && validEdit() ? 1 : 0 }} disabled={item.status != 3}
                            onPress={() => {
                                setSpin(true);
                                navigation.navigate('EditStationHouseScreen', { stationHouseDTO: item, updateDetailProgress: true });
                                setSpin(false);
                            }}>
                            <Icon name='codesandbox' size={20} color={colors.blue} style={{}} />
                        </TouchableOpacity>
                        <TouchableOpacity style={{ backgroundColor: colors.red, borderRadius: 20, justifyContent: 'center', alignItems: 'center', display: validEdit() ? 'flex' : 'none' }}
                            onPress={() => { onDelete(item.id) }}>
                            <Icon name='x' size={18} color={colors.white} style={{}} />
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Animated.View >

    );
};
const style = StyleSheet.create({
    edit: {
        // flex:1,
        // padding: 5,
        marginBottom: 8
    },
    ani: {
        elevation: Platform.OS === 'android' ? 7 : 3,
        shadowColor: 'gray',
        shadowOffset: { width: 5, height: 5 },
        shadowOpacity: 1,
        shadowRadius: 8,
        borderColor: colors.blue,
        borderWidth: 0.5,
        backgroundColor: "white",
        borderRadius: 10,
        margin: 5,
    },
    left: {
        flex: 1, justifyContent: 'flex-start', alignItems: 'flex-start', flexDirection: 'row', paddingRight: 10
    },
    right: {
        flex: 1.3, justifyContent: 'flex-start', alignItems: 'flex-start', paddingLeft: 10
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
    top: { flex: 1, justifyContent: 'flex-end' },
    bot: { flex: 2, justifyContent: 'flex-start' },
    titleHeader: {
        paddingHorizontal: 10, paddingVertical: 3,
        alignItems: 'center', justifyContent: 'space-between',
        marginHorizontal: 0, marginTop: 0,
        borderTopLeftRadius: 10, borderTopRightRadius: 10
    }
});
export default memo(ItemStationHouse);