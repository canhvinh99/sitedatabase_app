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
import IconIonicons from 'react-native-vector-icons/Ionicons';
import IconFontisto from 'react-native-vector-icons/Fontisto.js';
import IconMaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import IconMaterialIcons from 'react-native-vector-icons/MaterialIcons.js';
import IconFontAwesome from 'react-native-vector-icons/FontAwesome';
import IconEntypo from 'react-native-vector-icons/Entypo.js';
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
import { deleteStationHouse, getListStationHouse } from '../services/stationhouse.service.js';
import { Toast } from 'react-native-toast-message/lib/src/Toast.js';
import { getLstStationHouse } from '../store/actions/stationhouse.action.js';
import { deleteCellSector } from '../services/cellsector.service.js';
import { getLstCellSector } from '../store/actions/cellsector.action.js';
import RNFetchBlob from 'rn-fetch-blob';
import { getCbxOptinSetValue } from '../services/cbx.service.js';

var isDay = new Date();
const ItemCellSector = ({
    item,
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
    return (
        <TouchableOpacity style={style.edit} key={item.id}
            onPress={async () => {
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
            }}
        >
            {/* <TouchableOpacity style={{position:'absolute', backgroundColor: colors.red, borderRadius:20, right:2, top:2}} onPress={()=>{onDelete(item.id)}}>
                <Icon name='x' size={15} color={colors.white} style={{}} />
            </TouchableOpacity> */}
            <View style={{ flex: 1 }}>
                <View style={{ flexDirection: 'row' }}>
                    <View style={style.left}>
                        <IconIonicons name='cellular' size={15} color={colors.blue} style={{ paddingRight: 10 }} />
                        <CText style={{ flex: 1 }} size={14} type='bold'>{languageData.CELL_CODE}</CText>
                    </View>
                    <View style={style.right}>
                        <CText style={{ flex: 1 }} size={14} >{item.cellCode}</CText>
                    </View>
                </View>
                <View style={{ flexDirection: 'row' }}>
                    <View style={style.left}>
                        <IconMaterialCommunityIcons name={'transmission-tower'} size={15} color={colors.blue} style={{ paddingRight: 10 }} />
                        <CText style={{ flex: 1 }} size={14} type='bold'>{languageData.STATION_HOUSE_CODE}</CText>
                    </View>
                    <View style={style.right}>
                        <CText style={{ flex: 1 }} size={14} >{item.stationHouseCode}</CText>
                    </View>
                </View>
                <View style={{ flexDirection: 'row' }}>
                    <View style={style.left}>
                        <IconEntypo name='network' size={15} color={colors.blue} style={{ paddingRight: 10 }} />
                        <CText style={{ flex: 1 }} size={14} type='bold'>{languageData.NETWORK_TECH}</CText>
                    </View>
                    <View style={style.right}>
                        <CText style={{ flex: 1 }} size={14} >{item.technology}</CText>
                    </View>
                </View>
                <View style={{ flexDirection: 'row' }}>
                    <View style={style.left}>
                        <IconAntDesign name='infocirlce' size={15} color={colors.blue} style={{ paddingRight: 10 }} />
                        <CText style={{ flex: 1 }} size={14} type='bold'>{languageData.SECTOR}</CText>
                    </View>
                    <View style={style.right}>
                        <CText style={{ flex: 1 }} size={14} >{item.sector}</CText>
                    </View>
                </View>
                <View style={{ flexDirection: 'row' }}>
                    <View style={style.left}>
                        <IconFontisto name='heartbeat-alt' size={15} color={colors.blue} style={{ paddingRight: 10 }} />
                        <CText style={{ flex: 1 }} size={14} type='bold'>{languageData.FREQUENCY_BAND}</CText>
                    </View>
                    <View style={style.right}>
                        <CText style={{ flex: 1 }} size={14} >{item.frequencyBand}</CText>
                    </View>
                </View>
                <View style={{ flexDirection: 'row' }}>
                    <View style={style.left}>
                        <IconMaterialIcons name='height' size={15} color={colors.blue} style={{ paddingRight: 10 }} />
                        <CText style={{ flex: 1 }} size={14} type='bold' >{languageData.ANTEN_HIGHT_COLUMN}</CText>
                    </View>
                    <View style={style.right}>
                        <CText style={{ flex: 1 }} size={14} >{item.antenHightColumn}</CText>
                    </View>
                </View>
                <View style={{ flexDirection: 'row' }}>
                    <View style={style.left}>
                        <IconMaterialIcons name='height' size={15} color={colors.blue} style={{ paddingRight: 10 }} />
                        <CText style={{ flex: 1 }} size={14} type='bold' >{languageData.ANTEN_HIGHT_LAND}</CText>
                    </View>
                    <View style={style.right}>
                        <CText style={{ flex: 1 }} size={14} >{item.antenHightLand}</CText>
                    </View>
                </View>
                <View style={{ flexDirection: 'row' }}>
                    <View style={style.left}>
                        <IconMaterialCommunityIcons name='angle-right' size={15} color={colors.blue} style={{ paddingRight: 10 }} />
                        <CText style={{ flex: 1 }} size={14} type='bold'>{languageData.AZIMUTH}</CText>
                    </View>
                    <View style={style.right}>
                        <CText style={{ flex: 1 }} size={14} >{item.azimuth}</CText>
                    </View>
                </View>
                {item.mechanicalTilt ? <View style={{ flexDirection: 'row' }}>
                    <View style={style.left}>
                        <IconMaterialCommunityIcons name='image-filter-tilt-shift' size={15} color={colors.blue} style={{ paddingRight: 10 }} />
                        <CText style={{ flex: 1 }} size={14} type='bold'>{languageData.MECHANICAL_TILT}</CText>
                    </View>
                    <View style={style.right}>
                        <CText style={{ flex: 1 }} size={14} >{item.mechanicalTilt}</CText>
                    </View>
                </View> : null}
                {item.electricTilt ? <View style={{ flexDirection: 'row' }}>
                    <View style={style.left}>
                        <IconMaterialCommunityIcons name='image-filter-tilt-shift' size={15} color={colors.blue} style={{ paddingRight: 10 }} />
                        <CText style={{ flex: 1 }} size={14} type='bold'>{languageData.ELECTRIC_TILT}</CText>
                    </View>
                    <View style={style.right}>
                        <CText style={{ flex: 1 }} size={14} >{item.electricTilt}</CText>
                    </View>
                </View> : null}
                <View style={{ flexDirection: 'row' }}>
                    <View style={style.left}>
                        <IconMaterialCommunityIcons name='antenna' size={15} color={colors.blue} style={{ paddingRight: 10 }} />
                        <CText style={{ flex: 1 }} size={14} type='bold'>{languageData.ANTEN_TYPE}</CText>
                    </View>
                    <View style={style.right}>
                        <CText style={{ flex: 1 }} size={14} >{item.antenType}</CText>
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
                        <CText style={{ flex: 1 }} size={14} type='bold'>{languageData.IMAGE_ANTEN}</CText>
                    </View>
                    <TouchableOpacity style={style.right}
                        onPress={async () => {
                            try {
                                // setSpin(true);
                                // const data = await getImage(item.imageCoordinatesColumn);
                                // console.log("ok?? ", data.errorCode)
                                // if (data.errorCobackgroundColor: colors.red, borderRadius:20) {
                                //     setImage([{ url: "https://183.182.118.7:9093/assets/media/logos/The-Unitel-Logo-Light.png" }]);
                                //     setVisibleModalImage(true);
                                //     setSpin(false);
                                // } else {
                                //     Alert.alert(languageData.NOTIFICATION, languageData.NOT_FIND_IMAGE, [{ text: languageData.OK }]);
                                // }
                                // setSpin(false);
                                var imageList = [];
                                imageList.push({ url: item.imageAnten });
                                if (item.imageMechanicalTilt) {
                                    imageList.push({ url: item.imageMechanicalTilt });
                                }
                                if (item.imageElectricTilt) {
                                    imageList.push({ url: item.imageElectricTilt });
                                }
                                imageList.push({ url: item.imageAzimuth });
                                setIndexImg(0);
                                setImage([...imageList]);
                                setVisibleModalImage(true);
                            } catch (error) {
                                setSpin(false);
                            }
                        }}
                    >
                        <CText size={14} style={{ fontSize: 14, textDecorationLine: 'underline' }} color={'blue'}>{languageData.LOOK}</CText>
                    </TouchableOpacity>
                </View>
                {item.imageMechanicalTilt ? <View style={{ flexDirection: 'row' }}>
                    <View style={style.left}>
                        <Icon name='image' size={15} color={colors.blue} style={{ paddingRight: 10 }} />
                        <CText size={14} type='bold'>{languageData.IMAGE_MECHANICAL_TILT}</CText>
                    </View>
                    <TouchableOpacity style={style.right}
                        onPress={async () => {
                            try {
                                // setSpin(true);
                                // const data = await getImage(item.imageCoordinatesColumn);
                                // console.log("ok?? ", data.errorCode)
                                // if (data.errorCobackgroundColor: colors.red, borderRadius:20) {
                                //     setImage([{ url: "https://183.182.118.7:9093/assets/media/logos/The-Unitel-Logo-Light.png" }]);
                                //     setVisibleModalImage(true);
                                //     setSpin(false);
                                // } else {
                                //     Alert.alert(languageData.NOTIFICATION, languageData.NOT_FIND_IMAGE, [{ text: languageData.OK }]);
                                // }
                                // setSpin(false);
                                var imageList = [];
                                imageList.push({ url: item.imageAnten });
                                if (item.imageMechanicalTilt) {
                                    imageList.push({ url: item.imageMechanicalTilt });
                                }
                                if (item.imageElectricTilt) {
                                    imageList.push({ url: item.imageElectricTilt });
                                }
                                imageList.push({ url: item.imageAzimuth });
                                setIndexImg(1);
                                setImage([...imageList]);
                                setVisibleModalImage(true);
                            } catch (error) {
                                setSpin(false);
                            }
                        }}
                    >
                        <CText size={14} style={{ fontSize: 14, textDecorationLine: 'underline' }} color={'blue'}>{languageData.LOOK}</CText>
                    </TouchableOpacity>
                </View> : null}
                {item.imageElectricTilt ? <View style={{ flexDirection: 'row' }}>
                    <View style={style.left}>
                        <Icon name='image' size={15} color={colors.blue} style={{ paddingRight: 10 }} />
                        <CText size={14} type='bold'>{languageData.IMAGE_ELECTRIC_TILT}</CText>
                    </View>
                    <TouchableOpacity style={style.right}
                        onPress={async () => {
                            try {
                                // setSpin(true);
                                // const data = await getImage(item.imageCoordinatesColumn);
                                // console.log("ok?? ", data.errorCode)
                                // if (data.errorCobackgroundColor: colors.red, borderRadius:20) {
                                //     setImage([{ url: "https://183.182.118.7:9093/assets/media/logos/The-Unitel-Logo-Light.png" }]);
                                //     setVisibleModalImage(true);
                                //     setSpin(false);
                                // } else {
                                //     Alert.alert(languageData.NOTIFICATION, languageData.NOT_FIND_IMAGE, [{ text: languageData.OK }]);
                                // }
                                // setSpin(false);
                                var imageList = [];
                                imageList.push({ url: item.imageAnten });
                                if (item.imageMechanicalTilt) {
                                    imageList.push({ url: item.imageMechanicalTilt });
                                    setIndexImg(2);
                                } else {
                                    setIndexImg(1);
                                }
                                imageList.push({ url: item.imageElectricTilt });
                                imageList.push({ url: item.imageAzimuth });
                                setImage([...imageList]);
                                setVisibleModalImage(true);
                            } catch (error) {
                                setSpin(false);
                            }
                        }}
                    >
                        <CText size={14} style={{ fontSize: 14, textDecorationLine: 'underline' }} color={'blue'}>{languageData.LOOK}</CText>
                    </TouchableOpacity>
                </View> : null}
                <View style={{ flexDirection: 'row' }}>
                    <View style={style.left}>
                        <Icon name='image' size={15} color={colors.blue} style={{ paddingRight: 10 }} />
                        <CText style={{ flex: 1 }} size={14} type='bold'>{languageData.IMAGE_AZIMUTH}</CText>
                    </View>
                    <TouchableOpacity style={style.right}
                        onPress={async () => {
                            try {
                                // setSpin(true);
                                // const data = await getImage(item.imageCoordinatesColumn);
                                // console.log("ok?? ", data.errorCode)
                                // if (data.errorCobackgroundColor: colors.red, borderRadius:20) {
                                //     setImage([{ url: "https://183.182.118.7:9093/assets/media/logos/The-Unitel-Logo-Light.png" }]);
                                //     setVisibleModalImage(true);
                                //     setSpin(false);
                                // } else {
                                //     Alert.alert(languageData.NOTIFICATION, languageData.NOT_FIND_IMAGE, [{ text: languageData.OK }]);
                                // }
                                // setSpin(false);
                                var imageList = [];
                                imageList.push({ url: item.imageAnten });
                                if (item.imageMechanicalTilt) {
                                    imageList.push({ url: item.imageMechanicalTilt });
                                }
                                if (item.imageElectricTilt) {
                                    imageList.push({ url: item.imageElectricTilt });
                                }
                                imageList.push({ url: item.imageAzimuth });
                                setIndexImg(imageList.length - 1);
                                setImage([...imageList]);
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
        flex: 1, justifyContent: 'flex-start', alignItems: 'flex-start', flexDirection: 'row', marginRight: 5
    },
    right: {
        flex: 1.3, justifyContent: 'flex-start', alignItems: 'flex-start', marginLeft: 5
    }
});
export default memo(ItemCellSector);