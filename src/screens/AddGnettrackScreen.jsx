import React, { useState, useCallback } from 'react';
import {
    View,
    StyleSheet,
    Image,
    TouchableOpacity, Modal, FlatList, TextInput, Alert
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
import DocumentPicker from 'react-native-document-picker';
import { getLstDistrict, getLstProvince } from '../store/actions/location.action';
import { setTempDistrict, setTempProvince, setTemp } from '../store/actions/location.action';
import { uploadFile } from '../services/gnettrack.service';
import { getListGnettrack } from '../services/gnettrack.service';
import { convert } from '../utils/helper.js';
import { TYPES } from '../store/types.js';

var isDay = new Date();
function AddGNettrackScreen({ navigation }) {
    const dispatch = useDispatch();
    React.useEffect(() => {
        dispatch(getLstProvince());
        dispatch({ type: TYPES.RE_SET_LANGUAGE });
    }, []);
    const { listProvince, listDistrict, templistProvince, templistDistrict } = useSelector((state) => state.locationState);
    const { userDistrictName, userProvinceName, userProvinceId, userDistrictId, staffId, userName } = useSelector((state) => state.authState);
    const { languageData, code, name, flag } = useSelector((state) => state.languageState);

    const [query, setQuery] = useState('');
    const [loading, setLoading] = useState(false);
    const [provinceId, setProvinceId] = useState(userProvinceId);
    const [districtId, setDistrictId] = useState(userDistrictId);
    const [communeId, setCommuneId] = useState();
    const [provinceName, setProvinceName] = useState(userProvinceName);
    const [districtName, setDistrictName] = useState(userDistrictName);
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
    const [spin, setSpin] = useState(false);
    const [search, setSearch] = useState();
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
    const handleDocumentSelection = useCallback(async () => {
        try {
            const response = await DocumentPicker.pick({
                presentationStyle: 'fullScreen',
                type: [DocumentPicker.types.plainText]
            });
            setFileResponse(response);
        } catch (err) {
            console.warn(err);
        }
    }, []);

    const onPostItemFilePressed = async () => {
        try {
            setError();
            setLoading(true);
            var listFileImage = new FormData();
            if (!provinceId) {
                setError(languageData.REMIND_PROVINCE);
                setLoading(false);
                return;
            }
            if (!districtId) {
                setError(languageData.REMIND_DISTRICT);
                setLoading(false);
                return;
            }
            if (fileResponse.length == 0) {
                setError(languageData.REMIND_FILE);
                setLoading(false);
                return;
            }
            listFileImage.append('listFileImage', {
                name: fileResponse[0].name,
                type: fileResponse[0].type,
                uri: fileResponse[0].uri,
            });
            // console.log(JSON.stringify(listFileImage));
            var data = await uploadFile(listFileImage,
                provinceId,
                districtId,
                staffId,
                userName
            );
            if (data.errorCode != 0) {
                setError(data.description);
            } else {
                const lstObject = await getListGnettrack(convert(date), convert(toDate), provinceIdForFind, districtIdForFind, staffId);
                dispatch({ type: TYPES.GET_LIST_GNETTRACK, payload: { lstObject } });
                setProvinceId(); setProvinceName();
                setDistrictId(); setDistrictName();
                setFileResponse([]);
                Alert.alert(languageData.NOTIFICATION, languageData.GNET_SUCCESS, [
                    {
                        text: languageData.OK,
                        onPress: () => { navigation.goBack() },
                    }
                ]);
            }
            console.log(JSON.stringify(data));
            setLoading(false);

        } catch (e) {
            setLoading(false);
            throw e
        }
    };
    console.log(JSON.stringify(fileResponse));
    return (
        <Container style={style.container}>
            <TopNavigation
                style={{ backgroundColor: '#f49e2b' }}
                title={languageData.ADD_RESULT_GNET}
                leftAction={
                    <TopNavigationIcon
                        style={{ backgroundColor: colors.primary }}
                        icon='chevron-left'
                        color={colors.white}
                        onPress={() => navigation.goBack()}
                    />}
            />
            <View style={{ flex: 1 }}>
                <View style={[style.parent1, { display: (displayComboBox ? 'flex' : 'none') }]}>
                    <View style={style.child_row}>
                        <View style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'center', flexDirection:'row' }}>
                            <CText size={15} label={languageData.PROVINCE} />
                            <CText
                                color={colors.red}
                                size={20}
                                label=' *'
                                style={{ opacity: 1 }}
                            />
                        </View >
                        <TouchableOpacity style={{ flex: 1 }} onPress={() => { setVisibleModalProvince(true) }}>
                            <Input
                                placeholder={languageData.CHOOSE_PROVINCE}
                                value={provinceName}
                                editable={false}
                                rightAction={
                                    <Image
                                        source={icons.down}
                                        style={{
                                            width: 15,
                                            height: 15,
                                            tintColor: colors.black,
                                        }}
                                    />}
                            />
                        </TouchableOpacity >
                    </View>
                    <SizedBox height={sizes.padding * 0.5} />
                    <View style={style.child_row}>
                        <View style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'center', flexDirection:'row' }}>
                            <CText size={15} label={languageData.DISTRICT} />
                            <CText
                                color={colors.red}
                                size={20}
                                label=' *'
                                style={{ opacity: 1 }}
                            />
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
                                    <Image
                                        source={icons.down}
                                        style={{
                                            width: 15,
                                            height: 15,
                                            tintColor: colors.black,
                                        }}
                                    />}
                            />
                        </TouchableOpacity >
                    </View>
                    <SizedBox height={sizes.padding * 0.5} />
                    <View style={style.child_row}>
                        <View style={{flex: 1, justifyContent: 'flex-start', alignItems: 'center', flexDirection:'row' }}>
                            <CText size={15} label={languageData.FILE_GNET} />
                            <CText
                                color={colors.red}
                                size={20}
                                label=' *'
                                style={{ opacity: 1 }}
                            />
                        </View >
                        <View style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'center', flexDirection: 'row' }}>
                            <CText size={15} label={fileResponse.length == 0 ? languageData.CHOOSE_FILE : fileResponse[0].name} style={{ flex: 1, paddingHorizontal: 3 }} />
                            <TouchableOpacity onPress={handleDocumentSelection}>
                                <IconFontAwesome5 name='file-import' size={20} color={colors.blue} />
                            </TouchableOpacity>
                        </View >
                    </View>
                    <SizedBox height={sizes.padding * 0.5} />
                    {error ? (
                        <CText
                            style={{ textAlign: 'center' }}
                            size={12}
                            type='bold'
                            color={colors.red}
                            label={error}
                        />
                    ) : null}
                    <View style={{ alignItems: 'center' }}>
                        <Button
                            label={languageData.ADD}
                            style={{ width: sizes.width / 2, height: sizes.height / 20 }}
                            onPress={onPostItemFilePressed}
                            loading={loading}
                        />
                    </View>
                </View>
            </View>
            <Modal animationType='slide' transparent={true} visible={visibleModalProvince}>
                <View style={style.modalContainer}>
                    <View style={style.modalWrap}>
                        <View style={style.modalHeader}>
                            <TextInput placeholder={languageData.TYPE_PROVINCE_NAME} onChangeText={(value) => { handleSearchProvince(value); setSearch(value) }} style={{ backgroundColor: colors.lightGray, flex: 1, borderRadius: 30, borderWidth: 0.1, paddingLeft: 10, height: sizes.height / 14 }} />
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
                            keyExtractor={(item) => item.id}
                            renderItem={({ item }) => {
                                return (
                                    <TouchableOpacity
                                        activeOpacity={0.6}
                                        style={style.itemContain}
                                        onPress={() => {
                                            setVisibleModalProvince(false); setProvinceId(item.provinceId); setProvinceName(item.provinceName);
                                            setDistrictId(); setDistrictName(); setCommuneId(); setCommuneName(); setSearch(), dispatch(setTemp())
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
                            <TextInput placeholder={languageData.TYPE_DISTRCIT_NAME} onChangeText={(value) => { handleSearchDistrict(value); setSearch(value) }} style={{ backgroundColor: colors.lightGray, flex: 1, borderRadius: 30, borderWidth: 0.1, paddingLeft: 10, height: sizes.height / 14 }} />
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
                            keyExtractor={(item) => item.id}
                            renderItem={({ item }) => {
                                return (
                                    <TouchableOpacity
                                        activeOpacity={0.6}
                                        style={style.itemContain}
                                        onPress={() => {
                                            setVisibleModalDistrict(false); setDistrictId(item.districtId); setDistrictName(item.districtName);
                                            setCommuneId(); setCommuneName(); dispatch(setTemp()); setSearch()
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

export default AddGNettrackScreen;