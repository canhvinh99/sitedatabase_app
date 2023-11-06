import React, { useState, useCallback, useEffect } from 'react';
import {
    View,
    StyleSheet,
    Image,
    TouchableOpacity, Modal, FlatList, TextInput, Alert, Text, ActivityIndicator,
    ScrollView
} from 'react-native';
import { colors, sizes } from '../constants/theme';
import { useDispatch, useSelector } from 'react-redux';
import TopNavigation from '../components/TopNavigation.jsx';
import Container from '../components/Container.jsx';
import IconFontAwesome5 from 'react-native-vector-icons/FontAwesome5.js';
import CText from '../components/Text.jsx';
import SizedBox from '../components/SizedBox.jsx';
import Divider from '../components/Divider.jsx';
import icons from '../constants/icons.js';
import Icon from 'react-native-vector-icons/Feather.js';
import TopNavigationIcon from '../components/TopNavigationIcon.jsx';
import Input from '../components/Input.jsx';
import Button from '../components/Button.jsx';
import { getLstCommune, getLstDistrict, getLstProvince } from '../store/actions/location.action';
import { setTempDistrict, setTempProvince, setTemp, setTempCommune } from '../store/actions/location.action';
import { convert, convertMMYYY, convert01MMYY } from '../utils/helper.js';
import { TYPES } from '../store/types.js';
import IconFontAwesome from 'react-native-vector-icons/FontAwesome.js';
import ReportByCountry from '../components/ReportByCountry';
import ReportByProvince from '../components/ReportByProvince';
import ReportByDistrict from '../components/ReportByDistrict';
import IconMaterialIcons from 'react-native-vector-icons/MaterialIcons.js';
import DatePicker from 'react-native-date-picker';
import MonthPicker from 'react-native-month-year-picker';
import { getReportByCountryClient } from '../store/actions/report.action';
import { getReportByCountry, getReportByProvince, getReportByDistrict, getReportByCommune } from '../services/report.service';
import ReportByCommune from '../components/ReportByCommune';

