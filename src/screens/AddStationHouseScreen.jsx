import React, { useEffect, useRef, useState } from 'react';
import {
    Image,
    Modal,
    PermissionsAndroid,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View,
    Platform,
    Keyboard
} from 'react-native';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import ImageViewer from 'react-native-image-zoom-viewer';
import SelectDropdown from 'react-native-select-dropdown';
import { Toast } from 'react-native-toast-message/lib/src/Toast';
import IconEntypo from 'react-native-vector-icons/Entypo.js';
import Icon from 'react-native-vector-icons/Feather.js';
import IconFontAwesome from 'react-native-vector-icons/FontAwesome.js';
import IconIonicons from 'react-native-vector-icons/Ionicons';
import { useDispatch, useSelector } from 'react-redux';
import Button from '../components/Button.jsx';
import Container from '../components/Container.jsx';
import Divider from '../components/Divider.jsx';
import Input from '../components/Input.jsx';
import LoadingIndicator from '../components/LoadingIndicator';
import CText from '../components/Text.jsx';
import TopNavigation from '../components/TopNavigation.jsx';
import { colors, sizes } from '../constants/theme';
import { uploadStationData } from '../services/stationhouse.service';
import { fetchCbxColumnType, fetchCbxMasterColumn, fetchCbxOptionSetValue, fetchCbxProblem, fetchGroupProblem, fetchRootCbx } from '../store/actions/cbx.action';
import { getLstProvince } from '../store/actions/location.action';
import { getCbxLstStationHouse, getLstStationHouse } from '../store/actions/stationhouse.action';
import { TYPES } from '../store/types.js';
import { changealias, convert, mappingValueLanguage } from '../utils/helper.js';
import Geolocation from 'react-native-geolocation-service';
import ImageMarker, {
    Position,
    TextBackgroundType,
    ImageFormat,
} from 'react-native-image-marker';
import moment from 'moment/moment.js';
import icons from '../constants/icons.js';
import { request, PERMISSIONS } from 'react-native-permissions';
import ImageResizer from 'react-native-image-resizer';
import { Chip } from 'react-native-paper';
import SelectedProblemGroup from '../components/groupProblem/SelectedProblemGroup.jsx';
import DatePicker from 'react-native-date-picker';
import Combobox from '../components/Combobox.jsx';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
var isDay = new Date();
function AddStationHouseScreen({ navigation }) {
    const insets = useSafeAreaInsets();
    const dispatch = useDispatch();
    React.useEffect(() => {
        dispatch(getLstProvince());
        dispatch({ type: TYPES.RE_SET_LANGUAGE });
        (async () => {
            if (Platform.OS === 'android') {
                const granted = await PermissionsAndroid.request(
                    PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
                );
            } else if (Platform.OS === 'ios') {
                const granted = await request('ios.permission.LOCATION_WHEN_IN_USE');
            }
        })();
    }, []);
    const { listProvince, listDistrict, templistProvince, templistDistrict } = useSelector((state) => state.locationState);
    const { userDistrictName, userProvinceName, userProvinceId, userDistrictId, staffId, userName, admin } = useSelector((state) => state.authState);
    const { languageData, code, name, flag } = useSelector((state) => state.languageState);
    const stationHouseState = useSelector((state) => state.stationHouseState);
    const cbxState = useSelector((state) => state.cbxState);
    const [stationHouseCode, setStationHouseCode] = useState();
    const [longitude, setLongitude] = useState();
    const [latitude, setLatitude] = useState();
    const [height, setHeight] = useState();
    const [columnType, setColumnType] = useState();
    const [masterColumn, setMasterColumn] = useState();
    const [problem, setProblem] = useState();
    const [valueInput, setValueInput] = useState();
    const [provinceId, setProvinceId] = useState();
    const [provinceName, setProvinceName] = useState();

    const [lstImageCoordinatesColumn, setLstImageCoordinatesColumn] = useState([]);
    const [lstImageColumn, setLstImageColumn] = useState([]);
    const [lstImageStationHouse, setLstImageStationHouse] = useState([]);

    const [cbxStationHouse, setCbxStationHouse] = useState(stationHouseState.cbxStationHouse);
    const [cbxColumnType, setCbxColumnType] = useState(cbxState.cbxColumnType);
    const [cbxMasterColumn, setCbxMasterColumn] = useState(cbxState.cbxMasterColumn);
    const [cbxOptionSetValue, setCbxOptionSetValue] = useState(cbxState.cbxOptionSetValue);
    const [cbxProblem, setCbxProblem] = useState(cbxState.cbxProblem);
    const [cbxGroupProblem, setCbxGroupProblem] = useState();
    const [cbxGroupProblemName, setCbxGroupProblemName] = useState();
    const [render1, setRender1] = useState(false);
    const [render2, setRender2] = useState(false);
    const [render3, setRender3] = useState(false);
    const [image, setImage] = useState([]);
    const [visibleModalImage, setVisibleModalImage] = useState(false);
    const [loading, setLoading] = useState(false);
    const [fromDate, setFromDate] = useState(new Date(isDay.getFullYear(), isDay.getMonth(), isDay.getDate() - 10));
    const [toDate, setToDate] = useState(isDay);
    const [createdDatetime, setCreatedDatetime] = useState(isDay);
    const [dateOpen, setDateOpen] = useState(false);

    const dropdownRef = useRef({});
    const columnTypeRef = useRef({});
    const masterColumnRef = useRef({});
    const problemRef = useRef({});
    const provinceRef = useRef({});
    const groupProblemRef = useRef({});
    const deleteImage = (index, type) => {
        switch (type) {
            case 1:
                // ảnh tọa độ
                var list = lstImageCoordinatesColumn;
                list.splice(index, 1);
                setLstImageCoordinatesColumn([...list]);
                break;
            case 2:
                // ảnh cột
                var list = lstImageColumn;
                list.splice(index, 1);
                setLstImageColumn([...list]);
                break;
            case 3:
                // ảnh nhà trạm
                var list = lstImageStationHouse;
                list.splice(index, 1);
                setLstImageStationHouse([...list]);
                break;
            default:
            // code block
        }
    }
    const getDeviceCurrentLocation = async () => {
        if (Platform.OS === 'android') {
            const granted = await PermissionsAndroid.request(
                PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
            );
        } else if (Platform.OS === 'ios') {
            const granted = await request('ios.permission.LOCATION_WHEN_IN_USE');
        }
        return new Promise((resolve, reject) =>
            Geolocation.getCurrentPosition(
                (position) => {
                    setLatitude(position.coords.latitude.toString());
                    setLongitude(position.coords.longitude.toString());
                    resolve(console.log(position));
                },
                (error) => {
                    reject(error);
                },
                {
                    enableHighAccuracy: true, // Whether to use high accuracy mode or not
                    timeout: 10000, // Request timeout
                    maximumAge: 10000 // How long previous location will be cached
                }
            )
        );
    };
    useEffect(() => {
        setCbxStationHouse(stationHouseState.cbxStationHouse);
    }, [stationHouseState.loadingCbx]);
    useEffect(() => {
        setCbxColumnType(cbxState.cbxColumnType);
    }, [cbxState.loadingCT]);
    useEffect(() => {
        setCbxMasterColumn(cbxState.cbxMasterColumn);
    }, [cbxState.loadingMC]);
    useEffect(() => {
        setCbxOptionSetValue(cbxState.cbxOptionSetValue);
    }, [cbxState.loadingOSV]);
    useEffect(() => {
        setCbxProblem(cbxState.cbxProblem);
    }, [cbxState.loadingProblem])
    const onSearchStationHouse = (value) => {
        const current = stationHouseState.cbxStationHouse.filter((item) => {
            return changealias(item.stationHouseCode).toLowerCase().includes(changealias(value).toLowerCase())
        });
        setStationHouseCode(value);
        setCbxStationHouse(current);
    };
    const onSearchColumnType = (value) => {
        const current = cbxState.cbxColumnType.filter((item) => {
            return changealias(item.name).toLowerCase().includes(changealias(value).toLowerCase())
        });
        setColumnType(value);
        setCbxColumnType(current);
    };
    const onSearchMasterColumn = (value) => {
        const current = cbxState.cbxMasterColumn.filter((item) => {
            return changealias(item.code).toLowerCase().includes(changealias(value).toLowerCase())
        });
        setMasterColumn(value);
        setCbxMasterColumn(current);
    };
    const onSearchProblem = (value) => {
        const current = cbxState.cbxProblem.filter((item) => {
            return changealias(item.problem).toLowerCase().includes(changealias(value).toLowerCase())
        });
        setValueInput(value)
        setCbxProblem(current);
    };
    const showError = (errorShow) => {
        Toast.show({
            type: 'error',
            text1: languageData.NOTIFICATION,
            text2: errorShow,
            autoHide: true,
            visibilityTime: 2000
        });
    }
    const openCamera = async (lst, type) => {
        try {
            if (!stationHouseCode) {
                Toast.show({
                    type: 'error',
                    text1: languageData.NOTIFICATION,
                    text2: languageData.REMIND_STATION_HOUSE_CODE,
                    autoHide: true,
                    visibilityTime: 2000
                });
                setLoading(false);
                return;
            }
            if (!longitude) {
                Toast.show({
                    type: 'error',
                    text1: languageData.NOTIFICATION,
                    text2: languageData.REMIND_LONGITUDE,
                    autoHide: true,
                    visibilityTime: 2000
                });
                setLoading(false);
                return;
            }
            if (!latitude) {
                Toast.show({
                    type: 'error',
                    text1: languageData.NOTIFICATION,
                    text2: languageData.REMIND_LATITUDE,
                    autoHide: true,
                    visibilityTime: 2000
                });
                setLoading(false);
                return;
            }
            if (Platform.OS === 'android') {
                const granted = await PermissionsAndroid.request(
                    PermissionsAndroid.PERMISSIONS.CAMERA,
                );
            } else if (Platform.OS === 'ios') {
                const granted = await request('ios.permission.CAMERA');
            }
            Keyboard.dismiss();
            const options = {
                storageOptions: {
                    path: 'images',
                    mediaType: 'photo'
                }
            };

            launchCamera(options, response => {
                console.log('response: ', response);
                if (response.didCancel) {
                    console.log('cancel');
                } else if (response.errorCode) {
                    console.log('error');
                } else if (response.customButton) {
                    console.log('response.customButton', response.customButton);
                } else {
                    // lst.push({
                    //     name: response.assets[0].fileName,
                    //     fileCopyUri: null,
                    //     size: response.assets[0].fileSize,
                    //     type: response.assets[0].type,
                    //     uri: response.assets[0].uri,
                    // })
                    // setLstImageColumn([...lst]);
                    switch (type) {
                        case 1:
                            setRender1(true)
                            break;
                        case 2:
                            setRender2(true)
                            break;
                        case 3:
                            setRender3(true)
                            break;
                        default:
                        // code block
                    }
                    // Geolocation.getCurrentPosition(
                    //     (position) => {

                    //         setLatitude(position.coords.latitude.toString());
                    //         setLongitude(position.coords.longitude.toString());
                    ImageMarker.markText({
                        backgroundImage: {
                            src: response.assets[0].uri,
                            scale: 1
                        },
                        watermarkTexts: [
                            {
                                text: moment().format('HH:mm:s DD/MM/YYYY') + "\n" + latitude + " " + longitude + "\n" + stationHouseCode,
                                positionOptions: {
                                    position: Position.topRight,
                                },
                                style: {
                                    color: '#ffffff',
                                    fontSize: 70,
                                    fontName: 'Arial-BoldItalicMT',  
                                    textAlign: 'left',
                                },
                            }
                        ],
                        quality: 100
                    }).then((res) => {
                        ImageResizer.createResizedImage("file://" + res, response.assets[0].width, response.assets[0].height, 'JPEG', 60, 0)
                            .then((result) => {
                                console.log(result);
                                switch (type) {
                                    case 1:
                                        // ảnh tọa độ
                                        setRender1(false)
                                        setLstImageCoordinatesColumn([{
                                            name: response.assets[0].fileName,
                                            fileCopyUri: null,
                                            size: result.fileSize,
                                            type: response.assets[0].type,
                                            uri: "file://" + result.uri,
                                            url: "file://" + result.uri,
                                        }]);

                                        break;
                                    case 2:
                                        // ảnh cột
                                        setRender2(false)
                                        setLstImageColumn([{
                                            name: response.assets[0].fileName,
                                            fileCopyUri: null,
                                            size: response.assets[0].fileSize,
                                            type: response.assets[0].type,
                                            uri: "file://" + result.uri,
                                            url: "file://" + result.uri,
                                        }]);
                                        break;
                                    case 3:
                                        setRender3(false)
                                        setLstImageStationHouse([{
                                            name: response.assets[0].fileName,
                                            fileCopyUri: null,
                                            size: response.assets[0].fileSize,
                                            type: response.assets[0].type,
                                            uri: "file://" + result.uri,
                                            url: "file://" + result.uri,
                                        }]);
                                        // ảnh nhà trạm
                                        break;
                                    default:
                                    // code block
                                }
                            })
                            .catch(err => {
                                // Oops, something went wrong. Check that the filename is correct and
                                // inspect err to get more details.
                            });

                    })

                }
                // (error) => {
                //     reject(error);
                // },
                // {
                //     enableHighAccuracy: true, // Whether to use high accuracy mode or not
                //     timeout: 3000, // Request timeout
                //     maximumAge: 10000 // How long previous location will be cached
                // }
                //     )
                // }
            });
        } catch (e) {
            throw e;
        }

    }

    const openGallery = async (lst, type) => {
        try {
            if (Platform.OS === 'android') {
                const granted = await PermissionsAndroid.request(
                    PermissionsAndroid.PERMISSIONS.CAMERA,
                );
            } else if (Platform.OS === 'ios') {
                const granted = await request('ios.permission.PHOTO_LIBRARY');
            }
            Keyboard.dismiss();
            const options = {
                storageOptions: {
                    path: 'images',
                    mediaType: 'photo'
                }
            };

            launchImageLibrary(options, response => {
                console.log('response: ', response);
                if (response.didCancel) {
                    console.log('cancel');
                } else if (response.errorCode) {
                    console.log('error');
                } else if (response.customButton) {
                    console.log('response.customButton', response.customButton);
                } else {
                    // lst.push({
                    //     name: response.assets[0].fileName,
                    //     fileCopyUri: null,
                    //     size: response.assets[0].fileSize,
                    //     type: response.assets[0].type,
                    //     uri: response.assets[0].uri,
                    // })
                    // setLstImageColumn([...lst]);


                    ImageResizer.createResizedImage(response.assets[0].uri, response.assets[0].width, response.assets[0].height, 'JPEG', 60, 0)
                        .then((result) => {
                            console.log(result);
                            switch (type) {
                                case 1:
                                    // ảnh tọa độ
                                    setRender1(false)
                                    setLstImageCoordinatesColumn([{
                                        name: response.assets[0].fileName,
                                        fileCopyUri: null,
                                        size: result.fileSize,
                                        type: response.assets[0].type,
                                        uri: "file://" + result.uri,
                                        url: "file://" + result.uri,
                                    }]);

                                    break;
                                case 2:
                                    // ảnh cột
                                    setRender2(false)
                                    setLstImageColumn([{
                                        name: response.assets[0].fileName,
                                        fileCopyUri: null,
                                        size: result.fileSize,
                                        type: response.assets[0].type,
                                        uri: "file://" + result.uri,
                                        url: "file://" + result.uri,
                                    }]);
                                    break;
                                case 3:
                                    setRender3(false)
                                    setLstImageStationHouse([{
                                        name: response.assets[0].fileName,
                                        fileCopyUri: null,
                                        size: result.fileSize,
                                        type: response.assets[0].type,
                                        uri: "file://" + result.uri,
                                        url: "file://" + result.uri,
                                    }]);
                                    // ảnh nhà trạm
                                    break;
                                default:
                                // code block
                            }
                        })
                        .catch(err => {
                            // Oops, something went wrong. Check that the filename is correct and
                            // inspect err to get more details.
                        });

                }
            });
        } catch (e) {
            throw e;
        }

    }
    const onUploadPress = async () => {
        try {
            var latRegex = /^[-+]?([1-8]?\d(\.\d+)?|90(\.0+)?)$/;
            var lonRegex = /^[-+]?(180(\.0+)?|((1[0-7]\d)|([1-9]?\d))(\.\d+)?)$/;
            setLoading(true);
            var listFileImage = new FormData();
            if (admin) {
                if (!provinceId) {
                    Toast.show({
                        type: 'error',
                        text1: languageData.NOTIFICATION,
                        text2: languageData.REMIND_PROVINCE,
                        autoHide: true,
                        visibilityTime: 2000
                    });
                    setLoading(false);
                    return;
                }
            }

            if (!stationHouseCode) {
                Toast.show({
                    type: 'error',
                    text1: languageData.NOTIFICATION,
                    text2: languageData.REMIND_STATION_HOUSE_CODE,
                    autoHide: true,
                    visibilityTime: 2000
                });
                setLoading(false);
                return;
            }

            if (!longitude) {
                Toast.show({
                    type: 'error',
                    text1: languageData.NOTIFICATION,
                    text2: languageData.REMIND_LONGITUDE,
                    autoHide: true,
                    visibilityTime: 2000
                });
                setLoading(false);
                return;
            }
            if (!latitude) {
                Toast.show({
                    type: 'error',
                    text1: languageData.NOTIFICATION,
                    text2: languageData.REMIND_LATITUDE,
                    autoHide: true,
                    visibilityTime: 2000
                });
                setLoading(false);
                return;
            }
            if (!latRegex.test(latitude)) {
                Toast.show({
                    type: 'error',
                    text1: languageData.NOTIFICATION,
                    text2: languageData.WRONG_LAT_FORMAT,
                    autoHide: true,
                    visibilityTime: 2000
                });
                setLoading(false);
                return false;
            }

            // Validate longitude
            if (!lonRegex.test(longitude)) {
                Toast.show({
                    type: 'error',
                    text1: languageData.NOTIFICATION,
                    text2: languageData.WRONG_LONG_FORMAT,
                    autoHide: true,
                    visibilityTime: 2000
                });
                setLoading(false);
                return false;
            }
            if (!height) {
                Toast.show({
                    type: 'error',
                    text1: languageData.NOTIFICATION,
                    text2: languageData.REMIND_HEIGHT,
                    autoHide: true,
                    visibilityTime: 2000
                });
                setLoading(false);
                return;
            } else if (parseFloat(height) <= 0) {
                Toast.show({
                    type: 'error',
                    text1: languageData.NOTIFICATION,
                    text2: languageData.WARNING_HEIGHT,
                    autoHide: true,
                    visibilityTime: 2000
                });
                setLoading(false);
                return;
            }

            if (!columnType) {
                Toast.show({
                    type: 'error',
                    text1: languageData.NOTIFICATION,
                    text2: languageData.REMIND_COLUMN_TYPE,
                    autoHide: true,
                    visibilityTime: 2000
                });
                setLoading(false);
                return;
            }
            if (!masterColumn) {
                Toast.show({
                    type: 'error',
                    text1: languageData.NOTIFICATION,
                    text2: languageData.REMIND_MASTER_COLUMN,
                    autoHide: true,
                    visibilityTime: 2000
                });
                setLoading(false);
                return;
            }
            if (lstImageCoordinatesColumn.length == 0) {
                Toast.show({
                    type: 'error',
                    text1: languageData.NOTIFICATION,
                    text2: languageData.REMIND_IMAGE_COORDINATES_COLUMN,
                    autoHide: true,
                    visibilityTime: 2000
                });
                setLoading(false);
                return;
            }
            if (lstImageColumn.length == 0) {
                Toast.show({
                    type: 'error',
                    text1: languageData.NOTIFICATION,
                    text2: languageData.REMIND_IMAGE_COLUMN,
                    autoHide: true,
                    visibilityTime: 2000
                });
                setLoading(false);
                return;
            }
            if (lstImageStationHouse.length == 0) {
                Toast.show({
                    type: 'error',
                    text1: languageData.NOTIFICATION,
                    text2: languageData.REMIND_IMAGE_STATION_HOUSE,
                    autoHide: true,
                    visibilityTime: 2000
                });
                setLoading(false);
                return;
            }
            if (cbxGroupProblemName) {
                if (!problem) {
                    Toast.show({
                        type: 'error',
                        text1: languageData.NOTIFICATION,
                        text2: languageData.REQUIRE_CHOISE_PROBLEM,
                        autoHide: true,
                        visibilityTime: 2000
                    });
                    setLoading(false);
                    return;
                }
            }
            listFileImage.append('lstImageCoordinatesColumn', {
                name: lstImageCoordinatesColumn[0].name,
                type: lstImageCoordinatesColumn[0].type,
                uri: lstImageCoordinatesColumn[0].uri,
            });
            listFileImage.append('lstImageColumn', {
                name: lstImageColumn[0].name,
                type: lstImageColumn[0].type,
                uri: lstImageColumn[0].uri,
            });
            listFileImage.append('lstImageStationHouse', {
                name: lstImageStationHouse[0].name,
                type: lstImageStationHouse[0].type,
                uri: lstImageStationHouse[0].uri,
            });
            var data = await uploadStationData(listFileImage,
                stationHouseCode,
                longitude,
                latitude,
                height,
                columnType,
                masterColumn,
                problem ? problem : "",
                admin ? provinceId : userProvinceId,
                cbxGroupProblem ? cbxGroupProblem : 0,
                moment(createdDatetime).format('YYYY-MM-DD HH:mm:ss.S')
            );
            console.log(data);
            if (data.errorCode != 0) {
                Toast.show({
                    type: 'error',
                    text1: languageData.NOTIFICATION,
                    text2: data.description,
                    autoHide: true,
                    visibilityTime: 4000
                });
                setLoading(false);
            } else {
                dispatch(getLstStationHouse({ fromDate: convert(fromDate), toDate: convert(toDate), isAdmin: admin }));
                Toast.show({
                    type: 'success',
                    text1: languageData.NOTIFICATION,
                    text2: data.description,
                    autoHide: true,
                    visibilityTime: 4000
                });
                navigation.goBack();
                setLoading(false);
            }
        } catch (e) {
            Toast.show({
                type: 'error',
                text1: languageData.NOTIFICATION,
                text2: languageData.SYSTEM_ERROR,
                autoHide: true,
                visibilityTime: 2000
            });
            setLoading(false);
            throw e;
        }
    }

    return (
        <Container style={[styles.container, { paddingBottom: insets.bottom }]}>
            <TopNavigation
                style={{ paddingHorizontal: sizes.padding, backgroundColor: '#f49e2b' }}
                title={languageData.ADD_STATION_HOUSE_DATA}
                colorTitle={colors.white}
                // rightAction={
                //     (
                //         <TouchableOpacity onPress={() => { navigation.navigate("AddStationHouseScreen"); }}>
                //             <Icon name={"plus-square"} size={30} color={colors.primary} />
                //         </TouchableOpacity>
                //     )
                // }
                leftAction={
                    (
                        <TouchableOpacity onPress={() => { navigation.goBack() }}>
                            <Icon name={"chevron-left"} size={30} color={colors.white} />
                        </TouchableOpacity>
                    )
                }
            />
            <Divider />
            <ScrollView style={{ flex: 1, paddingTop: 5 }} keyboardShouldPersistTaps='handled'>
                {admin ? <View style={styles.row} >
                    <View style={styles.leftRow}>
                        <View style={{ flexDirection: 'row', marginRight: 5 }}>
                            <CText
                                type='bold'
                                size={15}
                                label={languageData.PROVINCE + ":"}
                            />
                            <CText
                                color={colors.red}
                                size={20}
                                label=' *'
                                style={{ opacity: 1 }}
                            />
                        </View>
                    </View>
                    <SelectDropdown
                        ref={provinceRef}
                        data={listProvince}
                        // onFocus={() => { }}
                        // defaultValueByIndex={1}
                        defaultValue={provinceName}
                        onSelect={(item, index) => {
                            setProvinceId(item.provinceId); setProvinceName(item.provinceName); setStationHouseCode();
                        }}
                        defaultButtonText={languageData.PROVINCE}
                        buttonTextAfterSelection={(selectedItem, index) => {
                            return selectedItem.provinceName;
                        }}
                        rowTextForSelection={(item, index) => {
                            return item.provinceName;
                        }}
                        buttonStyle={[styles.rightRow, {
                            backgroundColor: colors.lightGray,
                            borderRadius: 30,
                            alignItems: 'center',
                            height: 40
                        }]}
                        buttonTextStyle={{
                            fontFamily: 'HelveticaNeue',
                            color: colors.black,
                            fontSize: 12,
                            textAlign: 'left',
                            marginLeft: 3,
                            opacity: provinceId ? 1 : 0.6
                        }}
                        renderDropdownIcon={isOpened => {
                            return <Icon name={isOpened ? 'chevron-up' : 'chevron-down'} color={'#444'} size={18} />;
                        }}
                        dropdownIconPosition={'right'}
                        // dropdownStyle={styles.dropdown1DropdownStyle}
                        rowStyle={{ backgroundColor: colors.white }}
                        rowTextStyle={styles.dropdown1RowTxtStyle}
                        // selectedRowStyle={{ backgroundColor: '#FFE4E1' }}
                        search
                        searchInputStyle={styles.dropdown1searchInputStyleStyle}
                        searchPlaceHolder={languageData.TYPE}
                        searchPlaceHolderColor={'darkgrey'}
                        renderSearchInputLeftIcon={() => {
                            return <TouchableOpacity onPress={() => { dispatch(getLstProvince()); }}>
                                <Icon name={'search'} color={colors.green} size={18} />
                            </TouchableOpacity>
                        }}
                    // renderSearchInputRightIcon={() => {
                    //     return <TouchableOpacity onPress={() => { dropdownRef.current.reset(), dropdownRef.current.closeDropdown() }}>
                    //         <IconFontAwesome name={'check-circle'} color={colors.green} size={25} />
                    //     </TouchableOpacity>
                    // }}
                    // onChangeSearchInputText={(value) => {
                    //     onSearchStationHouse(value);
                    // }}
                    />
                </View> : null}

                <View style={styles.row} >
                    <View style={styles.leftRow}>
                        <View style={{ flexDirection: 'row', marginRight: 5 }}>
                            <CText
                                type='bold'
                                size={15}
                                label={languageData.STATION_HOUSE_CODE + ":"}
                            />
                            <CText
                                color={colors.red}
                                size={20}
                                label=' *'
                                style={{ opacity: 1 }}
                            />
                        </View>
                    </View>
                    <SelectDropdown
                        ref={dropdownRef}
                        data={cbxStationHouse}
                        onFocus={() => { dispatch(getCbxLstStationHouse(admin ? provinceId : userProvinceId)) }}
                        // defaultValueByIndex={1}
                        defaultValue={stationHouseCode}
                        onSelect={(item, index) => {
                            setStationHouseCode(item.stationHouseCode)
                        }}
                        defaultButtonText={stationHouseCode ? stationHouseCode : languageData.STATION_HOUSE_CODE}
                        buttonTextAfterSelection={(selectedItem, index) => {
                            return selectedItem.stationHouseCode;
                        }}
                        rowTextForSelection={(item, index) => {
                            return item.stationHouseCode;
                        }}
                        buttonStyle={[styles.rightRow, {
                            backgroundColor: colors.lightGray,
                            borderRadius: 30,
                            alignItems: 'center',
                            height: 40
                        }]}
                        buttonTextStyle={{
                            fontFamily: 'HelveticaNeue',
                            color: colors.black,
                            fontSize: 12,
                            textAlign: 'left',
                            marginLeft: 3,
                            opacity: stationHouseCode ? 1 : 0.6
                        }}
                        renderDropdownIcon={isOpened => {
                            return (stationHouseState.loadingCbx ? <LoadingIndicator size={20} color={colors.primary} /> : <Icon name={isOpened ? 'chevron-up' : 'chevron-down'} color={'#444'} size={18} />);
                        }}
                        dropdownIconPosition={'right'}
                        // dropdownStyle={styles.dropdown1DropdownStyle}
                        rowStyle={{ backgroundColor: colors.white }}
                        rowTextStyle={styles.dropdown1RowTxtStyle}
                        // selectedRowStyle={{ backgroundColor: '#FFE4E1' }}
                        search
                        searchInputStyle={styles.dropdown1searchInputStyleStyle}
                        searchPlaceHolder={languageData.TYPE}
                        searchPlaceHolderColor={'darkgrey'}
                        renderSearchInputLeftIcon={() => {
                            return <TouchableOpacity onPress={() => { dispatch(getCbxLstStationHouse(admin ? provinceId : userProvinceId)); }}>
                                {stationHouseState.loadingCbx ? <LoadingIndicator size={20} color={colors.primary} /> : <Icon name={'search'} color={colors.green} size={18} />}
                            </TouchableOpacity>
                        }}
                        renderSearchInputRightIcon={() => {
                            return <TouchableOpacity onPress={() => { dropdownRef.current.reset(), dropdownRef.current.closeDropdown() }}>
                                <IconFontAwesome name={'check-circle'} color={colors.green} size={25} />
                            </TouchableOpacity>
                        }}
                        onChangeSearchInputText={(value) => {
                            onSearchStationHouse(value);
                        }}
                    />
                </View>

                <View style={styles.row} >
                    <View style={styles.leftRow}>
                        <View style={{ flexDirection: 'row', marginRight: 5 }}>
                            <CText
                                type='bold'
                                size={15}
                                label={languageData.LONGITUDE + ":"}
                            />
                            <CText
                                color={colors.red}
                                size={20}
                                label=' *'
                                style={{ opacity: 1 }}
                            />
                        </View>
                    </View>
                    <Input
                        style={styles.rightRow}
                        value={longitude}
                        onChangeText={setLongitude}
                        placeholder={languageData.LONGITUDE}
                        rightAction={
                            <TouchableOpacity onPress={() => { getDeviceCurrentLocation() }}>
                                <IconEntypo name='location-pin' size={20} color={'green'} />
                            </TouchableOpacity>
                        }
                    />
                </View>
                <View style={styles.row} >
                    <View style={styles.leftRow}>
                        <View style={{ flexDirection: 'row', marginRight: 5 }}>
                            <CText
                                type='bold'
                                size={15}
                                label={languageData.LATITUDE + ":"}
                            />
                            <CText
                                color={colors.red}
                                size={20}
                                label=' *'
                                style={{ opacity: 1 }}
                            />
                        </View>
                    </View>
                    <Input
                        style={styles.rightRow}
                        value={latitude}
                        onChangeText={setLatitude}
                        placeholder={languageData.LATITUDE}
                        rightAction={
                            <TouchableOpacity onPress={() => { getDeviceCurrentLocation() }}>
                                <IconEntypo name='location-pin' size={20} color={'green'} />
                            </TouchableOpacity>
                        }
                    />
                </View>
                <View style={styles.imgBox}>
                    <View style={styles.leftRow}>
                        <View style={{ flexDirection: 'row', marginRight: 5 }}>
                            <CText
                                type='bold'
                                size={15}
                                label={languageData.IMAGE_COORDINATES_COLUMN + ":"}
                            />
                            <CText
                                color={colors.red}
                                size={20}
                                label=' *'
                                style={{ opacity: 1 }}
                            />
                        </View>
                    </View>
                    <View style={{ flexDirection: 'row', flex: 1.6, borderRadius: 10, borderWidth: 0.5 }}>
                        <View style={{ flexDirection: 'row', textAlign: 'center', justifyContent: 'space-between', flex: 1 }}>
                            {lstImageCoordinatesColumn.length != 0 ?
                                (<View style={{ flex: 1, paddingRight: 10 }}>
                                    <ScrollView horizontal >
                                        {
                                            lstImageCoordinatesColumn.map((item, index) => (
                                                <TouchableOpacity style={{ flexDirection: 'row', marginRight: 7 }} key={index}
                                                    onPress={() => { setImage([...lstImageCoordinatesColumn]), setVisibleModalImage(true) }}>
                                                    <Image source={{ uri: item.uri }}
                                                        style={{ marginLeft: 7, marginVertical: 10, padding: 10, width: sizes.width / 6, height: sizes.height / 11 }}
                                                    />
                                                    <TouchableOpacity onPress={() => { deleteImage(index, 1) }} style={{ position: 'absolute', right: -6, top: 2, backgroundColor: colors.red, borderRadius: 10 }}>
                                                        <Icon name='x' size={15} color={'white'} />
                                                    </TouchableOpacity>
                                                    {render1 ? <LoadingIndicator styleLoad={{ position: 'absolute', justifyContent: 'center', left: 20, top: 15 }} /> : null}
                                                </TouchableOpacity>
                                            ))
                                        }
                                    </ScrollView>
                                </View>)
                                : (
                                    <View style={{ justifyContent: 'center', paddingRight: 7, flex: 1 }}>
                                        <Image source={icons.empty_img}
                                            style={{ marginLeft: 7, marginVertical: 10, padding: 10, width: sizes.width / 6, height: sizes.height / 11 }}
                                        />
                                        {render1 ? <LoadingIndicator styleLoad={{ position: 'absolute', justifyContent: 'center', left: 20 }} /> : null}
                                    </View>
                                )
                            }
                            <View style={{ flex: 0.15, flexDirection: 'column', justifyContent: 'space-between', paddingRight: 5 }}>
                                <TouchableOpacity
                                    onPress={() => { openCamera(lstImageCoordinatesColumn, 1) }}
                                    style={{ flex: 1, paddingVertical: 10 }}
                                >
                                    <Icon name='camera' size={25} color={colors.black} />
                                </TouchableOpacity>
                                <TouchableOpacity style={{ paddingVertical: 10, flex: 1 }} onPress={() => { openGallery(lstImageCoordinatesColumn, 1) }}>
                                    <IconFontAwesome name='folder-open-o' size={25} color={colors.black} />
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </View>
                <View style={styles.row} >
                    <View style={styles.leftRow}>
                        <View style={{ flexDirection: 'row', marginRight: 5 }}>
                            <CText
                                type='bold'
                                size={15}
                                label={languageData.HEIGHT + ":"}
                            />
                            <CText
                                color={colors.red}
                                size={20}
                                label=' *'
                                style={{ opacity: 1 }}
                            />
                        </View>
                    </View>
                    <Input
                        style={styles.rightRow}
                        value={height}
                        onChangeText={setHeight}
                        placeholder={languageData.HEIGHT}
                        keyboardType='numeric'
                    />
                </View>

                <View style={styles.row} >
                    <View style={styles.leftRow}>
                        <View style={{ flexDirection: 'row', marginRight: 5 }}>
                            <CText
                                type='bold'
                                size={15}
                                label={languageData.COLUMN_TYPE + ":"}
                            />
                            <CText
                                color={colors.red}
                                size={20}
                                label=' *'
                                style={{ opacity: 1 }}
                            />
                        </View>
                    </View>
                    <SelectDropdown
                        ref={columnTypeRef}
                        data={cbxColumnType}
                        onFocus={() => { dispatch(fetchRootCbx('COLUMN_TYPE')) }}
                        // defaultValueByIndex={1}
                        defaultValue={columnType}
                        onSelect={(item, index) => {
                            setColumnType(item.name)
                        }}
                        defaultButtonText={columnType ? columnType : languageData.COLUMN_TYPE}
                        buttonTextAfterSelection={(selectedItem, index) => {
                            return selectedItem.name;
                        }}
                        rowTextForSelection={(item, index) => {
                            return item.name;
                        }}
                        buttonStyle={[styles.rightRow, {
                            backgroundColor: colors.lightGray,
                            borderRadius: 30,
                            alignItems: 'center',
                            height: 40
                        }]}
                        buttonTextStyle={{
                            fontFamily: 'HelveticaNeue',
                            color: colors.black,
                            fontSize: 12,
                            textAlign: 'left',
                            marginLeft: 3,
                            opacity: columnType ? 1 : 0.6
                        }}
                        renderDropdownIcon={isOpened => {
                            return (cbxState.loadingCT ? <LoadingIndicator size={20} color={colors.primary} /> : <Icon name={isOpened ? 'chevron-up' : 'chevron-down'} color={'#444'} size={18} />);
                        }}
                        dropdownIconPosition={'right'}
                        // dropdownStyle={styles.dropdown1DropdownStyle}
                        rowStyle={{ backgroundColor: colors.white }}
                        rowTextStyle={styles.dropdown1RowTxtStyle}
                        // selectedRowStyle={{ backgroundColor: '#FFE4E1' }}
                        search
                        searchInputStyle={styles.dropdown1searchInputStyleStyle}
                        searchPlaceHolder={languageData.TYPE}
                        searchPlaceHolderColor={'darkgrey'}
                        renderSearchInputLeftIcon={() => {
                            return <TouchableOpacity onPress={() => { dispatch(fetchRootCbx('COLUMN_TYPE')) }}>
                                {cbxState.loadingCT ? <LoadingIndicator size={20} color={colors.primary} /> : <Icon name={'search'} color={colors.green} size={18} />}
                            </TouchableOpacity>
                        }}
                        renderSearchInputRightIcon={() => {
                            return <TouchableOpacity onPress={() => { columnTypeRef.current.reset(), columnTypeRef.current.closeDropdown() }}>
                                <IconFontAwesome name={'check-circle'} color={colors.green} size={25} />
                            </TouchableOpacity>
                        }}
                        onChangeSearchInputText={(value) => {
                            onSearchColumnType(value);
                        }}
                    />
                </View>
                <View style={styles.row} >
                    <View style={styles.leftRow}>
                        <View style={{ flexDirection: 'row', marginRight: 5 }}>
                            <CText
                                type='bold'
                                size={15}
                                label={languageData.MASTER_COLUMN + ":"}
                            />
                            <CText
                                color={colors.red}
                                size={20}
                                label=' *'
                                style={{ opacity: 1 }}
                            />
                        </View>
                    </View>
                    <SelectDropdown
                        ref={masterColumnRef}
                        data={cbxMasterColumn}
                        onFocus={() => { dispatch(fetchRootCbx('MASTER_COLUMN')) }}
                        // defaultValueByIndex={1}
                        defaultValue={masterColumn}
                        onSelect={(item, index) => {
                            setMasterColumn(item.code)
                        }}
                        defaultButtonText={masterColumn ? masterColumn : languageData.MASTER_COLUMN}
                        buttonTextAfterSelection={(selectedItem, index) => {
                            return selectedItem.code;
                        }}
                        rowTextForSelection={(item, index) => {
                            return item.code;
                        }}
                        buttonStyle={[styles.rightRow, {
                            backgroundColor: colors.lightGray,
                            borderRadius: 30,
                            alignItems: 'center',
                            height: 40
                        }]}
                        buttonTextStyle={{
                            fontFamily: 'HelveticaNeue',
                            color: colors.black,
                            fontSize: 12,
                            textAlign: 'left',
                            marginLeft: 3,
                            opacity: masterColumn ? 1 : 0.6
                        }}
                        renderDropdownIcon={isOpened => {
                            return (cbxState.loadingMC ? <LoadingIndicator size={20} color={colors.primary} /> : <Icon name={isOpened ? 'chevron-up' : 'chevron-down'} color={'#444'} size={18} />);
                        }}
                        dropdownIconPosition={'right'}
                        // dropdownStyle={styles.dropdown1DropdownStyle}
                        rowStyle={{ backgroundColor: colors.white }}
                        rowTextStyle={styles.dropdown1RowTxtStyle}
                        // selectedRowStyle={{ backgroundColor: '#FFE4E1' }}
                        search
                        searchInputStyle={styles.dropdown1searchInputStyleStyle}
                        searchPlaceHolder={languageData.TYPE}
                        searchPlaceHolderColor={'darkgrey'}
                        renderSearchInputLeftIcon={() => {
                            return <TouchableOpacity onPress={() => { dispatch(fetchRootCbx('MASTER_COLUMN')) }}>
                                {cbxState.loadingMC ? <LoadingIndicator size={20} color={colors.primary} /> : <Icon name={'search'} color={colors.green} size={18} />}
                            </TouchableOpacity>
                        }}
                        renderSearchInputRightIcon={() => {
                            return <TouchableOpacity onPress={() => { masterColumnRef.current.reset(), masterColumnRef.current.closeDropdown() }}>
                                <IconFontAwesome name={'check-circle'} color={colors.green} size={25} />
                            </TouchableOpacity>
                        }}
                        onChangeSearchInputText={(value) => {
                            onSearchMasterColumn(value);
                        }}
                    />
                </View>

                <View style={styles.imgBox}>
                    <View style={styles.leftRow}>
                        <View style={{ flexDirection: 'row', marginRight: 5 }}>
                            <CText
                                type='bold'
                                size={15}
                                label={languageData.IMAGE_COLUMN + ":"}
                            />
                            <CText
                                color={colors.red}
                                size={20}
                                label=' *'
                                style={{ opacity: 1 }}
                            />
                        </View>
                    </View>
                    <View style={{ flexDirection: 'row', flex: 1.6, borderRadius: 10, borderWidth: 0.5 }}>
                        <View style={{ flexDirection: 'row', textAlign: 'center', justifyContent: 'space-between', flex: 1 }}>
                            {lstImageColumn.length != 0 ?
                                (<View style={{ flex: 1, paddingRight: 10 }}>
                                    <ScrollView horizontal >
                                        {
                                            lstImageColumn.map((item, index) => (
                                                <TouchableOpacity style={{ flexDirection: 'row', marginRight: 7 }} key={index}
                                                    onPress={() => { setImage([...lstImageColumn]), setVisibleModalImage(true) }}>
                                                    <Image source={{ uri: item.uri }}
                                                        style={{ marginLeft: 7, marginVertical: 10, padding: 10, width: sizes.width / 6, height: sizes.height / 11 }}
                                                    />
                                                    <TouchableOpacity onPress={() => { deleteImage(index, 2) }} style={{ position: 'absolute', right: -6, top: 2, backgroundColor: colors.red, borderRadius: 10 }}>
                                                        <Icon name='x' size={15} color={'white'} />
                                                    </TouchableOpacity>
                                                    {render1 ? <LoadingIndicator styleLoad={{ position: 'absolute', justifyContent: 'center', left: 20, top: 15 }} /> : null}
                                                </TouchableOpacity>
                                            ))
                                        }
                                    </ScrollView>
                                </View>)
                                : (
                                    <View style={{ justifyContent: 'center', paddingRight: 7, flex: 1 }}>
                                        <Image source={icons.empty_img}
                                            style={{ marginLeft: 7, marginVertical: 10, padding: 10, width: sizes.width / 6, height: sizes.height / 11 }}
                                        />
                                        {render2 ? <LoadingIndicator styleLoad={{ position: 'absolute', justifyContent: 'center', left: 20 }} /> : null}
                                    </View>
                                )
                            }
                            <View style={{ flex: 0.15, flexDirection: 'column', justifyContent: 'space-between', paddingRight: 5 }}>
                                <TouchableOpacity
                                    onPress={() => { openCamera(lstImageColumn, 2) }}
                                    style={{ flex: 1, paddingVertical: 10 }}
                                >
                                    <Icon name='camera' size={25} color={colors.black} />
                                </TouchableOpacity>
                                <TouchableOpacity style={{ paddingVertical: 10, flex: 1 }} onPress={() => { openGallery(lstImageColumn, 2) }}>
                                    <IconFontAwesome name='folder-open-o' size={25} color={colors.black} />
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </View>
                <View style={styles.imgBox}>
                    <View style={styles.leftRow}>
                        <View style={{ flexDirection: 'row', marginRight: 5 }}>
                            <CText
                                type='bold'
                                size={15}
                                label={languageData.IMAGE_STATION_HOUSE + ":"}
                            />
                            <CText
                                color={colors.red}
                                size={20}
                                label=' *'
                                style={{ opacity: 1 }}
                            />
                        </View>
                    </View>
                    <View style={{ flexDirection: 'row', flex: 1.6, borderRadius: 10, borderWidth: 0.5 }}>
                        <View style={{ flexDirection: 'row', textAlign: 'center', justifyContent: 'space-between', flex: 1 }}>
                            {lstImageStationHouse.length != 0 ?
                                (<View style={{ flex: 1, paddingRight: 10 }}>
                                    <ScrollView horizontal >
                                        {
                                            lstImageStationHouse.map((item, index) => (
                                                <TouchableOpacity style={{ flexDirection: 'row', marginRight: 7 }} key={index}
                                                    onPress={() => { setImage([...lstImageStationHouse]), setVisibleModalImage(true) }}>
                                                    <Image source={{ uri: item.uri }}
                                                        style={{ marginLeft: 7, marginVertical: 10, padding: 10, width: sizes.width / 6, height: sizes.height / 11 }}
                                                    />
                                                    <TouchableOpacity onPress={() => { deleteImage(index, 3) }} style={{ position: 'absolute', right: -6, top: 2, backgroundColor: colors.red, borderRadius: 10 }}>
                                                        <Icon name='x' size={15} color={'white'} />
                                                    </TouchableOpacity>
                                                    {render3 ? <LoadingIndicator styleLoad={{ position: 'absolute', justifyContent: 'center', left: 20 }} /> : null}
                                                </TouchableOpacity>
                                            ))
                                        }
                                    </ScrollView>
                                </View>)
                                : (
                                    <View style={{ justifyContent: 'center', paddingRight: 7, flex: 1 }}>
                                        <Image source={icons.empty_img}
                                            style={{ marginLeft: 7, marginVertical: 10, padding: 10, width: sizes.width / 6, height: sizes.height / 11 }}
                                        />
                                        {render3 ? <LoadingIndicator styleLoad={{ position: 'absolute', justifyContent: 'center', left: 20 }} /> : null}
                                    </View>
                                )
                            }
                            <View style={{ flex: 0.15, flexDirection: 'column', justifyContent: 'space-between', paddingRight: 5 }}>
                                <TouchableOpacity
                                    onPress={() => { openCamera(lstImageStationHouse, 3) }}
                                    style={{ flex: 1, paddingVertical: 10 }}
                                >
                                    <Icon name='camera' size={25} color={colors.black} />
                                </TouchableOpacity>
                                <TouchableOpacity style={{ paddingVertical: 10, flex: 1 }} onPress={() => { openGallery(lstImageStationHouse, 3) }}>
                                    <IconFontAwesome name='folder-open-o' size={25} color={colors.black} />
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </View>
                <View style={styles.row} >
                    <View style={styles.leftRow}>
                        <View style={{ flexDirection: 'row', marginRight: 5 }}>
                            <CText
                                type='bold'
                                size={15}
                                label={languageData.GROUP_PROBLEM + ":"}
                            />
                        </View>
                    </View>
                    <SelectDropdown
                        ref={problemRef}
                        data={cbxState.cbxGroupProblem}
                        onFocus={() => { dispatch(fetchGroupProblem({ groupCode: "STATION_HOUSE_PROBLEM" })); Keyboard.dismiss(); }}
                        // defaultValueByIndex={1}
                        // onBlur={() => {
                        //     setProblem(problem ? problem + (valueInput ? ";" + valueInput : "") : (valueInput ? valueInput : problem)); setValueInput()
                        // }}
                        defaultValue={cbxGroupProblemName}
                        onSelect={(item, index) => {
                            if (cbxGroupProblem) {
                                // if (!cbxGroupProblem.some(obj => { return obj.id == item.id })) {
                                //     setProblem(problem ? problem + ";" + item.problem : item.problem);
                                //     setCbxGroupProblem([...cbxGroupProblem, item]);
                                // }
                                setCbxGroupProblem(item.id);
                            } else {
                                setCbxGroupProblem(item.id);
                            }
                            setCbxGroupProblemName(mappingValueLanguage(item, code));
                        }}
                        defaultButtonText={languageData.GROUP_PROBLEM}
                        buttonTextAfterSelection={(selectedItem, index) => {
                            return cbxGroupProblemName ? cbxGroupProblemName : languageData.GROUP_PROBLEM;
                        }}
                        rowTextForSelection={(item, index) => {
                            return mappingValueLanguage(item, code)
                        }}
                        buttonStyle={[styles.rightRow, {
                            backgroundColor: colors.lightGray,
                            borderRadius: 30,
                            alignItems: 'center',
                            height: 40
                        }]}
                        buttonTextStyle={{
                            fontFamily: 'HelveticaNeue',
                            color: colors.black,
                            fontSize: 12,
                            textAlign: 'left',
                            marginLeft: 3,
                            opacity: cbxGroupProblemName ? 1 : 0.6
                        }}
                        renderDropdownIcon={isOpened => {
                            return <TouchableOpacity onPress={() => { setCbxGroupProblem(), setCbxGroupProblemName() }}>
                                <IconIonicons name={'refresh'} color={'green'} size={23} />
                            </TouchableOpacity>
                        }}
                        dropdownIconPosition={'right'}
                        // dropdownStyle={styles.dropdown1DropdownStyle}
                        rowStyle={{ backgroundColor: colors.white }}
                        rowTextStyle={styles.dropdown1RowTxtStyle}
                        // selectedRowStyle={{ backgroundColor: '#FFE4E1' }}
                        search
                        searchInputStyle={styles.dropdown1searchInputStyleStyle}
                        searchPlaceHolder={languageData.TYPE}
                        searchPlaceHolderColor={'darkgrey'}
                        renderSearchInputLeftIcon={() => {
                            return <TouchableOpacity onPress={() => { dispatch(fetchGroupProblem({ groupCode: "STATION_HOUSE_PROBLEM" })); Keyboard.dismiss(); }}>
                                {cbxState.loadingGroupProblem ? <LoadingIndicator size={20} color={colors.primary} /> : <Icon name={'search'} color={colors.green} size={18} />}
                            </TouchableOpacity>
                        }}
                        renderSearchInputRightIcon={(value) => {
                            return <TouchableOpacity>
                                <IconFontAwesome name={'check-circle'} color={colors.green} size={25} />
                            </TouchableOpacity>
                        }}
                    // onChangeSearchInputText={(value) => {
                    //     onSearchProblem(value);
                    // }}
                    />
                </View>
                <View style={[styles.row, { display: cbxGroupProblem ? 'flex' : 'none' }]} >
                    <View style={styles.leftRow}>
                        <View style={{ flexDirection: 'row', marginRight: 5 }}>
                            <CText
                                type='bold'
                                size={15}
                                label={languageData.PROBLEM + ":"}
                            />
                        </View>
                    </View>
                    <SelectDropdown
                        ref={problemRef}
                        data={cbxProblem}
                        // data={cbxGroupProblem.length > 0 ? cbxGroupProblem[0].lstProblem : null}
                        onFocus={() => { dispatch(fetchRootCbx('STATION_HOUSE_PROBLEM', cbxGroupProblem)); Keyboard.dismiss(); }}
                        onBlur={() => {
                            setProblem(problem ? problem + (valueInput ? ";" + valueInput : "") : (valueInput ? valueInput : problem)); setValueInput()
                        }}
                        defaultValue={problem}
                        onSelect={(item, index) => {
                            if (problem) {
                                var lstProblem = problem.split(";");
                                if (!lstProblem.some(obj => { return obj == item.problem })) {
                                    setProblem(problem ? problem + ";" + item.problem : item.problem);
                                }
                            } else {
                                setProblem(item.problem)
                            }
                        }}
                        defaultButtonText={languageData.PROBLEM}
                        buttonTextAfterSelection={(selectedItem, index) => {
                            return problem;
                        }}
                        rowTextForSelection={(item, index) => {
                            return item.problem;
                        }}
                        buttonStyle={[styles.rightRow, {
                            backgroundColor: colors.lightGray,
                            borderRadius: 30,
                            alignItems: 'center',
                            height: 40
                        }]}
                        buttonTextStyle={{
                            fontFamily: 'HelveticaNeue',
                            color: colors.black,
                            fontSize: 12,
                            textAlign: 'left',
                            marginLeft: 3,
                            opacity: 0.6
                        }}
                        renderDropdownIcon={isOpened => {
                            return (cbxState.loadingProblem ? <LoadingIndicator size={20} color={colors.primary} /> : <Icon name={isOpened ? 'chevron-up' : 'chevron-down'} color={'#444'} size={18} />);
                        }}
                        dropdownIconPosition={'right'}
                        // dropdownStyle={styles.dropdown1DropdownStyle}
                        rowStyle={{ backgroundColor: colors.white }}
                        rowTextStyle={styles.dropdown1RowTxtStyle}
                        // selectedRowStyle={{ backgroundColor: '#FFE4E1' }}
                        search
                        searchInputStyle={styles.dropdown1searchInputStyleStyle}
                        searchPlaceHolder={languageData.TYPE}
                        searchPlaceHolderColor={'darkgrey'}
                        renderSearchInputLeftIcon={() => {
                            return <TouchableOpacity onPress={() => { dispatch(fetchRootCbx('STATION_HOUSE_PROBLEM', cbxGroupProblem)) }}>
                                {cbxState.loadingProblem ? <LoadingIndicator size={20} color={colors.primary} /> : <Icon name={'search'} color={colors.green} size={18} />}
                            </TouchableOpacity>
                        }}
                        renderSearchInputRightIcon={(value) => {
                            return <TouchableOpacity onPress={() => { problemRef.current.reset(), problemRef.current.closeDropdown(), setProblem(problem ? problem + ";" + valueInput : valueInput); setValueInput() }}>
                                <IconFontAwesome name={'check-circle'} color={colors.green} size={25} />
                            </TouchableOpacity>
                        }}
                        onChangeSearchInputText={(value) => {
                            onSearchProblem(value);
                        }}
                    />
                </View>
                {/* {
                    cbxGroupProblem ?
                        cbxGroupProblem.map((item, index) => {
                            return <SelectedProblemGroup item={item} key={index} index={index} cbxGroupProblem={cbxGroupProblem} setCbxGroupProblem={setCbxGroupProblem} />
                        })
                        : null
                } */}

                <View style={{ flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 5 }}>
                    {
                        problem ?
                            problem.split(";").map((item, index) => (
                                <Chip icon="alert-box"
                                    selected
                                    onClose={() => {
                                        var list = problem.split(";");
                                        list.splice(index, 1);
                                        setProblem(list.reduce(
                                            (total, item) =>
                                                total + ";" + item,
                                            "",
                                        ).substring(1));
                                    }}
                                    style={{ margin: 4, backgroundColor: '#ffe0e0' }}
                                    key={index}
                                    tex
                                >
                                    {item}
                                </Chip>
                            ))
                            : null
                    }
                </View>
                <View style={styles.row} >
                    <View style={styles.leftRow}>
                        <View style={{ flexDirection: 'row', marginRight: 5 }}>
                            <CText
                                type='bold'
                                size={15}
                                label={languageData.MEASURE_DATE + ":"}
                            />
                            <CText
                                color={colors.red}
                                size={20}
                                label=' *'
                                style={{ opacity: 1 }}
                            />
                        </View>
                    </View>
                    <Combobox
                        style={styles.rightRow}
                        value={convert(createdDatetime)}
                        placeholder={languageData.LONGITUDE}
                        onPress={() => { setDateOpen(true) }}
                        rightAction={
                            <Icon name={'chevron-down'} color={'#444'} size={18} />
                        }
                    />
                </View>
                <View style={{ alignItems: 'center', marginTop: 20, marginBottom: 10 }}>
                    <Button
                        label={languageData.ADD}
                        style={{ width: sizes.width / 2.5, height: sizes.height / 20 }}
                        onPress={() => { onUploadPress() }}
                        loading={loading}
                    />
                </View>
            </ScrollView>

            <Modal
                visible={visibleModalImage}
                transparent={true}
                onRequestClose={() => { setVisibleModalImage(!visibleModalImage), setImage([]) }}
                statusBarTranslucent
            >
                <ImageViewer
                    style={{ height: sizes.height / 2, width: sizes.width }}
                    imageUrls={image}
                    index={0}
                    onSwipeDown={() => {
                        setVisibleModalImage(!visibleModalImage), setImage([])
                    }}
                    // onMove={}
                    enableSwipeDown={true}
                />
            </Modal>
            <DatePicker
                maximumDate={isDay}
                modal
                open={dateOpen}
                date={createdDatetime}
                mode='date'
                onConfirm={(date) => {
                    setDateOpen(false)
                    setCreatedDatetime(date)
                }}
                onCancel={() => {
                    setDateOpen(false)
                }}
                confirmText='Xác nhận'
                cancelText='Hủy'
                title='Ngày đo'
                theme='light'

            />
        </Container>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'column'
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 2,
        marginHorizontal: sizes.padding * 2
    },
    leftRow: {
        flexDirection: 'row',
        flex: 1,
        paddingRight: 10,
        marginRight: 5
    },
    rightRow: {
        flex: 1.6,
        paddingLeft: 10
    },
    dropdown1RowTxtStyle: {
        fontFamily: 'HelveticaNeue-Medium',
        color: colors.black,
        fontSize: 13,
        textAlign: 'left'
    },
    imgBox: { flexDirection: 'row', alignItems: 'center', marginVertical: 2, marginHorizontal: sizes.padding * 2 }
});

export default AddStationHouseScreen;