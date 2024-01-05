import { useNavigation } from '@react-navigation/native';
import React, { memo, useEffect, useRef } from 'react';
import {
    Alert,
    Animated, Platform, StyleSheet, TouchableOpacity,
    View
} from 'react-native';
import { Toast } from 'react-native-toast-message/lib/src/Toast.js';
import Icon from 'react-native-vector-icons/Feather.js';
import { useDispatch, useSelector } from 'react-redux';
import Divider from '../components/Divider.jsx';
import CText from '../components/Text.jsx';
import { colors, sizes } from '../constants/theme.js';
import { deleteCellSector } from '../services/cellsector.service.js';
import { getListStationHouse } from '../services/stationhouse.service.js';
import { getLstCellSector } from '../store/actions/cellsector.action.js';
import { convert, mappingBackgroundColorStatus, mappingColorStatus, mappingResolveStatus, mappingStatus } from '../utils/helper.js';

var isDay = new Date();
const ItemCellSector = ({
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
    const navigation = useNavigation();
    const dispatch = useDispatch();
    const { languageData, code, name, flag } = useSelector((state) => state.languageState);
    const authState = useSelector((state) => state.authState);
    const { admin } = useSelector((state) => state.authState);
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
            if (authState.userName == item.createdBy) {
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
                    text: 'Ok, chắc chắn',
                    onPress: async () => {
                        try {
                            setSpin(true);
                            const data = await deleteCellSector(id);
                            console.log(data);
                            if (data.errorCode == "0") {
                                Toast.show({
                                    type: 'success',
                                    text1: languageData.NOTIFICATION,
                                    text2: data.description,
                                    autoHide: true,
                                    visibilityTime: 2000
                                });
                                dispatch(getLstCellSector({ fromDate: convert(fromDate), toDate: convert(toDate), isAdmin: admin }));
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
        console.log(startPoint);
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
            var lstMap = [];
            let azimuth = parseFloat(item.azimuth);
            var long;
            var lat;
            if (!item.longitude || !item.latitude) {
                const { data } = await getListStationHouse({ fromDate: searchBody.fromDate, toDate: searchBody.toDate, isAdmin: admin, stationHouseCode: item.stationHouseCode, createdBy: item.createdBy });
                if (data.length && data) {
                    long = parseFloat(data[0].longitude);
                    lat = parseFloat(data[0].latitude);
                }
            } else {
                long = parseFloat(item.longitude);
                lat = parseFloat(item.latitude);
            }
            const startPoint = { ...item, latitude: lat, longitude: long };
            // Draw azimuth fan for each cell
            var rs = drawAzimuthFan(startPoint, azimuth, item.technology);
            console.log(rs);
            lstMap.push({ ...rs });
            setSpin(false);
            console.log(JSON.stringify(lstMap));
            navigation.navigate("CellSectorDetailScreen", { item: item, searchBody, listCoordinates: lstMap })

            setSpin(false);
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
                    <CText label={item.cellCode} size={20} type={'bold'} />
                    <CText size={14} color={mappingColorStatus(item.status)} type={'bold'}>{mappingStatus(item.status, languageData)}</CText>
                </View>
                <Divider />
                <View style={{ flex: 1, flexDirection: 'row', paddingHorizontal: 5 }}>
                    <TouchableOpacity style={{ flex: 1 }} onPress={() => { onViewPress() }}>
                        <View style={style.oneRow}>
                            <View style={style.oneCol}>
                                <View style={style.top}>
                                    <CText label={languageData.STATION_HOUSE_CODE} size={10} />
                                </View>
                                <View style={style.bot}>
                                    <CText label={item.stationHouseCode != undefined ? item.stationHouseCode : null} size={16} type={'bold'} />
                                </View>
                            </View>
                            <View style={style.oneCol}>
                                <View style={style.top}>
                                    <CText label={languageData.NETWORK_TECH} size={10} />
                                </View>
                                <View style={style.bot}>
                                    <CText label={item.technology != undefined ? item.technology : null} size={16} type={'bold'} />
                                </View>
                            </View>
                            <View style={style.oneCol}>
                                <View style={style.top}>
                                    <CText label={languageData.SECTOR} size={10} />
                                </View>
                                <View style={style.bot}>
                                    <CText label={item.sector != undefined ? item.sector : null} size={16} type={'bold'} />
                                </View>
                            </View>
                            <View style={style.oneCol}>
                                <View style={style.top}>
                                    <CText label={languageData.FREQUENCY_BAND} size={10} />
                                </View>
                                <View style={style.bot}>
                                    <CText label={item.frequencyBand != undefined ? item.frequencyBand : null} size={16} type={'bold'} />
                                </View>
                            </View>
                        </View>

                        <View style={style.oneRow}>

                            <View style={style.oneCol}>
                                <View style={style.top}>
                                    <CText label={languageData.AZIMUTH} size={10} />
                                </View>
                                <View style={style.bot}>
                                    <CText label={item.azimuth != undefined ? item.azimuth : null} size={16} type={'bold'} />
                                </View>
                            </View>
                            <View style={style.oneCol}>
                                <View style={style.top}>
                                    <CText label={languageData.ANTEN_TYPE} size={10} />
                                </View>
                                <View style={style.bot}>
                                    <CText label={item.antenType != undefined ? item.antenType : null} size={16} type={'bold'} />
                                </View>
                            </View>
                            {item.mechanicalTilt ? <View style={style.oneCol}>
                                <View style={style.top}>
                                    <CText label={languageData.MECHANICAL_TILT} size={10} />
                                </View>
                                <View style={style.bot}>
                                    <CText label={item.mechanicalTilt != undefined ? item.mechanicalTilt : null} size={16} type={'bold'} />
                                </View>
                            </View> : null}
                            {item.electricTilt ? <View style={style.oneCol}>
                                <View style={style.top}>
                                    <CText label={languageData.ELECTRIC_TILT} size={10} />
                                </View>
                                <View style={style.bot}>
                                    <CText label={item.electricTilt != undefined ? item.electricTilt : null} size={16} type={'bold'} />
                                </View>
                            </View> : null}
                        </View>
                        <View style={style.oneRow}>
                            <View style={style.oneCol}>
                                <View style={style.top}>
                                    <CText label={languageData.ANTEN_HIGHT_COLUMN} size={10} />
                                </View>
                                <View style={style.bot}>
                                    <CText label={item.antenHightColumn != undefined ? item.antenHightColumn : null} size={16} type={'bold'} />
                                </View>
                            </View>
                            <View style={style.oneCol}>
                                <View style={style.top}>
                                    <CText label={languageData.ANTEN_HIGHT_LAND} size={10} />
                                </View>
                                <View style={style.bot}>
                                    <CText label={item.antenHightLand != undefined ? item.antenHightLand : null} size={16} type={'bold'} />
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
                                    navigation.navigate('EditCellSectorScreen', { cellSectorDTO: item });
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
                                navigation.navigate('EditCellSectorScreen', { cellSectorDTO: item, updateDetailProgress: true });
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
        </Animated.View>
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
    bot: { flex: 2 },
    titleHeader: {
        paddingHorizontal: 10, paddingVertical: 3,
        alignItems: 'center', justifyContent: 'space-between',
        marginHorizontal: 0, marginTop: 0,
        borderTopLeftRadius: 10, borderTopRightRadius: 10
    }
});
export default memo(ItemCellSector);