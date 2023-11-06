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
    Alert
} from 'react-native';
import { colors, sizes } from '../constants/theme.js';
import React, { useEffect, useState } from 'react';
import CText from '../components/Text.jsx';
import SizedBox from '../components/SizedBox.jsx';
import Divider from '../components/Divider.jsx';
import icons from '../constants/icons.js';
import Icon from 'react-native-vector-icons/Feather.js';
import IconFontAwesome5 from 'react-native-vector-icons/FontAwesome5.js';
import IconEntypo from 'react-native-vector-icons/Entypo.js';
import { formatCurrency } from 'react-native-format-currency';
import { getDetailOrder } from '../services/order.service.js';
import { searchOrder } from '../services/order.service.js';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { TYPES } from '../store/types.js';
import { convert } from '../utils/helper.js';
import { removeOrder } from '../services/order.service.js';
import CheckBox from '@react-native-community/checkbox';
import { softDelete } from '../services/order.service.js';
import Input from '../components/Input.jsx';
import Button from '../components/Button.jsx';
import { getImage } from '../services/speedtest.service.js';
import { removeSpeedTest } from '../services/speedtest.service.js';
import { getListNetworkSpeed } from '../services/speedtest.service';

var isDay = new Date();
const ItemGnettrack = ({
    item,
    setBase64,
    setVisibleModalImage,
    setSpin,
    fromDate,
    toDate
}) => {
    const navigation = useNavigation();
    const dispatch = useDispatch();
    const { languageData,code,name,flag } = useSelector((state) => state.languageState);

    // const formatDatetime = (datetime) => {
    //     const ddmmyy = datetime.slice(0, datetime.indexOf(" ")).split("-").reverse().join("/").toString();
    //     const hhmms = datetime.slice(datetime.indexOf(" "), datetime.indexOf("."));
    //     return ddmmyy + '' + hhmms;
    // };

    return (
        <TouchableOpacity style={style.edit} key={item.id}
            onPress={()=>{navigation.navigate('EditGNettrackScreen',{gnettrack: item})}}
        >
            <View style={{ flexDirection: 'row' }}>
                <View style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'flex-start', flexDirection:'row' }}>
                    <Icon name='map-pin' size={15} color={colors.blue} style={{paddingRight:10}}/>
                    <CText size='small' style={{ fontSize: 14}} type='bold'>{languageData.PROVINCE}</CText>
                </View>
                <View style={{ flex: 1.5, justifyContent: 'flex-start', alignItems: 'flex-start' }}>
                    <CText size='small' style={{ fontSize: 14 }} >{item.provinceName}</CText>
                </View>
            </View>
            <View style={{ flexDirection: 'row' }}>
                <View style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'flex-start', flexDirection:'row' }}>
                    <Icon name='map-pin' size={15} color={colors.blue} style={{paddingRight:10}}/>
                    <CText size='small' style={{ fontSize: 14}} type='bold'>{languageData.DISTRICT}</CText>
                </View>
                <View style={{ flex: 1.5, justifyContent: 'flex-start', alignItems: 'flex-start' }}>
                    <CText size='small' style={{ fontSize: 14 }} >{item.districtName}</CText>
                </View>
            </View>
            {item.communeName?<View style={{ flexDirection: 'row' }}>
                <View style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'flex-start', flexDirection:'row' }}>
                    <Icon name='map-pin' size={15} color={colors.blue} style={{paddingRight:10}}/>
                    <CText size='small' style={{ fontSize: 14}} type='bold'>{languageData.COMMUNE}</CText>
                </View>
                <View style={{ flex: 1.5, justifyContent: 'flex-start', alignItems: 'flex-start' }}>
                    <CText size='small' style={{ fontSize: 14 }} >{item.communeName}</CText>
                </View>
            </View>:null}
            <View style={{ flexDirection: 'row' }}>
                <View style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'flex-start',flexDirection:'row'  }}>
                    <IconEntypo name='folder' size={15} color={colors.blue} style={{paddingRight:10}}/>
                    <CText size='small' style={{ fontSize: 14, }} type='bold'>{languageData.FILE_NAME}</CText>
                </View>
                <View style={{ flex: 1.5, justifyContent: 'flex-start', alignItems: 'flex-start' }}>
                    <CText size='small' style={{ fontSize: 14 }} >{item.oriFileName}</CText>
                </View>
            </View>
            <View style={{ flexDirection: 'row' }}>
                <View style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'flex-start',flexDirection:'row' }}>
                <IconEntypo name='calendar' size={15} color={colors.blue} style={{paddingRight:10}}/>
                    <CText size='small' style={{ fontSize: 14, }} type='bold'>{languageData.CREATED_DATE}</CText>
                </View>
                <View style={{ flex: 1.5, justifyContent: 'flex-start', alignItems: 'flex-start' }}>
                    <CText size='small' style={{ fontSize: 14 }} >{item.createdDate}</CText>
                </View>
            </View>
        </TouchableOpacity>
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

export default ItemGnettrack;