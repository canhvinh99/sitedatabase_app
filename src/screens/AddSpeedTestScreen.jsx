import React, { useState, useCallback } from 'react';
import {
    View,
    StyleSheet,
    Image,
    TouchableOpacity,
    PermissionsAndroid,
    Modal,
    FlatList,
    Alert,
    ActivityIndicator,
    TextInput,
    ScrollView,
    Keyboard
} from 'react-native';
import { colors, sizes } from '../constants/theme';
import { useDispatch, useSelector } from 'react-redux';
import TopNavigation from '../components/TopNavigation.jsx';
import Container from '../components/Container.jsx';
import IconMaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons.js';
import IconFontAwesome5 from 'react-native-vector-icons/FontAwesome5.js';
import { TYPES } from '../store/types.js';
import CText from '../components/Text.jsx';
import SizedBox from '../components/SizedBox.jsx';
import Divider from '../components/Divider.jsx';
import icons from '../constants/icons.js';
import Icon from 'react-native-vector-icons/Feather.js';
import IconEntypo from 'react-native-vector-icons/Entypo.js';
import TopNavigationIcon from '../components/TopNavigationIcon.jsx';
import Input from '../components/Input.jsx';
import Button from '../components/Button.jsx';
import DocumentPicker from 'react-native-document-picker';
import Geolocation from 'react-native-geolocation-service';
import { uploadImage } from '../services/speedtest.service';
import { getLstCommune, getLstDistrict, getLstProvince } from '../store/actions/location.action';
import { getLstNetwork, setTempN, setTempNetwork } from '../store/actions/network.action';
import { convert } from '../utils/helper.js';
import { getListNetworkSpeed } from '../services/speedtest.service';
import { setTempDistrict, setTempProvince, setTemp, setTempCommune } from '../store/actions/location.action';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { getWarningConfig } from '../store/actions/speedtest.action';
import { log } from 'react-native-reanimated';

