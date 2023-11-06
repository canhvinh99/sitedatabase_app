import {
    View,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    FlatList,
    Image,
    ScrollView,
    Text,
    Modal,
    Alert, Platform
} from 'react-native';
import { colors, sizes } from '../constants/theme.js';
import React, { useEffect, useState,memo } from 'react';
import CText from '../components/Text.jsx';
import SizedBox from '../components/SizedBox.jsx';
import Divider from '../components/Divider.jsx';
import icons from '../constants/icons.js';
import Icon from 'react-native-vector-icons/Feather.js';
import IconAntDesign from 'react-native-vector-icons/AntDesign.js';
import IconMaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import IconEntypo from 'react-native-vector-icons/Entypo.js';
import IconMaterialIcons from 'react-native-vector-icons/MaterialIcons.js';
import IconFontAwesome from 'react-native-vector-icons/FontAwesome';

import { formatCurrency } from 'react-native-format-currency';
import { getDetailOrder } from '../services/order.service.js';
import { searchOrder } from '../services/order.service.js';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { TYPES } from '../store/types.js';
import { convert, mappingColorStatus, mappingStatus } from '../utils/helper.js';
import { removeOrder } from '../services/order.service.js';
import CheckBox from '@react-native-community/checkbox';
import { softDelete } from '../services/order.service.js';
import Input from '../components/Input.jsx';
import Button from '../components/Button.jsx';
import { getImage } from '../services/speedtest.service.js';
import { removeSpeedTest } from '../services/speedtest.service.js';
import { getListNetworkSpeed } from '../services/speedtest.service';
import { deleteStationHouse } from '../services/stationhouse.service.js';
import { Toast } from 'react-native-toast-message/lib/src/Toast.js';
import { getLstStationHouse } from '../store/actions/stationhouse.action.js';
import RNFetchBlob from 'rn-fetch-blob';
import { getCbxOptinSetValue } from '../services/cbx.service.js';
import { getListCellSector } from '../services/cellsector.service.js';


