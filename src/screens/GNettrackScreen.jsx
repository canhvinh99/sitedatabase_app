import React, { useState, useEffect, useCallback } from 'react';
import {
    View,
    StyleSheet,
    Text,
    Image,
    TouchableOpacity,
    PermissionsAndroid,
    Modal,
    FlatList,
    Alert,
    ActivityIndicator,
    TextInput
} from 'react-native';
import { colors, sizes, fonts } from '../constants/theme';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import TopNavigation from '../components/TopNavigation.jsx';
import Container from '../components/Container.jsx';
import IconFontAwesome5 from 'react-native-vector-icons/FontAwesome5.js';
import IconMaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons.js';
import { TYPES } from '../store/types.js'; 
import CText from '../components/Text.jsx';
import SizedBox from '../components/SizedBox.jsx';
import Divider from '../components/Divider.jsx';
import icons from '../constants/icons.js';
import Icon from 'react-native-vector-icons/Feather.js';
import IconMaterialIcons from 'react-native-vector-icons/MaterialIcons.js';
import IconEntypo from 'react-native-vector-icons/Entypo.js';
import TopNavigationIcon from '../components/TopNavigationIcon.jsx';
import { KeyboardAvoidingView, Platform } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import Input from '../components/Input.jsx';
import Button from '../components/Button.jsx';
import DocumentPicker from 'react-native-document-picker';
import Geolocation from 'react-native-geolocation-service';
import { uploadImage } from '../services/speedtest.service';
import { getLstCommune, getLstDistrict, getLstProvince } from '../store/actions/location.action';
import { getLstNetwork, setTempN, setTempNetwork } from '../store/actions/network.action';
import { getLstNetworkSpeed } from '../store/actions/speedtest.action';
import { convert } from '../utils/helper.js';
import IconFontAwesome from 'react-native-vector-icons/FontAwesome.js';
import DatePicker from 'react-native-date-picker';
import ItemSpeedTest from '../components/ItemSpeedTest';
// import { getListNetworkSpeed } from '../services/speedtest.service';
import { getLstGnettrack } from '../store/actions/gnettrack.action';
import { getListGnettrack } from '../services/gnettrack.service';
import { setTempDistrict, setTempProvince, setTemp } from '../store/actions/location.action';
import ItemGnettrackDetail from '../components/ItemGnettrackDetail';
import LoadingIndicator from '../components/LoadingIndicator.jsx';
import ItemGnettrack from '../components/ItemGnettrackDetail';
var isDay = new Date();
function GNettrackScreen({ navigation }) {
    const dispatch = useDispatch();
    const {staffId} = useSelector((state) => state.authState);
    const { languageData,code,name,flag } = useSelector((state) => state.languageState);
    const { listProvince, listDistrict, templistProvince, templistDistrict } = useSelector((state) => state.locationState);
    const { listNetwork, templistNetwork } = useSelector((state) => state.networkState);
    const { listGnettrack,templistGnettrack } = useSelector((state) => state.gnettrackState);
    React.useEffect(() => {
        (async () => {
            const granted = await PermissionsAndroid.request(
                PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
            );
        })();
        dispatch(getLstProvince());
        dispatch(getLstNetwork());
        dispatch(getLstGnettrack(convert(isDay), convert(isDay), null, null,staffId));
        dispatch({ type: TYPES.RE_SET_LANGUAGE });
    }, []);
    const [query, setQuery] = useState('');
    const [loading, setLoading] = useState(false);
    const [provinceId, setProvinceId] = useState();
    const [districtId, setDistrictId] = useState();
    const [communeId, setCommuneId] = useState();
    const [provinceName, setProvinceName] = useState();
    const [districtName, setDistrictName] = useState();
    const [communeName, setCommuneName] = useState();
    const [networkName, setNetworkName] = useState();
    const [downloadSpeed, setDownloadSpeed] = useState();
    const [networkId, setNetworkId] = useState();
    const [uploadSpeed, setUploadSpeed] = useState();
    const [createdBy, setCreatedBy] = useState('VinhNC');
    const [visibleModalProvince, setVisibleModalProvince] = useState(false);
    const [visibleModalDistrict, setVisibleModalDistrict] = useState(false);
    const [visibleModalCommune, setVisibleModalCommune] = useState(false);
    const [visibleModalNetwork, setVisibleModalNetwork] = useState(false);
    const [displayComboBox, setDisplayComboBox] = useState(true);
    const [location, setLocation] = useState();
    const [speedTestImage, setSpeedTestImage] = useState([]);
    const [gnettrackImage, setGnettrackImage] = useState([]);
    const [error, setError] = useState();
    const day = new Date;
    const [date, setDate] = useState(isDay);
    const [toDate, setToDate] = useState(isDay);
    const [fromDateOpen, setFromDateOpen] = useState(false);
    const [toDateOpen, setToDateOpen] = useState(false);
    const [provinceIdForFind, setProvinceIdForFind] = useState();
    const [provinceNameForFind, setProvinceNameForFind] = useState();
    const [districtIdForFind, setDistrictIdForFind] = useState();
    const [districtNameForFind, setdistrictNameForFind] = useState();
    const [visibleModalProvinceForFind, setVisibleModalProvinceForFind] = useState(false);
    const [visibleModalDistrictForFind, setVisibleModalDistrictForFind] = useState(false);
    const [base64, setBase64] = useState();
    const [visibleModalImage, setVisibleModalImage] = useState(false);
    const [loadingMore, setLoadingMore] = useState(false);
    const [spin, setSpin] = useState(false);
    const [search, setSearch] = useState();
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
    const onSearchPressed = async () => {
        try {
            setError();
            setLoading(true);
            const lstObject = await getListGnettrack(convert(date), convert(toDate), provinceIdForFind, districtIdForFind,staffId);
            dispatch({ type: TYPES.GET_LIST_GNETTRACK, payload: { lstObject } });
            setLoading(false);
        } catch (e) {
            setLoading(false);
            throw e
        }
    };
    return (
        <Container style={style.container}>
            <TopNavigation
                style={{ backgroundColor: '#f49e2b' }}
                title={languageData.LIST_RESULT_GNET}
                leftAction={
                    <TopNavigationIcon
                        style={{ backgroundColor: colors.primary }}
                        icon='chevron-left'
                        color={colors.white}
                        onPress={() => navigation.goBack()}
                    />}
                rightAction={
                    <TopNavigationIcon
                        icon='plus'
                        style={{ backgroundColor: colors.primary }}
                        color={colors.white}
                        size={25}
                        // backgroundColor={colors.white}
                        onPress={() => { navigation.navigate('AddGNettrackScreen') }}
                    />}
            />
            <View style={{ flex: 1 }}>
                <View style={style.parent2}>
                    <View>
                        <View style={{ flexDirection: 'row' }}>
                            <TouchableOpacity onPress={() => { setFromDateOpen(true) }} style={[style.input, style.searchContainer]}>
                                <Input placeholder={languageData.FROM_DATE}
                                    value={convert(date)}
                                    editable={false}
                                    rightAction={
                                        <IconFontAwesome name='calendar' size={15} color={'green'} />
                                    } />
                            </TouchableOpacity>
                            <View style={{ justifyContent: 'center' }}><Text>---</Text></View>
                            <TouchableOpacity onPress={() => { setToDateOpen(true) }} style={[style.input, style.searchContainer]}>
                                <Input placeholder={languageData.TO_DATE}
                                    //ex: 2047-06-11T12:16:00.000Z lấy từ đầu đến chữ T và xếp lại theo dd/mm/yy
                                    value={convert(toDate)}
                                    editable={false}
                                    rightAction={
                                        <IconFontAwesome name='calendar' size={15} color={'green'} />
                                    } />
                            </TouchableOpacity>
                        </View>
                        <View style={{ flexDirection: 'row' }}>
                            <TouchableOpacity
                                onPress={() => { dispatch(getLstProvince()); setVisibleModalProvinceForFind(true) }}
                                style={[style.input, style.searchContainer]}>
                                <Input placeholder={languageData.CHOOSE_PROVINCE}
                                    value={provinceNameForFind}
                                    editable={false}
                                    rightAction={
                                        <TouchableOpacity
                                            onPress={() => { setProvinceIdForFind(); setProvinceNameForFind();setDistrictIdForFind(); setdistrictNameForFind()}}
                                        >
                                            <IconMaterialIcons name='refresh' size={20} color={'black'} />
                                        </TouchableOpacity>
                                    }
                                />
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={() => { dispatch(getLstDistrict(provinceIdForFind)); setVisibleModalDistrictForFind(true) }}
                                style={[style.input, style.searchContainer]}
                                disabled={!provinceIdForFind}
                              >
                                <Input placeholder={languageData.CHOOSE_DISTRICT}
                                    value={districtNameForFind}
                                    editable={false}
                                    rightAction={
                                        <TouchableOpacity
                                            onPress={() => { setDistrictIdForFind(); setdistrictNameForFind() }}
                                        >
                                            <IconMaterialIcons name='refresh' size={20} color={'black'} />
                                        </TouchableOpacity>
                                    }
                                />
                            </TouchableOpacity>
                        </View>
                        <SizedBox height={sizes.padding * 0.5} />
                        <View style={{ alignItems: 'center' }}>
                            <Button
                                label={languageData.SEARCH}
                                style={{ width: sizes.width / 2, height: sizes.height / 20 }}
                                onPress={onSearchPressed}
                                loading={loading}
                            />
                        </View>
                        <SizedBox height={sizes.padding * 0.5} />
                    </View>
                    <View style={{ backgroundColor: colors.lightGray }}>
                        <Divider />
                        <CText numberOfLines={4} size={10} type={'bold'} style={{ marginHorizontal: 20 }}>{languageData.SEARCH_RESULT+" (" + listGnettrack.length + ')'}</CText>
                        <Divider />
                    </View>
                    <FlatList style={{ paddingHorizontal: sizes.padding, flex: 1, backgroundColor: colors.lightGray }}
                        data={listGnettrack}
                        keyExtractor={(item) => item.id}
                        // extraData={()}
                        renderItem={({ item }) => {
                            return (
                                <ItemGnettrack item={item} />
                            );
                        }}
                        onEndReachedThreshold={0.4}
                    />
                </View>
            </View>
            <DatePicker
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
            />
            <Modal animationType='slide' transparent={true} visible={visibleModalProvinceForFind}>
                <View style={style.modalContainer}>
                    <View style={style.modalWrap}>
                        <View style={style.modalHeader}>
                            <TextInput placeholder={languageData.TYPE_PROVINCE_NAME} onChangeText={(value) => { handleSearchProvince(value); setSearch(value) }} style={{ backgroundColor: colors.lightGray, flex: 1, borderRadius: 30, borderWidth: 0.1, paddingLeft: 10, height: sizes.height / 14 }} />
                            <TouchableOpacity
                                style={{}}
                                onPress={() => { setVisibleModalProvinceForFind(false); dispatch(setTemp()) }}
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
                            keyExtractor={(item) => item.id}
                            renderItem={({ item }) => {
                                return (
                                    <TouchableOpacity
                                        activeOpacity={0.6}
                                        style={style.itemContain}
                                        onPress={() => {
                                            setVisibleModalProvinceForFind(false); setProvinceIdForFind(item.provinceId); setProvinceNameForFind(item.provinceName);
                                            setDistrictIdForFind(); setdistrictNameForFind()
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
            <Modal animationType='slide' transparent={true} visible={visibleModalDistrictForFind}>
                <View style={style.modalContainer}>
                    <View style={style.modalWrap}>
                        <View style={style.modalHeader}>
                            <TextInput placeholder={languageData.TYPE_DISTRCIT_NAME} onChangeText={(value) => { handleSearchDistrict(value); setSearch(value) }} style={{ backgroundColor: colors.lightGray, flex: 1, borderRadius: 30, borderWidth: 0.1, paddingLeft: 10, height: sizes.height / 14 }} />
                            <TouchableOpacity
                                style={{}}
                                onPress={() => { setVisibleModalDistrictForFind(false); dispatch(setTemp()) }}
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
                            keyExtractor={(item) => item.id}
                            renderItem={({ item }) => {
                                return (
                                    <TouchableOpacity
                                        activeOpacity={0.6}
                                        style={style.itemContain}
                                        onPress={() => { setVisibleModalDistrictForFind(false); setDistrictIdForFind(item.districtId); setdistrictNameForFind(item.districtName); }}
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
            <Modal animationType='slide' transparent={true} visible={visibleModalImage}>
                <View style={style.modalContainer}>
                    <View style={[style.modalWrap, { height: sizes.height * 0.8 }]}>
                        <View style={{
                            justifyContent: 'space-between',
                            margin: sizes.padding,
                            alignItems: 'center',
                            flex: 1
                        }}>
                            <CText size='small' style={{ fontSize: 18 }} type='bold'>Ảnh</CText>
                            <Divider style={{ marginHorizontal: sizes.padding }} />
                            <Image
                                style={style.logo}
                                source={{
                                    uri: base64,
                                }}
                            />
                            <TouchableOpacity
                                style={style.btnCloseImage}
                                onPress={() => { setVisibleModalImage(false), setBase64() }}
                            >
                                <Text style={style.txtAgreeClose}>Đồng ý</Text>
                            </TouchableOpacity>
                        </View>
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
                    display: spin ? 'flex' : 'none'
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
        height: sizes.height / 17,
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

export default GNettrackScreen;