var isDay = new Date();
function ReportToGeneralManagerScreen({ navigation }) {
    const dispatch = useDispatch();
    React.useEffect(() => {
        dispatch(getLstProvince());
        dispatch({ type: TYPES.RE_SET_LANGUAGE });
        // dispatch(getReportByCountryClient(convert01MMYY(date)));
    }, []);
    const { listProvince, listDistrict, templistProvince, templistDistrict, listCommune, templistCommune } = useSelector((state) => state.locationState);
    const { userDistrictName, userProvinceName, userProvinceId, userDistrictId, staffId, userName, userDistrictCode, userProvinceCode } = useSelector((state) => state.authState);
    const { languageData, code, name, flag } = useSelector((state) => state.languageState);
    const [loading, setLoading] = useState(false);
    const [provinceId, setProvinceId] = useState(userProvinceId);
    const [districtId, setDistrictId] = useState(userDistrictId);
    const [provinceName, setProvinceName] = useState(userProvinceName);
    const [districtName, setDistrictName] = useState(userDistrictName);
    const [districtCode, setDistrictCode] = useState(userDistrictCode);
    const [provinceCode, setProvinceCode] = useState(userProvinceCode);
    const [communeId, setCommuneId] = useState();
    const [communeName, setCommuneName] = useState();
    const [communeCode, setCommuneCode] = useState();
    const [createdBy, setCreatedBy] = useState('VinhNC');
    const [visibleModalProvince, setVisibleModalProvince] = useState(false);
    const [visibleModalDistrict, setVisibleModalDistrict] = useState(false);
    const [visibleModalCommune, setVisibleModalCommune] = useState(false);
    const [displayComboBox, setDisplayComboBox] = useState(true);
    const [error, setError] = useState();
    const day = new Date;
    const [date, setDate] = useState(isDay);
    const [toDate, setToDate] = useState(isDay);
    const [fromDateOpen, setFromDateOpen] = useState(false);
    const [toDateOpen, setToDateOpen] = useState(false);
    const [fileResponse, setFileResponse] = useState([]);
    const { } = useSelector((state) => state.authState);


    const handleSearchProvince = (value) => {
        const custFind = listProvince.filter((item) => {
            return item.provinceName.toLowerCase().includes(value.toLowerCase()) || item.provinceCode.toLowerCase().includes(value.toLowerCase());
        }
        );
        dispatch(setTempProvince(custFind));
    };
    const handleSearchDistrict = (value) => {
        const custFind = listDistrict.filter((item) => {
            return item.districtName.toLowerCase().includes(value.toLowerCase()) || item.districtCode.toLowerCase().includes(value.toLowerCase());
        }
        );
        dispatch(setTempDistrict(custFind));
    };
    const handleSearchCommune = (value) => {
        const custFind = listCommune.filter((item) => {
            return item.name.toLowerCase().includes(value.toLowerCase()) || item.code.toLowerCase().includes(value.toLowerCase());
        }
        );
        dispatch(setTempCommune(custFind));
    };
    const onGetReportByMonthPressed = async (newDate) => {
        try {
            setError();
            setLoading(true);
            const { data } = await getReportByCountry(convert01MMYY(newDate));
            dispatch({ type: TYPES.GET_REPORT_BY_COUNTRY, payload: { data } });
            if (provinceId) {
                const a = await getReportByProvince(convert01MMYY(newDate), provinceId);
                dispatch({ type: TYPES.GET_REPORT_BY_PROVINCE, payload: { data: a.data } });
            }

            if (districtId) {
                const b = await getReportByDistrict(convert01MMYY(newDate), districtId);
                dispatch({ type: TYPES.GET_REPORT_BY_DISTRICT, payload: { data: b.data } });
            }
            if(communeId && districtId){
                const c = await getReportByCommune(convert01MMYY(newDate),districtId, communeId);
                console.log("getReportByCommune",c);

                dispatch({ type: TYPES.GET_REPORT_BY_COMMUNE, payload: { data:c.data } });
            }

            setLoading(false);

        } catch (e) {
            setLoading(false);
            throw e
        }
    };
    const onGetReportByProvinceIdPressed = async (newProvinceId) => {
        try {
            setError();
            setLoading(true);
            const { data } = await getReportByProvince(convert01MMYY(date), newProvinceId);
            dispatch({ type: TYPES.GET_REPORT_BY_PROVINCE, payload: { data } });
            setLoading(false);

        } catch (e) {
            setLoading(false);
            throw e
        }
    };
    const onGetReportByDistrictIdPressed = async (newDistrictId) => {
        try {
            setError();
            setLoading(true);
            const { data } = await getReportByDistrict(convert01MMYY(date), newDistrictId);
            dispatch({ type: TYPES.GET_REPORT_BY_DISTRICT, payload: { data } });
            setLoading(false);
        } catch (e) {
            setLoading(false);
            throw e
        }
    };
    const onGetReportByCommuneIdPressed = async (newCommuneId) => {
        try {
            setError();
            setLoading(true);
            const { data } = await getReportByCommune(convert01MMYY(date),districtId, newCommuneId);
            dispatch({ type: TYPES.GET_REPORT_BY_COMMUNE, payload: { data } });
            setLoading(false);
        } catch (e) {
            setLoading(false);
            throw e
        }
    };
    const onValueChange = (event, newDate) => {
        switch (event) {
            case 'dateSetAction':
                // onSuccess(newDate);
                setFromDateOpen(false);
                onGetReportByMonthPressed(newDate);
                setDate(newDate);

                break;
            case 'neutralAction':
                // onNeutral(newDate);
                setFromDateOpen(false)
                onGetReportByMonthPressed(newDate);
                setDate(newDate);

                break;
            case 'dismissedAction':
            default:
                setFromDateOpen(false); //when ACTION_DISMISSED new date will be undefined
        }
    };

    return (
        <Container style={style.container}>
            <TopNavigation
                style={{ backgroundColor: '#f49e2b' }}
                title={languageData.REPORT_GENERAL_MANAGER}
                leftAction={
                    <TopNavigationIcon
                        style={{ backgroundColor: colors.primary }}
                        icon='chevron-left'
                        color={colors.white}
                        onPress={() => navigation.goBack()}
                    />}
            />
            <View style={{ display: (displayComboBox ? 'flex' : 'none'), paddingHorizontal: 7 }}>
                <View style={style.child_row}>
                    <View style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'center', flexDirection: 'row' }}>
                        <CText size={15} label={languageData.MONTH} />
                    </View >
                    <TouchableOpacity onPress={() => { setFromDateOpen(true) }} style={{ flex: 1 }}>
                        <Input placeholder={languageData.TO_DATE}
                            //ex: 2047-06-11T12:16:00.000Z lấy từ đầu đến chữ T và xếp lại theo dd/mm/yy
                            value={convertMMYYY(date)}
                            editable={false}
                            rightAction={
                                <IconFontAwesome name='calendar' size={15} color={'green'} />
                            } />
                    </TouchableOpacity>
                </View>
                <SizedBox height={sizes.padding * 0.5} />
                <View style={style.child_row}>
                    <View style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'center', flexDirection: 'row' }}>
                        <CText size={15} label={languageData.PROVINCE} />
                    </View >
                    <TouchableOpacity style={{ flex: 1 }} onPress={() => { setVisibleModalProvince(true) }}>
                        <Input
                            placeholder={languageData.CHOOSE_PROVINCE}
                            value={provinceName}
                            editable={false}
                            rightAction={
                                <TouchableOpacity
                                    onPress={() => { setProvinceId(); setProvinceName(); setDistrictId(); setDistrictName(); setProvinceCode(); setDistrictCode();setCommuneId(); setCommuneName();setCommuneCode()}}
                                >
                                    <IconMaterialIcons name='refresh' size={20} color={'black'} />
                                </TouchableOpacity>
                            }
                        />
                    </TouchableOpacity >
                </View>
                <SizedBox height={sizes.padding * 0.5} />
                <View style={style.child_row}>
                    <View style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'center', flexDirection: 'row' }}>
                        <CText size={15} label={languageData.DISTRICT} />
                    </View >
                    <TouchableOpacity style={{ flex: 1 }}
                        onPress={() => { dispatch(getLstDistrict(provinceId)); setVisibleModalDistrict(true); }}
                        disabled={!provinceId}
                    >
                        <Input
                            placeholder={languageData.CHOOSE_DISTRICT}
                            editable={false}
                            value={districtName}
                            rightAction={
                                <TouchableOpacity
                                    onPress={() => { setDistrictId(); setDistrictName(); setDistrictCode();setCommuneId(); setCommuneName();setCommuneCode(); }}
                                >
                                    <IconMaterialIcons name='refresh' size={20} color={'black'} />
                                </TouchableOpacity>
                            }
                        />
                    </TouchableOpacity >
                </View>
                <SizedBox height={sizes.padding * 0.5} />
                <View style={style.child_row}>
                    <View style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'center', flexDirection: 'row' }}>
                        <CText size={15} label={languageData.COMMUNE} />
                    </View >
                    <TouchableOpacity style={{ flex: 1 }}
                        onPress={() => { dispatch(getLstCommune(provinceId, districtId)); setVisibleModalCommune(true); }}
                        disabled={(!provinceId)||(!districtId)}
                    >
                        <Input
                            placeholder={languageData.CHOOSE_COMMUNE}
                            editable={false}
                            value={communeName}
                            rightAction={
                                <TouchableOpacity
                                    onPress={() => { setCommuneId(); setCommuneName(); setCommuneCode(); }}
                                >
                                    <IconMaterialIcons name='refresh' size={20} color={'black'} />
                                </TouchableOpacity>
                            }
                        />
                    </TouchableOpacity >
                </View>
                <SizedBox height={sizes.padding * 0.5} />
            </View>
            <TouchableOpacity style={{ justifyContent: 'center', alignItems: 'center' }} onPress={() => { setDisplayComboBox(!displayComboBox) }}>
                {displayComboBox ? <Icon name='chevron-down' size={20} color={'black'} /> : <Icon name='chevron-up' size={20} color={'black'} />}
            </TouchableOpacity>
            <ScrollView style={{ paddingHorizontal: 5 }}>
                <View style={{ flex: 1, marginBottom: 10 }}>
                    <ReportByCountry fromDate={convertMMYYY(date)} />
                </View>
                {provinceCode ?
                    <View style={{ flex: 1, marginBottom: 10 }}>
                        <ReportByProvince provinceCode={provinceCode} />
                    </View> : null}
                {districtCode ?
                    <View style={{ flex: 1, marginBottom: 10 }}>
                        <ReportByDistrict districtCode={districtCode} />
                    </View> : null}
                {communeCode ?
                    <View style={{ flex: 1, marginBottom: 10 }}>
                        <ReportByCommune communeCode={communeCode} />
                    </View> : null}
            </ScrollView>
            {fromDateOpen ? (
                <MonthPicker
                    onChange={onValueChange}
                    value={date}
                    maximumDate={new Date()}
                    locale="en"
                />
            ) : null}
            {/* <DatePicker
                maximumDate={toDate}
                modal
                open={fromDateOpen}
                date={date}
                mode='date'
                onConfirm={(date) => {
                    setFromDateOpen(false)
                    setDate(date)
                }}
                onCancel={() => {
                    setFromDateOpen(false)
                }}
                confirmText={languageData.CONFIRM}
                cancelText={languageData.CANCEL}
                title={languageData.FROM_DATE}
                theme='light'
                locale='en'
            />
            <DatePicker
                maximumDate={isDay}
                minimumDate={date}
                modal
                open={toDateOpen}
                date={toDate}
                mode='date'
                onConfirm={(date) => {
                    setToDateOpen(false)
                    setToDate(date)
                }}
                onCancel={() => {
                    setToDateOpen(false)
                }}
                confirmText={languageData.CONFIRM}
                cancelText={languageData.CANCEL}
                title={languageData.TO_DATE}
                theme='light'
                locale='en'
            /> */}
            <Modal animationType='slide' transparent={true} visible={visibleModalProvince}>
                <View style={style.modalContainer}>
                    <View style={style.modalWrap}>
                        <View style={style.modalHeader}>
                            <TextInput placeholder={languageData.TYPE_PROVINCE_NAME} onChangeText={(value) => { handleSearchProvince(value); }} style={{ backgroundColor: colors.lightGray, flex: 1, borderRadius: 30, borderWidth: 0.1, paddingLeft: 10, height: sizes.height / 14 }} />
                            <TouchableOpacity
                                style={{}}
                                onPress={() => { setVisibleModalProvince(false); dispatch(setTemp()) }}
                            >
                                <Icon name='x' size={30} color={colors.red} />
                            </TouchableOpacity>
                        </View>
                        <Divider style={{ marginHorizontal: sizes.padding }} />
                        <FlatList
                            contentContainerStyle={{
                                marginHorizontal: sizes.padding,
                            }}
                            data={templistProvince}
                            keyExtractor={(item) => item.provinceName}
                            renderItem={({ item }) => {
                                return (
                                    <TouchableOpacity
                                        activeOpacity={0.6}
                                        style={style.itemContain}
                                        onPress={async () => {
                                            onGetReportByProvinceIdPressed(item.provinceId);
                                            setProvinceCode(item.provinceCode);
                                            setVisibleModalProvince(false); setProvinceId(item.provinceId); setProvinceName(item.provinceName);
                                            setDistrictId(); setDistrictName(); dispatch(setTemp()); setDistrictCode();
                                            setCommuneId(); setCommuneName();setCommuneCode();
                                        }}
                                    >
                                        <SizedBox height={8} />
                                        <CText numberOfLines={4} size={15}>
                                            {item.provinceName}
                                        </CText>
                                        <SizedBox height={4} />
                                    </TouchableOpacity>
                                );
                            }}
                        />
                    </View>
                </View>
            </Modal>
            <Modal animationType='slide' transparent={true} visible={visibleModalDistrict}>
                <View style={style.modalContainer}>
                    <View style={style.modalWrap}>
                        <View style={style.modalHeader}>
                            <TextInput placeholder={languageData.TYPE_DISTRCIT_NAME} onChangeText={(value) => { handleSearchDistrict(value); }} style={{ backgroundColor: colors.lightGray, flex: 1, borderRadius: 30, borderWidth: 0.1, paddingLeft: 10, height: sizes.height / 14 }} />
                            <TouchableOpacity
                                style={{}}
                                onPress={() => { setVisibleModalDistrict(false); dispatch(setTemp()) }}
                            >
                                <Icon name='x' size={30} color={colors.red} />
                            </TouchableOpacity>
                        </View>
                        <Divider style={{ marginHorizontal: sizes.padding }} />

                        <FlatList
                            contentContainerStyle={{
                                marginHorizontal: sizes.padding,
                            }}
                            data={templistDistrict}
                            keyExtractor={(item) => item.districtCode}
                            renderItem={({ item }) => {
                                return (
                                    <TouchableOpacity
                                        activeOpacity={0.6}
                                        style={style.itemContain}
                                        onPress={() => {
                                            setDistrictId(item.districtId); setDistrictName(item.districtName);
                                            setDistrictCode(item.districtCode);
                                            onGetReportByDistrictIdPressed(item.districtId);
                                            setCommuneId(); setCommuneName();setCommuneCode();
                                            setVisibleModalDistrict(false);
                                            dispatch(setTemp());
                                        }}
                                    >
                                        <SizedBox height={8} />
                                        <CText numberOfLines={4} size={15}>
                                            {item.districtName}
                                        </CText>
                                        <SizedBox height={4} />
                                    </TouchableOpacity>
                                );
                            }}
                        />
                    </View>
                </View>
            </Modal>
            <Modal animationType='slide' transparent={true} visible={visibleModalCommune}>
                <View style={style.modalContainer}>
                    <View style={style.modalWrap}>
                        <View style={style.modalHeader}>
                            <TextInput placeholder={languageData.TYPE_COMMUNE_NAME} onChangeText={(value) => { handleSearchCommune(value); }} style={{ backgroundColor: colors.lightGray, flex: 1, borderRadius: 30, borderWidth: 0.1, paddingLeft: 10, height: sizes.height / 14 }} />
                            <TouchableOpacity
                                style={{}}
                                onPress={() => { setVisibleModalCommune(false); dispatch(setTemp()) }}
                            >
                                <Icon name='x' size={30} color={colors.red} />
                            </TouchableOpacity>
                        </View>
                        <Divider style={{ marginHorizontal: sizes.padding }} />

                        <FlatList
                            contentContainerStyle={{
                                marginHorizontal: sizes.padding,
                            }}
                            data={templistCommune}
                            keyExtractor={(item) => item.code}
                            renderItem={({ item }) => {
                                return (
                                    <TouchableOpacity
                                        activeOpacity={0.6}
                                        style={style.itemContain}
                                        onPress={() => { onGetReportByCommuneIdPressed(item.id); setVisibleModalCommune(false); setCommuneId(item.id); setCommuneName(item.name); setCommuneCode(item.code); dispatch(setTemp()); }}
                                    >
                                        <SizedBox height={8} />
                                        <CText numberOfLines={4} size={15}>
                                            {item.name}
                                        </CText>
                                        <SizedBox height={4} />
                                    </TouchableOpacity>
                                );
                            }}
                        />
                    </View>
                </View>
            </Modal>
            <View
                style={{
                    position: 'absolute',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#EEEEEE',
                    opacity: 0.8,
                    left: 0,
                    right: 0,
                    top: 0,
                    bottom: 0,
                    display: loading ? 'flex' : 'none'
                }}>
                <ActivityIndicator size={sizes.width / 5} color="green" style={{ opacity: 1 }} />
            </View>
        </Container>
    );
}