var isDay = new Date();
const ItemStationHouse = ({
    item,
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
    return (
        <TouchableOpacity style={style.edit} key={item.id}
            onPress={async () => {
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
                    }else{
                        lstMap.push({
                            fanSectorPath: [{ latitude: parseFloat(item.latitude), longitude: parseFloat(item.longitude) }],
                            colorAzimuth : colors.OTHER,
                            cellInfo: {...item, cellCode: item.stationHouseCode}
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
            }}
        >
            {/* <TouchableOpacity style={{position:'absolute', backgroundColor: colors.red, borderRadius:20, right:2, top:2}} onPress={()=>{onDelete(item.id)}}>
                <Icon name='x' size={15} color={colors.white} style={{}} />
            </TouchableOpacity> */}
            <View style={{ flex: 1 }}>
                <View style={{ flexDirection: 'row' }}>
                    <View style={style.left}>
                        {/* <IconAntDesign name='infocirlce' size={15} color={colors.blue} style={{ paddingRight: 10 }} /> */}
                        <IconMaterialCommunityIcons name={'transmission-tower'} size={15} color={colors.blue} style={{ paddingRight: 10 }} />
                        <CText style={{ flex: 1 }} size={14} type='bold'>{languageData.STATION_HOUSE_CODE}</CText>
                    </View>
                    <View style={style.right}>
                        <CText style={{ flex: 1 }} size={14} >{item.stationHouseCode}</CText>
                    </View>
                </View>
                <View style={{ flexDirection: 'row' }}>
                    <View style={style.left}>
                        <IconEntypo name='location' size={15} color={colors.blue} style={{ paddingRight: 10 }} />
                        <CText style={{ flex: 1 }} size={14} type='bold'>{languageData.LONGITUDE}</CText>
                    </View>
                    <View style={style.right}>
                        <CText style={{ flex: 1 }} size={14} >{item.longitude}</CText>
                    </View>
                </View>
                <View style={{ flexDirection: 'row' }}>
                    <View style={style.left}>
                        <IconEntypo name='location' size={15} color={colors.blue} style={{ paddingRight: 10 }} />
                        <CText style={{ flex: 1 }} size={14} type='bold'>{languageData.LATITUDE}</CText>
                    </View>
                    <View style={style.right}>
                        <CText style={{ flex: 1 }} size={14} >{item.latitude}</CText>
                    </View>
                </View>
                <View style={{ flexDirection: 'row' }}>
                    <View style={style.left}>
                        <IconMaterialIcons name='height' size={15} color={colors.blue} style={{ paddingRight: 10 }} />
                        <CText style={{ flex: 1 }} size={14} type='bold' >{languageData.HEIGHT}</CText>
                    </View>
                    <View style={style.right}>
                        <CText style={{ flex: 1 }} size={14} >{item.height}</CText>
                    </View>
                </View>
                <View style={{ flexDirection: 'row' }}>
                    <View style={style.left}>
                        <IconAntDesign name='infocirlce' size={15} color={colors.blue} style={{ paddingRight: 10 }} />
                        <CText style={{ flex: 1 }} size={14} type='bold'>{languageData.COLUMN_TYPE}</CText>
                    </View>
                    <View style={style.right}>
                        <CText style={{ flex: 1 }} size={14} >{item.columnTypeName}</CText>
                    </View>
                </View>
                <View style={{ flexDirection: 'row' }}>
                    <View style={style.left}>
                        <IconAntDesign name='infocirlce' size={15} color={colors.blue} style={{ paddingRight: 10 }} />
                        <CText style={{ flex: 1 }} size={14} type='bold'>{languageData.MASTER_COLUMN}</CText>
                    </View>
                    <View style={style.right}>
                        <CText style={{ flex: 1 }} size={14} >{item.masterColumnCode}</CText>
                    </View>
                </View>
                {item.problem ? <View style={{ flexDirection: 'row' }}>
                    <View style={style.left}>
                        <IconMaterialCommunityIcons name='alert' size={15} color={colors.red} style={{ paddingRight: 10 }} />
                        <CText style={{ flex: 1 }} size={14} type='bold' color={colors.red}>{languageData.PROBLEM}</CText>
                    </View>
                    <View style={style.right}>
                        <CText style={{ flex: 1 }} size={14} color={colors.red}>{item.problem}</CText>
                    </View>
                </View> : null}
                {authState.admin ? <View style={{ flexDirection: 'row' }}>
                    <View style={style.left}>
                        <IconFontAwesome name='user-circle-o' size={15} color={colors.blue} style={{ paddingRight: 10 }} />
                        <CText style={{ flex: 1 }} size={14} type='bold'>{languageData.CREATED_BY}</CText>
                    </View>
                    <View style={style.right}>
                        <CText style={{ flex: 1 }} size={14} >{item.createdBy}</CText>
                    </View>
                </View> : null}
                <View style={{ flexDirection: 'row' }}>
                    <View style={style.left}>
                        <IconFontAwesome name='calendar' size={15} color={colors.blue} style={{ paddingRight: 10 }} />
                        <CText style={{ flex: 1 }} size={14} type='bold'>{languageData.CREATED_DATE}</CText>
                    </View>
                    <View style={style.right}>
                        <CText style={{ flex: 1 }} size={14} >{item.createdDatetime}</CText>
                    </View>
                </View>
                {/* {authState.admin ? <View style={{ flexDirection: 'row' }}>
                    <View style={style.left}>
                        <IconFontAwesome name='user-circle-o' size={15} color={colors.blue} style={{ paddingRight: 10 }} />
                        <CText style={{ flex: 1 }} size={14} type='bold'>{languageData.LAST_UPDATED_BY}</CText>
                    </View>
                    <View style={style.right}>
                        <CText style={{ flex: 1 }} size={14} >{item.lastUpdatedBy}</CText>
                    </View>
                </View> : null}
                <View style={{ flexDirection: 'row' }}>
                    <View style={style.left}>
                        <IconFontAwesome name='calendar' size={15} color={colors.blue} style={{ paddingRight: 10 }} />
                        <CText style={{ flex: 1 }} size={14} type='bold'>{languageData.LAST_UPDATE_DATE}</CText>
                    </View>
                    <View style={style.right}>
                        <CText style={{ flex: 1 }} size={14} >{item.lastUpdatedDatetime}</CText>
                    </View>
                </View>
                <View style={{ flexDirection: 'row' }}>
                    <View style={style.left}>
                        <Icon name='image' size={15} color={colors.blue} style={{ paddingRight: 10 }} />
                        <CText size={14} type='bold'>{languageData.IMAGE_COORDINATES_COLUMN}</CText>
                    </View>
                    <TouchableOpacity style={style.right}
                        onPress={async () => {
                            try {
                                setImage([{ url: item.imageCoordinatesColumn }, { url: item.imageColumn }, { url: item.imageStationHouse }]);
                                setIndexImg(0);
                                setVisibleModalImage(true);
                            } catch (error) {
                                setSpin(false);
                            }
                        }}
                    >
                        <CText size={14} style={{ fontSize: 14, textDecorationLine: 'underline' }} color={'blue'}>{languageData.LOOK}</CText>
                    </TouchableOpacity>
                </View>
                <View style={{ flexDirection: 'row' }}>
                    <View style={style.left}>
                        <Icon name='image' size={15} color={colors.blue} style={{ paddingRight: 10 }} />
                        <CText size={14} type='bold'>{languageData.IMAGE_COLUMN}</CText>
                    </View>
                    <TouchableOpacity style={style.right}
                        onPress={async () => {
                            try {
                                setImage([{ url: item.imageCoordinatesColumn }, { url: item.imageColumn }, { url: item.imageStationHouse }]);
                                setIndexImg(1);
                                setVisibleModalImage(true);
                            } catch (error) {
                                setSpin(false);
                            }
                        }}
                    >
                        <CText size={14} style={{ fontSize: 14, textDecorationLine: 'underline' }} color={'blue'}>{languageData.LOOK}</CText>
                    </TouchableOpacity>
                </View>
                <View style={{ flexDirection: 'row' }}>
                    <View style={style.left}>
                        <Icon name='image' size={15} color={colors.blue} style={{ paddingRight: 10 }} />
                        <CText size={14} type='bold'>{languageData.IMAGE_STATION_HOUSE}</CText>
                    </View>
                    <TouchableOpacity style={style.right}
                        onPress={async () => {
                            try {
                                setImage([{ url: item.imageCoordinatesColumn }, { url: item.imageColumn }, { url: item.imageStationHouse }]);
                                setIndexImg(2);
                                setVisibleModalImage(true);
                            } catch (error) {
                                setSpin(false);
                            }
                        }}
                    >
                        <CText size={14} style={{ fontSize: 14, textDecorationLine: 'underline' }} color={'blue'}>{languageData.LOOK}</CText>
                    </TouchableOpacity>
                </View> */}
                <View style={{ flexDirection: 'row' }}>
                    <View style={style.left}>
                        <IconFontAwesome name='user-circle-o' size={15} color={colors.blue} style={{ paddingRight: 10 }} />
                        <CText style={{ flex: 1 }} size={14} type='bold' color={mappingColorStatus(item.status)}>{languageData.STATUS}</CText>
                    </View>
                    <View style={style.right}>
                        <CText style={{ flex: 1 }} size={14} color={mappingColorStatus(item.status)}>{mappingStatus(item.status, languageData)}</CText>
                    </View>
                </View>

                {/* {(item.approvedBy && item.status == "3") ? <View style={{ flexDirection: 'row' }}>
                    <View style={style.left}>
                        <IconFontAwesome name='user-circle-o' size={15} color={colors.blue} style={{ paddingRight: 10 }} />
                        <CText style={{ flex: 1 }} size={14} type='bold' color={mappingColorStatus(item.status)}>{languageData.APPROVE_BY}</CText>
                    </View>
                    <View style={style.right}>
                        <CText style={{ flex: 1 }} size={14} color={mappingColorStatus(item.status)}>{item.approvedBy}</CText>
                    </View>
                </View> : null}
                {(item.approvedDatetime && item.status == "3") ? <View style={{ flexDirection: 'row' }}>
                    <View style={style.left}>
                        <IconFontAwesome name='user-circle-o' size={15} color={colors.blue} style={{ paddingRight: 10 }} />
                        <CText style={{ flex: 1 }} size={14} type='bold' color={mappingColorStatus(item.status)}>{languageData.APPROVE_DATETIME}</CText>
                    </View>
                    <View style={style.right}>
                        <CText style={{ flex: 1 }} size={14} color={mappingColorStatus(item.status)}>{item.approvedDatetime}</CText>
                    </View>
                </View> : null}
                {(item.reasonRefuse && item.status == "2") ? <View style={{ flexDirection: 'row' }}>
                    <View style={style.left}>
                        <IconFontAwesome name='user-circle-o' size={15} color={colors.blue} style={{ paddingRight: 10 }} />
                        <CText style={{ flex: 1 }} size={14} type='bold' color={colors.red}>{languageData.REASON_REFUSE}</CText>
                    </View>
                    <View style={style.right}>
                        <CText style={{ flex: 1 }} size={14} color={colors.red}>{item.reasonRefuse}</CText>
                    </View>
                </View> : null}
                {(item.rejectBy && item.status == "2") ? <View style={{ flexDirection: 'row' }}>
                    <View style={style.left}>
                        <IconFontAwesome name='user-circle-o' size={15} color={colors.blue} style={{ paddingRight: 10 }} />
                        <CText style={{ flex: 1 }} size={14} type='bold' color={mappingColorStatus(item.status)}>{languageData.REJECT_BY}</CText>
                    </View>
                    <View style={style.right}>
                        <CText style={{ flex: 1 }} size={14} color={mappingColorStatus(item.status)}>{item.rejectBy}</CText>
                    </View>
                </View> : null}
                {(item.rejectDatetime && item.status == "2") ? <View style={{ flexDirection: 'row' }}>
                    <View style={style.left}>
                        <IconFontAwesome name='user-circle-o' size={15} color={colors.blue} style={{ paddingRight: 10 }} />
                        <CText style={{ flex: 1 }} size={14} type='bold' color={mappingColorStatus(item.status)}>{languageData.REJECT_DATETIME}</CText>
                    </View>
                    <View style={style.right}>
                        <CText style={{ flex: 1 }} size={14} color={mappingColorStatus(item.status)}>{item.rejectDatetime}</CText>
                    </View>
                </View> : null} */}

            </View>
            <View style={{ justifyContent: 'space-around' }}>
                <TouchableOpacity style={{}}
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
                <TouchableOpacity style={{ backgroundColor: colors.red, borderRadius: 20, justifyContent: 'center', alignItems: 'center' }} onPress={() => { onDelete(item.id) }}>
                    <Icon name='x' size={18} color={colors.white} style={{}} />
                </TouchableOpacity>
            </View>
        </TouchableOpacity>
    );
};
const style = StyleSheet.create({
    edit: {
        flexDirection: 'row',
        // justifyContent: 'center',
        // alignItems: 'center',
        borderColor: colors.blue,
        borderWidth: 1,
        backgroundColor: "#FFFFCC",
        borderRadius: 10,
        margin: 2,
        padding: 10
    },
    left: {
        flex: 1, justifyContent: 'flex-start', alignItems: 'flex-start', flexDirection: 'row', paddingRight: 10
    },
    right: {
        flex: 1.3, justifyContent: 'flex-start', alignItems: 'flex-start', paddingLeft: 10
    }
});
export default memo(ItemStationHouse);