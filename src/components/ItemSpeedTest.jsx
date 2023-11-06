import {
    View,
    StyleSheet,
    TouchableOpacity,
    Alert
} from 'react-native';
import { colors } from '../constants/theme.js';
import React, { } from 'react';
import CText from '../components/Text.jsx';
import Icon from 'react-native-vector-icons/Feather.js';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { TYPES } from '../store/types.js';
import { getImage } from '../services/speedtest.service.js';
import { removeSpeedTest } from '../services/speedtest.service.js';
import { getListNetworkSpeed } from '../services/speedtest.service';
import IconFontAwesome5 from 'react-native-vector-icons/FontAwesome5.js';
import IconEntypo from 'react-native-vector-icons/Entypo.js';
import IconMaterialIcons from 'react-native-vector-icons/MaterialIcons.js';
var isDay = new Date();
const ItemSpeedTest = ({
    item,
    setBase64,
    setVisibleModalImage,
    setSpin,
    fromDate,
    toDate,
    setProvinceIdForFind, setProvinceNameForFind, setDistrictIdForFind, setdistrictNameForFind, setDate, setToDate
}) => {
    const navigation = useNavigation();
    const dispatch = useDispatch();
    const { staffId } = useSelector((state) => state.authState);
    const { languageData,code,name,flag } = useSelector((state) => state.languageState);

    // const formatDatetime = (datetime) => {
    //     const ddmmyy = datetime.slice(0, datetime.indexOf(" ")).split("-").reverse().join("/").toString();
    //     const hhmms = datetime.slice(datetime.indexOf(" "), datetime.indexOf("."));
    //     return ddmmyy + '' + hhmms;
    // };

    return (
        <View style={style.edit} key={item.id}>
            <Icon name='x' size={25} color={colors.red} style={{ position: 'absolute', right: 0 }}
                onPress={() => {
                    Alert.alert(languageData.NOTIFICATION, languageData.CONFIRM_DELETE, [
                        {
                            text: languageData.CANCEL,
                        },
                        {
                            text: languageData.ACCEPT,
                            onPress: async () => {
                                try {
                                    setSpin(true);
                                    const data = await removeSpeedTest(item.id);
                                    console.log(JSON.stringify(data));
                                    if (data.errorCode != 0) {
                                        Alert.alert(languageData.NOTIFICATION, languageData.DELETE_FAIL, [{ text: languageData.UNDERSTAND }]);
                                    } else {
                                        const lstObject = await getListNetworkSpeed(fromDate, toDate, null, null, staffId);
                                        dispatch({ type: TYPES.GET_LIST_NETWORK_SPEED, payload: { lstObject } });
                                        setProvinceIdForFind(); setProvinceNameForFind(); setDistrictIdForFind(); setdistrictNameForFind(); setDate(isDay); setToDate(isDay)
                                        Alert.alert(languageData.NOTIFICATION, languageData.DELETE_SUCCESS, [{ text: languageData.OK }]);
                                    }
                                    setSpin(false);
                                } catch (e) {
                                    Alert.alert(languageData.NOTIFICATION, languageData.SYSTEM_ERROR, [{ text: languageData.UNDERSTAND }]);
                                    setSpin(false);
                                }
                            },
                        },
                    ]);
                }}
            />
            <View style={{ flexDirection: 'row' }}>
                <View style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'flex-start', flexDirection: 'row',paddingRight:15 }}>
                    <IconEntypo name='network' size={15} color={colors.blue} style={{ paddingRight: 10 }} />
                    <CText size='small' style={{ fontSize: 14, }} type='bold'>{languageData.NETWORK}</CText>
                </View>
                <View style={{ flex: 2, justifyContent: 'flex-start', alignItems: 'flex-start', paddingLeft:15 }}>
                    <CText size='small' style={{ fontSize: 14 }} >{item.networkName}</CText>
                </View>
            </View>
            <View style={{ flexDirection: 'row' }}>
                <View style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'flex-start', flexDirection: 'row',paddingRight:15 }}>
                    <IconMaterialIcons name='network-cell' size={15} color={colors.blue} style={{ paddingRight: 10 }} />
                    <CText size='small' style={{ fontSize: 14, }} type='bold'>{languageData.NETWORK_TECH}</CText>
                </View>
                <View style={{ flex: 2, justifyContent: 'flex-start', alignItems: 'flex-start', paddingLeft:15 }}>
                    <CText size='small' style={{ fontSize: 14 }} >{item.networkTech}</CText>
                </View>
            </View>
            <View style={{ flexDirection: 'row' }}>
                <View style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'flex-start', flexDirection: 'row',paddingRight:15 }}>
                    <Icon name='map-pin' size={15} color={colors.blue} style={{ paddingRight: 10 }} />
                    <CText size='small' style={{ fontSize: 14, }} type='bold'>{languageData.PROVINCE}</CText>
                </View>
                <View style={{ flex: 2, justifyContent: 'flex-start', alignItems: 'flex-start', paddingLeft:15  }}>
                    <CText size='small' style={{ fontSize: 14 }} >{item.provinceName}</CText>
                </View>
            </View>
            <View style={{ flexDirection: 'row' }}>
                <View style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'flex-start', flexDirection: 'row',paddingRight:15 }}>
                    <Icon name='map-pin' size={15} color={colors.blue} style={{ paddingRight: 10 }} />
                    <CText size='small' style={{ fontSize: 14, }} type='bold'>{languageData.DISTRICT}</CText>
                </View>
                <View style={{ flex: 2, justifyContent: 'flex-start', alignItems: 'flex-start' , paddingLeft:15 }}>
                    <CText size='small' style={{ fontSize: 14 }} >{item.districtName}</CText>
                </View>
            </View>
            <View style={{ flexDirection: 'row' }}>
                <View style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'flex-start', flexDirection: 'row' ,paddingRight:15}}>
                    <Icon name='map-pin' size={15} color={colors.blue} style={{ paddingRight: 10 }} />
                    <CText size='small' style={{ fontSize: 14, }} type='bold'>{languageData.COMMUNE}</CText>
                </View>
                <View style={{ flex: 2, justifyContent: 'flex-start', alignItems: 'flex-start' , paddingLeft:15 }}>
                    <CText size='small' style={{ fontSize: 14 }} >{item.communeName}</CText>
                </View>
            </View>
            {item.population?<View style={{ flexDirection: 'row' }}>
                <View style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'flex-start', flexDirection: 'row',paddingRight:15 }}>
                    <IconEntypo name='man' size={15} color={colors.blue} style={{ paddingRight: 10 }} />
                    <CText size='small' style={{ fontSize: 14, }} type='bold'>{languageData.POPULATION}</CText>
                </View>
                <View style={{ flex: 2, justifyContent: 'flex-start', alignItems: 'flex-start', paddingLeft:15  }}>
                    <CText size='small' style={{ fontSize: 14 }}>{item.population}</CText>
                </View>
            </View>:null}
            <View style={{ flexDirection: 'row' }}>
                <View style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'flex-start', flexDirection: 'row',paddingRight:15 }}>
                    <IconEntypo name='download' size={15} color={colors.blue} style={{ paddingRight: 10 }} />
                    <CText size='small' style={{ fontSize: 14, }} type='bold'>{languageData.DOWNLOAD_SPEED}</CText>
                </View>
                <View style={{ flex: 2, justifyContent: 'flex-start', alignItems: 'flex-start' , paddingLeft:15 }}>
                    <CText size='small' style={{ fontSize: 14 }}>{item.downloadSpeed}</CText>
                </View>
            </View>
            <View style={{ flexDirection: 'row' }}>
                <View style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'flex-start', flexDirection: 'row',paddingRight:15 }}>
                    <IconEntypo name='upload' size={15} color={colors.blue} style={{ paddingRight: 10 }} />
                    <CText size='small' style={{ fontSize: 14, }} type='bold'>{languageData.UPLOAD_SPEED}</CText>
                </View>
                <View style={{ flex: 2, justifyContent: 'flex-start', alignItems: 'flex-start' , paddingLeft:15 }}>
                    <CText size='small' style={{ fontSize: 14 }} >{item.uploadSpeed}</CText>
                </View>
            </View>
            <View style={{ flexDirection: 'row' }}>
                <View style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'flex-start', flexDirection: 'row',paddingRight:15 }}>
                    <IconEntypo name='location' size={15} color={colors.blue} style={{ paddingRight: 10 }} />
                    <CText size='small' style={{ fontSize: 14, }} type='bold'>{languageData.LOCATION}</CText>
                </View>
                <View style={{ flex: 2, justifyContent: 'flex-start', alignItems: 'flex-start', paddingLeft:15  }}>
                    <CText size='small' style={{ fontSize: 14 }} >{item.location}</CText>
                </View>
            </View>
            <View style={{ flexDirection: 'row' }}>
                <View style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'flex-start', flexDirection: 'row',paddingRight:15 }}>
                    <IconEntypo name='image' size={15} color={colors.blue} style={{ paddingRight: 10 }} />
                    <CText size='small' style={{ fontSize: 14, }} type='bold'>{languageData.SPEEDTEST_PICTURE}</CText>
                </View>
                <TouchableOpacity style={{ flex: 2, justifyContent: 'flex-start', alignItems: 'flex-start', paddingLeft:15  }}
                    onPress={async () => {
                        try {
                            setSpin(true);
                            const data = await getImage(item.speedTestPicture);
                            console.log("ok?? ", data.errorCode)
                            if (data.errorCode == 0) {
                                setBase64(data.data);
                                setVisibleModalImage(true);
                                setSpin(false);
                            } else {
                                Alert.alert(languageData.NOTIFICATION, languageData.NOT_FIND_IMAGE, [{ text: languageData.OK }]);
                            }
                            setSpin(false);
                        } catch (error) {
                            setSpin(false);
                        }
                    }}
                >
                    <CText size='small' style={{ fontSize: 14, textDecorationLine: 'underline' }} color={'blue'}>{languageData.LOOK}</CText>
                </TouchableOpacity>
            </View>
            <View style={{ flexDirection: 'row' }}>
                <View style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'flex-start', flexDirection: 'row',paddingRight:15 }}>
                    <IconEntypo name='image' size={15} color={colors.blue} style={{ paddingRight: 10 }} />
                    <CText size='small' style={{ fontSize: 14, }} type='bold'>{languageData.GNET_PICTURE}</CText>
                </View>
                <TouchableOpacity style={{ flex: 2, justifyContent: 'flex-start', alignItems: 'flex-start', paddingLeft:15 }}
                    onPress={async () => {
                        try {
                            setSpin(true);
                            const data = await getImage(item.gnettrackPicture);
                            console.log("ok?? ", data.errorCode)
                            if (data.errorCode == 0) {
                                setBase64(data.data);
                                setVisibleModalImage(true);
                            } else {
                                Alert.alert(languageData.NOTIFICATION, languageData.NOT_FIND_IMAGE, [{ text: languageData.OK }]);
                            }
                            setSpin(false);
                        } catch (error) {
                            setSpin(false);
                        }
                    }}
                >
                    <CText size='small' style={{ fontSize: 14, textDecorationLine: 'underline' }} color={'blue'}>{languageData.LOOK}</CText>
                </TouchableOpacity>
            </View>
            <View style={{ flexDirection: 'row' }}>
                <View style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'flex-start', flexDirection: 'row',paddingRight:15 }}>
                    <IconEntypo name='calendar' size={15} color={colors.blue} style={{ paddingRight: 10 }} />
                    <CText size='small' style={{ fontSize: 14, }} type='bold'>{languageData.CREATED_DATE}</CText>
                </View>
                <View style={{ flex: 2, justifyContent: 'flex-start', alignItems: 'flex-start', paddingLeft:15  }}>
                    <CText size='small' style={{ fontSize: 14 }}>{item.createdDate}</CText>
                </View>
            </View>
            {item.notes?<View style={{ flexDirection: 'row' }}>
                <View style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'flex-start', flexDirection: 'row',paddingRight:15 }}>
                    <IconEntypo name='pencil' size={15} color={colors.blue} style={{ paddingRight: 10 }} />
                    <CText size='small' style={{ fontSize: 14, }} type='bold'>{languageData.NOTE}</CText>
                </View>
                <View style={{ flex: 2, justifyContent: 'flex-start', alignItems: 'flex-start', paddingLeft:15  }}>
                    <CText size='small' style={{ fontSize: 14 }}>{item.notes}</CText>
                </View>
            </View>:null}
        </View>
    );
};
const style = StyleSheet.create({
    edit: {
        flexDirection: 'column',
        // justifyContent: 'center',
        // alignItems: 'center',
        borderColor: colors.green,
        borderWidth: 1,
        backgroundColor: "#FFFFCC",
        borderRadius: 10,
        margin: 2,
        padding: 10
    }
});

export default ItemSpeedTest;