const style = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'column'
    },
    parent1: {
        padding: 5
    },
    parent2: {
        flex: 2,
        backgroundColor: 'green'
    },
    input: {
        fontSize: 14,
        fontFamily: 'HelveticaNeue-Medium',
        fontWeight: '600',
        flex: 1,
        color: colors.dark,
    },
    child_row: {
        flexDirection: 'row',
        height: sizes.height / 16,
        paddingHorizontal: 5
    },
    modalContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    modalWrap: {
        width: sizes.width * 0.9,
        height: sizes.height * 0.5,
        backgroundColor: colors.white,
        borderRadius: sizes.radius / 1.5,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 6,
        },
        shadowOpacity: 0.58,
        shadowRadius: 16.0,
        elevation: 12,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        margin: sizes.padding,
        alignItems: 'center',
    },
    itemContain: {
        marginVertical: sizes.base,
        width: sizes.width / 2.4,
    },
    searchContainer: {
        marginVertical: sizes.padding / 2,
        marginHorizontal: sizes.padding,
        backgroundColor: colors.lightGray,
        borderRadius: 25,
        flexDirection: 'row',
        alignItems: 'center',
        height: sizes.height / 17
    },
    input: {
        fontSize: 14,
        fontFamily: 'HelveticaNeue-Medium',
        fontWeight: '600',
        flex: 1,
        color: colors.dark,
    },
    bigHearder: {
        flexDirection: 'row',
        // alignItems: 'center',
        // justifyContent: 'space-between',
        // marginHorizontal: 10,
        height: sizes.height / 12,
        borderBottomWidth: 0.1,
    },
    hearder1: {
        flex: 1,
        backgroundColor: '#33FF99',
        paddingVertical: 5,
        alignItems: 'center',
        justifyContent: 'center',
        borderColor: 'black',
        borderTopWidth: 0.5,
        borderLeftWidth: 0.5,
        borderBottomWidth: 0.5,
    },
    hearder2: {
        flex: 2,
        backgroundColor: '#33FF99',
        paddingVertical: 5,
        alignItems: 'center',
        justifyContent: 'center',
        borderColor: 'black',
        borderTopWidth: 0.5,
        borderLeftWidth: 0.5,
        borderBottomWidth: 0.5,
    },
    logo: {
        flex: 1,
        width: sizes.width * 0.9,
        height: sizes.height * 0.5,
        resizeMode: 'cover',
        justifyContent: 'center',
        alignItems: 'center'
    },
    btnCloseImage: {
        borderRadius: 20,
        padding: 10,
        elevation: 2,
        backgroundColor: "#00A3ED",
        marginTop: 5,
        width: sizes.width * 0.5,
        height: sizes.height / 17
    },
    txtAgreeClose: {
        color: "white",
        fontWeight: "bold",
        textAlign: "center",
    },
});

export default ReportToGeneralManagerScreen;