var isDay = new Date();
function AddSpeedTestScreen({ navigation }) {
    const dispatch = useDispatch();
    React.useEffect(() => {
        dispatch(getWarningConfig());
        (async () => {
            const granted = await PermissionsAndroid.request(
                PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
            );
        })();
        dispatch(getLstProvince());
        dispatch(getLstNetwork());
        dispatch({ type: TYPES.RE_SET_LANGUAGE });
        const keyboardHideListener = Keyboard.addListener(
            () => {
                setInputPadd(false);
            }
        );
        return () => {
            keyboardHideListener.remove();
        };

    }, []);
    const [inputPadd, setInputPadd] = useState(false);
    const [fileResponse, setFileResponse] = useState([]);
    const { languageData, code, name, flag } = useSelector((state) => state.languageState);
    const { userDistrictName, userProvinceName, userProvinceId, userDistrictId } = useSelector((state) => state.authState);
    const { listProvince, listDistrict, templistProvince, templistDistrict, listCommune, templistCommune } = useSelector((state) => state.locationState);
    const { listNetwork, templistNetwork } = useSelector((state) => state.networkState);
    const { warningDownLoad, warningUpload } = useSelector((state) => state.speedtestState);
    const { staffId, userName } = useSelector((state) => state.authState);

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
    const [createdBy, setCreatedBy] = useState(userName);
    const [visibleModalProvince, setVisibleModalProvince] = useState(false);
    const [visibleModalDistrict, setVisibleModalDistrict] = useState(false);
    const [visibleModalCommune, setVisibleModalCommune] = useState(false);
    const [visibleModalNetwork, setVisibleModalNetwork] = useState(false);
    const [displayComboBox, setDisplayComboBox] = useState(true);
    const [location, setLocation] = useState();
    const [speedTestImage, setSpeedTestImage] = useState([]);
    const [gnettrackImage, setGnettrackImage] = useState([]);
    const [error, setError] = useState();
    const [warningDown, setWarningDown] = useState();
    const [warningUp, setWarningUp] = useState();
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
    const [base64, setBase64] = useState();
    const [visibleModalImage, setVisibleModalImage] = useState(false);
    const [spin, setSpin] = useState(false);
    const [notes, setNotes] = useState();
    const [networkTech, setNetworkTech] = useState();
    const [population, setPopulation] = useState();
    const [visibleModalTech, setVisibleModalTech] = useState(false);
    const [search, setSearch] = useState();

    const listTech = [
        { name: '2G' },
        { name: '3G' },
        { name: '4G' }
    ];
    console.log(fileResponse);

    const onTypeDownload = (value) => {
        setDownloadSpeed(value);
        if (warningDownLoad && parseInt(value) > parseInt(warningDownLoad)) {
            setWarningDown(languageData.WARNING_SPEED + warningDownLoad + languageData.RE_CHECK);
        } else {
            setWarningDown();
        }
    };
    const onTypeUpload = (value) => {
        setUploadSpeed(value);
        if (warningUpload && parseInt(value) > parseInt(warningUpload)) {
            setWarningUp(languageData.WARNING_SPEED + warningUpload + languageData.RE_CHECK);
        } else {
            setWarningUp();
        }
    };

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
    const handleSearchNetwork = (value) => {
        const custFind = listNetwork.filter((item) => {
            return item.name.toLowerCase().includes(value.toLowerCase()) || item.code.toLowerCase().includes(value.toLowerCase());
        }
        );
        dispatch(setTempNetwork(custFind));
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

    const onPostItemImgPressed = async () => {
        try {
            setError();
            setLoading(true);
            var listFileImage = new FormData();
            var gnettrackFile = new FormData();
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
            if (!communeName) {
                setError(languageData.REMIND_COMMUNE);
                setLoading(false);
                return;
            }
            if (!networkId) {
                setError(languageData.REMIND_NETWORK);
                setLoading(false);
                return;
            }
            if (!downloadSpeed) {
                setError(languageData.REMIND_SPEED_DOWNLOAD);
                setLoading(false);
                return;
            }
            if (!uploadSpeed) {
                setError(languageData.REMIND_SPEED_UPLOAD);
                setLoading(false);
                return;
            }
            if (!networkTech) {
                setError(languageData.REMIND_NETWORK_TECH);
                setLoading(false);
                return;
            }
            if (!location) {
                setError(languageData.REMIND_LOCATION);
                setLoading(false);
                return;
            }
            if (speedTestImage.length == 0) {
                setError(languageData.REMIND_SPEED_PICTURE);
                setLoading(false);
                return;
            }
            if (gnettrackImage.length == 0) {
                setError(languageData.REMIND_SPEED_GNET);
                setLoading(false);
                return;
            }
            if (fileResponse.length == 0) {
                setError(languageData.REMIND_FILE);
                setLoading(false);
                return;
            }
            listFileImage.append('listFileImage', {
                name: speedTestImage[0].name,
                type: speedTestImage[0].type,
                uri: speedTestImage[0].uri,
            });
            listFileImage.append('listFileImage', {
                name: gnettrackImage[0].name,
                type: gnettrackImage[0].type,
                uri: gnettrackImage[0].uri,
            });
            listFileImage.append('gnettrackFile', {
                name: fileResponse[0].name,
                type: fileResponse[0].type,
                uri: fileResponse[0].uri,
            });
            console.log(JSON.stringify(listFileImage));

            var data = await uploadImage(listFileImage,
                provinceId,
                districtId,
                downloadSpeed.replace(',', '.').trim(),
                communeName,
                networkId,
                uploadSpeed.replace(',', '.').trim(),
                location,
                createdBy,
                staffId,
                communeId,
                (notes ? notes : ''),
                networkTech,
                (population ? population.trim() : '0')
            );
            if (data.errorCode != 0) {
                setError(data.description);
            } else {
                const lstObject = await getListNetworkSpeed(convert(isDay), convert(isDay), null, null, staffId);
                dispatch({ type: TYPES.GET_LIST_NETWORK_SPEED, payload: { lstObject } });
                setProvinceId(); setProvinceName();
                setDistrictId(); setDistrictName();
                setCommuneName(); setNetworkId(); setNetworkName(); setDownloadSpeed(); setUploadSpeed(); setLocation();
                setSpeedTestImage([]); setGnettrackImage([]);
                Alert.alert(languageData.NOTIFICATION, languageData.SPEED_TEST_SUCCESS, [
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
    const handleSpeedTestSelection = useCallback(async () => {
        try {
            const response = await DocumentPicker.pick({
                presentationStyle: 'fullScreen',
                type: [DocumentPicker.types.images]
            });
            setSpeedTestImage(response);
        } catch (err) {
            console.warn(err);
        }
    }, []);
    const handleGnettrackSelection = useCallback(async () => {
        try {
            const response = await DocumentPicker.pick({
                presentationStyle: 'fullScreen',
                type: [DocumentPicker.types.images]
            });
            setGnettrackImage(response);
        } catch (err) {
            console.warn(err);
        }
    }, []);
    const getDeviceCurrentLocation = async () => {
        return new Promise((resolve, reject) =>
            Geolocation.getCurrentPosition(
                (position) => {
                    resolve(console.log(position));
                    setLocation(position.coords.latitude + "," + position.coords.longitude)
                },
                (error) => {
                    reject(error);
                },
                {
                    enableHighAccuracy: true, // Whether to use high accuracy mode or not
                    timeout: 3000, // Request timeout
                    maximumAge: 10000 // How long previous location will be cached
                }
            )
        );
    };
    // console.log(JSON.stringify(speedTestImage));
    return (
        <Container style={style.container}>
            <TopNavigation
                style={{ backgroundColor: '#f49e2b' }}
                title={languageData.ADD_RESULT_SPEEDTEST}
                leftAction={
                    <TopNavigationIcon
                        style={{ backgroundColor: colors.primary }}
                        icon='chevron-left'
                        color={colors.white}
                        onPress={() => navigation.goBack()}
                    />}
            />
            <KeyboardAwareScrollView resetScrollToCoords={(inputPadd ? { x: sizes.width / 2, y: sizes.height / 2 } : { x: 0, y: 0 })} style={{ flex: 1 }}>
                <View style={[style.parent1, { display: (displayComboBox ? 'flex' : 'none') }]}>
                    <View style={style.child_row}>
                        <View style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'center', flexDirection: 'row' }}>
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
                    <SizedBox height={sizes.padding * 0.5} />
                    <View style={style.child_row}>
                        <View style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'center', flexDirection: 'row' }}>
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
                        <View style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'center', flexDirection: 'row' }}>
                            <CText size={15} label={languageData.COMMUNE} />
                            <CText
                                color={colors.red}
                                size={20}
                                label=' *'
                                style={{ opacity: 1 }}
                            />
                        </View >
                        <TouchableOpacity style={{ flex: 1 }} onPress={() => { dispatch(getLstCommune(provinceId, districtId)); setVisibleModalCommune(true) }}>
                            <Input
                                placeholder={languageData.CHOOSE_COMMUNE}
                                value={communeName}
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
                        <View style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'center', flexDirection: 'row' }}>
                            <CText size={15} label={languageData.NETWORK} />
                            <CText
                                color={colors.red}
                                size={20}
                                label=' *'
                                style={{ opacity: 1 }}
                            />
                        </View >
                        <TouchableOpacity style={{ flex: 1 }} onPress={() => { dispatch(getLstNetwork()); setVisibleModalNetwork(true); }}>
                            <Input
                                placeholder={languageData.CHOOSE_NETWORK}
                                editable={false}
                                value={networkName}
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
                        <View style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'center', flexDirection: 'row' }}>
                            <CText size={15} label={languageData.NETWORK_TECH} />
                            <CText
                                color={colors.red}
                                size={20}
                                label=' *'
                                style={{ opacity: 1 }}
                            />
                        </View >
                        <TouchableOpacity style={{ flex: 1 }} onPress={() => { setVisibleModalTech(true); }}>
                            <Input
                                placeholder={languageData.CHOOSE_NETWORK_TECH}
                                editable={false}
                                value={networkTech}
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
                        <View style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'center', flexDirection: 'row' }}>
                            <CText size={15} label={languageData.POPULATION} />
                        </View >
                        <View style={{ flex: 1 }}>
                            <Input
                                placeholder={languageData.TYPE_POPULATION}
                                value={population}
                                onChangeText={setPopulation}
                                keyboardType='numeric'
                                maxLength={10}
                            />
                        </View >
                    </View>
                    <SizedBox height={sizes.padding * 0.5} />
                    <View style={style.child_row}>
                        <View style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'center', flexDirection: 'row' }}>
                            <CText size={15} label={languageData.DOWNLOAD_SPEED_MBPS} />
                            <CText
                                color={colors.red}
                                size={20}
                                label=' *'
                                style={{ opacity: 1 }}
                            />
                        </View >
                        <View style={{ flex: 1 }}>
                            <Input
                                placeholder={languageData.TYPE_DOWNLOAD_SPEED}
                                keyboardType='numeric'
                                value={downloadSpeed}
                                onChangeText={value => { onTypeDownload(value) }}
                                maxLength={20}
                            />
                        </View >
                    </View>
                    {warningDown ? (
                        <View style={{ flexDirection: 'row', paddingHorizontal: 5 }}>
                            <View style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'center', flexDirection: 'row' }}>
                            </View >
                            <View style={{ flex: 1 }}>
                                <CText
                                    style={{ textAlign: 'left' }}
                                    size={12}
                                    type='bold'
                                    color={colors.sandyBrown}
                                    label={warningDown}
                                />
                            </View >
                        </View>
                    ) : null}
                    <SizedBox height={sizes.padding * 0.5} />
                    <View style={style.child_row}>
                        <View style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'center', flexDirection: 'row' }}>
                            <CText size={15} label={languageData.UPLOAD_SPEED_MBPS} />
                            <CText
                                color={colors.red}
                                size={20}
                                label=' *'
                                style={{ opacity: 1 }}
                            />
                        </View >
                        <View style={{ flex: 1 }}>
                            <Input
                                placeholder={languageData.TYPE_UPLOAD_SPEED}
                                keyboardType='numeric'
                                value={uploadSpeed}
                                onChangeText={value=>{onTypeUpload(value)}}
                                maxLength={20}
                            />
                        </View >
                    </View>
                    {warningUp ? (
                        <View style={{ flexDirection: 'row', paddingHorizontal: 5 }}>
                            <View style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'center', flexDirection: 'row' }}>
                            </View >
                            <View style={{ flex: 1 }}>
                                <CText
                                    style={{ textAlign: 'left' }}
                                    size={12}
                                    type='bold'
                                    color={colors.sandyBrown}
                                    label={warningUp}
                                />
                            </View >
                        </View>
                    ) : null}
                    <SizedBox height={sizes.padding * 0.5} />
                    <View style={style.child_row}>
                        <View style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'center', flexDirection: 'row' }}>
                            <CText size={15} label={languageData.LOCATION} />
                            <CText
                                color={colors.red}
                                size={20}
                                label=' *'
                                style={{ opacity: 1 }}
                            />
                        </View >
                        <View style={{ flex: 1 }}>
                            <Input
                                placeholder={languageData.LOCATION}
                                editable={false}
                                value={location}
                                rightAction={
                                    <TouchableOpacity onPress={getDeviceCurrentLocation}>
                                        <IconEntypo name='location' size={20} color={'black'} />
                                    </TouchableOpacity>}
                            />
                        </View >
                    </View>
                    <SizedBox height={sizes.padding * 0.5} />
                    <View style={[style.child_row, { height: sizes.height / 9 }]}>
                        <View style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'center', flexDirection: 'row' }}>
                            <CText size={15} label={languageData.NOTE} />
                        </View >
                        <View style={{ flex: 1 }}>
                            <Input
                                placeholder={languageData.TYPE_NOTE}
                                value={notes}
                                onChangeText={setNotes}
                                multiline={true}
                                // inputStyle={{textAlign: 'auto'}}
                                onFocus={() => { setInputPadd(true) }}
                                onBlur={() => { setInputPadd(false) }}
                                onSubmitEditing={() => { setInputPadd(false) }}
                            />
                        </View >
                    </View>
                    <SizedBox height={sizes.padding * 0.5} />
                    <View style={style.child_row}>
                        <View style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'center', flexDirection: 'row' }}>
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
                    <SizedBox height={sizes.padding} />
                    <View style={[style.child_row, { height: sizes.height / 6, borderRadius: 15, borderWidth: 1 }]}>
                        <View style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'center', backgroundColor: 'white', borderRadius: 15 }}>
                            <View style={{ paddingBottom: 2, flex: 1, flexDirection: 'row' }} >
                                <CText size={15} label={languageData.SPEEDTEST_PICTURE} />
                                <CText
                                    color={colors.red}
                                    size={20}
                                    label=' *'
                                    style={{ opacity: 1 }}
                                />
                            </View>

                            {
                                speedTestImage.length == 0
                                    ? (<TouchableOpacity style={{ flex: 1, justifyContent: 'center', flex: 4 }} onPress={handleSpeedTestSelection}>
                                        <IconMaterialCommunityIcons name='file-image-plus-outline' size={30} color={'black'} />
                                    </TouchableOpacity>)
                                    : (
                                        <View style={{ flexDirection: 'row', flex: 4, justifyContent: 'center', alignItems: 'center' }}>
                                            <Image source={{ uri: speedTestImage[0].uri }} style={{ width: 60, height: 60 }} />
                                            <TouchableOpacity onPress={() => { setSpeedTestImage([]) }} style={{ position: 'absolute', left: 50, top: -3 }}>
                                                <Icon name='x' size={20} color={'red'} />
                                            </TouchableOpacity>
                                        </View>
                                    )
                            }
                        </View>
                        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', borderRadius: 15 }}>
                            <View style={{ paddingBottom: 2, flex: 1, flexDirection: 'row' }} >
                                <CText size={15} label={languageData.GNET_PICTURE} />
                                <CText
                                    color={colors.red}
                                    size={20}
                                    label=' *'
                                    style={{ opacity: 1 }}
                                />
                            </View>
                            {
                                gnettrackImage.length == 0
                                    ? (<TouchableOpacity style={{ flex: 1, justifyContent: 'center', flex: 4 }} onPress={handleGnettrackSelection}>
                                        <IconMaterialCommunityIcons name='file-image-plus-outline' size={30} color={'black'} />
                                    </TouchableOpacity>)
                                    : (
                                        <View style={{ flexDirection: 'row', flex: 4, justifyContent: 'center', alignItems: 'center' }}>
                                            <Image source={{ uri: gnettrackImage[0].uri }} style={{ width: 60, height: 60 }} />
                                            <TouchableOpacity onPress={() => { setGnettrackImage([]) }} style={{ position: 'absolute', left: 50, top: -3 }}>
                                                <Icon name='x' size={20} color={'red'} />
                                            </TouchableOpacity>
                                        </View>
                                    )
                            }
                        </View>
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
                            onPress={onPostItemImgPressed}
                            loading={loading}
                        />
                    </View>
                    {/* <View style={{ height: sizes.height/8,display: (inputPadd ? 'flex' : 'none') }}><SizedBox height={sizes.padding} /></View> */}
                </View>
            </KeyboardAwareScrollView>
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
                            keyExtractor={(item) => item.districtCode}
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
            <Modal animationType='slide' transparent={true} visible={visibleModalCommune}>
                <View style={style.modalContainer}>
                    <View style={style.modalWrap}>
                        <View style={style.modalHeader}>
                            <TextInput placeholder={languageData.TYPE_COMMUNE_NAME} onChangeText={(value) => { handleSearchCommune(value); setSearch(value) }} style={{ backgroundColor: colors.lightGray, flex: 1, borderRadius: 30, borderWidth: 0.1, paddingLeft: 10, height: sizes.height / 14 }} />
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
                                        onPress={() => { setVisibleModalCommune(false); setCommuneId(item.id); setCommuneName(item.name) }}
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
            <Modal animationType='slide' transparent={true} visible={visibleModalNetwork}>
                <View style={style.modalContainer}>
                    <View style={style.modalWrap}>
                        <View style={style.modalHeader}>
                            <TextInput placeholder={languageData.TYPE_NETWORK} onChangeText={(value) => { handleSearchNetwork(value); setSearch(value) }} style={{ backgroundColor: colors.lightGray, flex: 1, borderRadius: 30, borderWidth: 0.1, paddingLeft: 10, height: sizes.height / 14 }} />
                            <TouchableOpacity
                                style={{}}
                                onPress={() => { setVisibleModalNetwork(false); dispatch(setTempN()) }}
                            >
                                <Icon name='x' size={30} color={colors.red} />
                            </TouchableOpacity>
                        </View>
                        <Divider style={{ marginHorizontal: sizes.padding }} />

                        <FlatList
                            contentContainerStyle={{
                                marginHorizontal: sizes.padding,
                            }}
                            data={templistNetwork}
                            keyExtractor={(item) => item.id}
                            renderItem={({ item }) => {
                                return (
                                    <TouchableOpacity
                                        activeOpacity={0.6}
                                        style={style.itemContain}
                                        onPress={() => { setVisibleModalNetwork(false); setNetworkId(item.id); setNetworkName(item.name); setSearch(); dispatch(setTempN()) }}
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
            <Modal animationType='slide' transparent={true} visible={visibleModalTech}>
                <View style={style.modalContainer}>
                    <View style={style.modalWrap}>
                        <View style={style.modalHeader}>
                            <CText size={15}>{languageData.CHOOSE_NETWORK_TECH}</CText>
                            <TouchableOpacity
                                style={{}}
                                onPress={() => { setVisibleModalTech(false); }}
                            >
                                <Icon name='x' size={30} color={colors.red} />
                            </TouchableOpacity>
                        </View>
                        <Divider style={{ marginHorizontal: sizes.padding }} />
                        <FlatList
                            contentContainerStyle={{
                                marginHorizontal: sizes.padding,
                            }}
                            data={listTech}
                            keyExtractor={(item) => item.name}
                            renderItem={({ item }) => {
                                return (
                                    <TouchableOpacity
                                        activeOpacity={0.6}
                                        style={style.itemContain}
                                        onPress={() => { setVisibleModalTech(false); setNetworkTech(item.name); }}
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

export default AddSpeedTestScreen;