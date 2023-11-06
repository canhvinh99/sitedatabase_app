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
    Alert,
    processColor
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
import { BarChart, PieChart } from 'react-native-charts-wrapper';
import { VI } from '../store/vi.js';
import DetailCountryItem from './DetailCountryItem.jsx';
import DetailProvinceItem from './DetailProvinceItem.jsx';
var isDay = new Date();
const ReportByProvince = ({
    provinceCode
}) => {
    const navigation = useNavigation();
    const dispatch = useDispatch();
    const { languageData, code, name, flag } = useSelector((state) => state.languageState);
    const { reportProvince } = useSelector((state) => state.reportState);

    return (
            <View style={style.constain}>
                {reportProvince ?
                    <View style={{ flex: 1 }}>
                        <View style={{flexDirection:'row', alignItems: 'center', justifyContent: 'flex-start', borderRadius: 10 }}>
                            <CText size={15} type={'bold'} color={'white'} style={{ borderBottomLeftRadius: 10,borderTopLeftRadius:10, padding: 5,  marginLeft: 2,backgroundColor: '#A2007C' }}>{languageData.REPORT_PROVINCE}</CText>
                            <CText size={15} type={'bold'} color={'yellow'} style={{ borderBottomRightRadius: 10,borderTopRightRadius:10, paddingVertical: 5, paddingRight:5,  backgroundColor: '#A2007C'}}>{provinceCode }</CText>
                        </View>
                        <View style={style.edit}>
                            <DetailProvinceItem />
                        </View>
                    </View>
                    : <View style={{ flex: 1 }}>
                        <CText size={15} color={'white'} style={{ borderRadius: 10, padding: 5, backgroundColor: '#A2007C', marginHorizontal: 2 }}>{languageData.NO_DATA_PROVINCE}</CText>
                    </View>}
            </View>

    );
};
const style = StyleSheet.create({
    constain: {
        flex: 1
    },
    edit: {
        flex: 1,
        flexDirection: 'column',
        // justifyContent: 'center',
        // alignItems: 'center',
        borderColor: '#E33539',
        // backgroundColor: "#FFFFCC",
        borderRadius: 10,
        marginHorizontal: 2,
    },
    chart: {
        height: sizes.height / 2
    }
});

export default ReportByProvince;