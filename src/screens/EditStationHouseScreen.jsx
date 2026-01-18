import React, { useEffect, useRef, useState } from 'react';
import {
    Modal,
    PermissionsAndroid,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View,
    Platform, Keyboard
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
import { editStationData, updateDetailProgressStationHouse, uploadStationData } from '../services/stationhouse.service';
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
import Image from 'react-native-image-progress';
import ProgressBar from 'react-native-progress/Bar';
import { request, PERMISSIONS } from 'react-native-permissions';
import ImageResizer from 'react-native-image-resizer';
import { Chip } from 'react-native-paper';
import Combobox from '../components/Combobox.jsx';
import DatePicker from 'react-native-date-picker';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

var isDay = new Date();
function EditStationHouseScreen({ navigation, route }) {
    const insets = useSafeAreaInsets();
    const { stationHouseDTO } = route.params;
    const props = route.params;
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
    const [stationHouseCode, setStationHouseCode] = useState(stationHouseDTO.stationHouseCode);
    const [longitude, setLongitude] = useState(stationHouseDTO.longitude);
    const [latitude, setLatitude] = useState(stationHouseDTO.latitude);
    const [height, setHeight] = useState(stationHouseDTO.height);
    const [columnType, setColumnType] = useState(stationHouseDTO.columnTypeName);
    const [masterColumn, setMasterColumn] = useState(stationHouseDTO.masterColumnCode);
    const [problem, setProblem] = useState(stationHouseDTO.problem);
    const [valueInput, setValueInput] = useState();
    const [indexImg, setIndexImg] = useState();
    const [lstImageCoordinatesColumn, setLstImageCoordinatesColumn] = useState([]);
    const [lstImageColumn, setLstImageColumn] = useState([]);
    const [lstImageStationHouse, setLstImageStationHouse] = useState([]);
    const [lstImageResolved, setLstImageResolved] = useState([]);
    const [cbxStationHouse, setCbxStationHouse] = useState(stationHouseState.cbxStationHouse);
    const [cbxColumnType, setCbxColumnType] = useState(cbxState.cbxColumnType);
    const [cbxMasterColumn, setCbxMasterColumn] = useState(cbxState.cbxMasterColumn);
    const [cbxOptionSetValue, setCbxOptionSetValue] = useState(cbxState.cbxOptionSetValue);
    const [cbxProblem, setCbxProblem] = useState(cbxState.cbxProblem);
    const [render1, setRender1] = useState(false);
    const [render2, setRender2] = useState(false);
    const [render3, setRender3] = useState(false);
    const [render5, setRender5] = useState(false);
    const [resolveProgress, setResolveProgress] = useState(stationHouseDTO.resolveProgress ? stationHouseDTO.resolveProgress : null);
    const [cbxGroupProblem, setCbxGroupProblem] = useState(stationHouseDTO.groupProblemId);
    const [cbxGroupProblemName, setCbxGroupProblemName] = useState(stationHouseDTO.groupProblemName);
    const [image1, setImage1] = useState();
    const [image2, setImage2] = useState();
    const [image3, setImage3] = useState();
    const [image, setImage] = useState([]);
    const [visibleModalImage, setVisibleModalImage] = useState(false);
    const [loading, setLoading] = useState(false);
    const [fromDate, setFromDate] = useState(new Date(isDay.getFullYear(), isDay.getMonth(), isDay.getDate() - 10));
    const [toDate, setToDate] = useState(isDay);
    const [createdDatetime, setCreatedDatetime] = useState(
        () => {
            try {
                return moment(stationHouseDTO.createdDatetime, "DD/MM/YYYY HH:mm:ss").toDate();
            } catch (e) {
                return isDay;
            }
        }
    );
    const [dateOpen, setDateOpen] = useState(false);
    const dropdownRef = useRef({});
    const columnTypeRef = useRef({});
    const masterColumnRef = useRef({});
    const problemRef = useRef({});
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
            case 5:
                // ảnh nhà trạm
                var list = lstImageResolved;
                list.splice(index, 1);
                setLstImageResolved([...list]);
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
                    timeout: 3000, // Request timeout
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
    const showButton = () => {
        if (props.updateDetailProgress) {
            if (stationHouseDTO.resolveStatus == 3 || stationHouseDTO.resolveStatus == 1) {
                return 'none';
            } else {
                return 'flex';
            }
        } else {
            return 'flex';
        }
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
                        case 5:
                            ImageResizer.createResizedImage(response.assets[0].uri, response.assets[0].width, response.assets[0].height, 'JPEG', 60, 0)
                                .then((result) => {
                                    setRender5(false);
                                    setLstImageResolved(prevImages => [...prevImages, {
                                        name: response.assets[0].fileName,
                                        fileCopyUri: null,
                                        size: response.assets[0].fileSize,
                                        type: response.assets[0].type,
                                        uri: "file://" + result.uri,
                                        url: "file://" + result.uri,
                                    }]);
                                })
                                .catch(err => {

                                });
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
                                text: moment().format('DD/MM/YY HH:mm:s') + "\n" + latitude + " " + longitude + "\n" + stationHouseCode,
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
                        scale: 1,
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
                //         (error) => {
                //             reject(error);
                //         },
                //         {
                //             enableHighAccuracy: true, // Whether to use high accuracy mode or not
                //             timeout: 3000, // Request timeout
                //             maximumAge: 10000 // How long previous location will be cached
                //         }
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
                },
                selectionLimit: (type == 5) ? (5 - lstImageResolved.length) : 1,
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
                    if (type == 5) {
                        response.assets.forEach((img) => {
                            ImageResizer.createResizedImage(img.uri, img.width, img.height, 'JPEG', 60, 0)
                                .then((result) => {
                                    setRender5(false);
                                    setLstImageResolved(prevImages => [...prevImages, {
                                        name: img.fileName,
                                        fileCopyUri: null,
                                        size: result.fileSize,
                                        type: img.type,
                                        uri: "file://" + result.uri,
                                        url: "file://" + result.uri
                                    }]);
                                })
                                .catch(err => {
                                    console.log("sai deo j do");
                                    // Oops, something went wrong. Check that the filename is correct and
                                    // inspect err to get more details.
                                });
                        })
                    } else {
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

                }
            });
        } catch (e) {
            throw e;
        }

    }
    const onEditPress = async () => {
        try {
            var latRegex = /^[-+]?([1-8]?\d(\.\d+)?|90(\.0+)?)$/;
            var lonRegex = /^[-+]?(180(\.0+)?|((1[0-7]\d)|([1-9]?\d))(\.\d+)?)$/;
            setLoading(true);
            var listFileImage = new FormData();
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
            if (lstImageCoordinatesColumn.length != 0) {
                listFileImage.append('lstImageCoordinatesColumn', {
                    name: lstImageCoordinatesColumn[0].name,
                    type: lstImageCoordinatesColumn[0].type,
                    uri: lstImageCoordinatesColumn[0].uri,
                });
            } else {
                listFileImage.append('lstImageCoordinatesColumn', "HELLO");
            }
            if (lstImageColumn.length != 0) {
                listFileImage.append('lstImageColumn', {
                    name: lstImageColumn[0].name,
                    type: lstImageColumn[0].type,
                    uri: lstImageColumn[0].uri,
                });
            } else {
                listFileImage.append('lstImageColumn', "HELLO");
            }
            if (lstImageStationHouse.length != 0) {
                listFileImage.append('lstImageStationHouse', {
                    name: lstImageStationHouse[0].name,
                    type: lstImageStationHouse[0].type,
                    uri: lstImageStationHouse[0].uri,
                });
            } else {
                listFileImage.append('lstImageStationHouse', "HELLO");
            }
            if (props.updateDetailProgress) {
                if (!resolveProgress) {
                    Toast.show({
                        type: 'error',
                        text1: languageData.NOTIFICATION,
                        text2: languageData.PROCESSING_DETAIL_WARNING,
                        autoHide: true,
                        visibilityTime: 2000
                    });
                    setLoading(false);
                    return false;
                }
                if (lstImageResolved.length != 0) {
                    for (var x = 0; x < lstImageResolved.length; x++) {
                        listFileImage.append('lstImageResolved', {
                            name: lstImageResolved[x].name,
                            type: lstImageResolved[x].type,
                            uri: lstImageResolved[x].uri,
                        });
                    }
                } else if (stationHouseDTO.lstUrl && stationHouseDTO.lstUrl.length > 0) {
                    listFileImage.append('lstImageAzimuth', "chao");
                } else {
                    Toast.show({
                        type: 'error',
                        text1: languageData.NOTIFICATION,
                        text2: languageData.PROCESSING_IMAGE_WARNING,
                        autoHide: true,
                        visibilityTime: 2000
                    });
                    setLoading(false);
                    return false;
                }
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
            console.log(listFileImage);
            var data;
            if (props.updateDetailProgress) {
                data = await updateDetailProgressStationHouse(listFileImage,
                    stationHouseDTO.id,
                    stationHouseCode,
                    longitude,
                    latitude,
                    height,
                    columnType,
                    masterColumn,
                    problem ? problem : "",
                    cbxGroupProblem ? cbxGroupProblem : 0,
                    resolveProgress,
                    moment(createdDatetime).format('YYYY-MM-DD HH:mm:ss.S')
                );
            } else {
                data = await editStationData(listFileImage,
                    stationHouseDTO.id,
                    stationHouseCode,
                    longitude,
                    latitude,
                    height,
                    columnType,
                    masterColumn,
                    problem ? problem : "",
                    cbxGroupProblem ? cbxGroupProblem : 0,
                    moment(createdDatetime).format('YYYY-MM-DD HH:mm:ss.S')
                );
            }
            console.log(listFileImage);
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
                title={props.updateDetailProgress ? languageData.UPDATE_DETAIL_PROGESS_STATION_HOUSE : languageData.EDIT_STATION_HOUSE_DATA}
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
                {/* <View style={styles.row} >
                    <View style={styles.leftRow}>
                        <CText
                            type='bold'
                            size={15}
                            label='Nhân viên:'
                        />
                    </View>
                    <Combobox
                        style={styles.rightRow}
                        value={staffName}
                        onPress={() => { dispatch(getListStaffDTO(staffInformation.partnerId, staffInformation.lstShop[0].shopId)); setOpenStaffModal(true) }}
                        placeholder='Chọn nhân viên'
                        editable={false}
                        rightAction={
                            <TouchableOpacity onPress={() => { setStaffId(); setStaffName(); }}>
                                <IconIonicons name={"refresh"} size={20} color={colors.primary} />
                            </TouchableOpacity>
                        }
                    />
                </View> */}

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
                        onFocus={() => { dispatch(getCbxLstStationHouse(admin ? null : userProvinceId)) }}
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
                            return <TouchableOpacity onPress={() => { dispatch(getCbxLstStationHouse(userProvinceId)); }}>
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
                                        <Image source={{ uri: image1 ? image1 : stationHouseDTO.imageCoordinatesColumn }}
                                            style={{ marginLeft: 7, marginVertical: 10, padding: 10, width: sizes.width / 6, height: sizes.height / 11 }}
                                            indicator={ProgressBar}
                                            indicatorProps={{
                                                size: 10,
                                                borderWidth: 0,
                                                color: '#42b3f5',
                                                unfilledColor: 'rgba(200, 200, 200, 0.2)',
                                                width: 40
                                            }}
                                        />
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
                                                    {render2 ? <LoadingIndicator styleLoad={{ position: 'absolute', justifyContent: 'center', left: 20, top: 15 }} /> : null}
                                                </TouchableOpacity>
                                            ))
                                        }
                                    </ScrollView>
                                </View>)
                                : (
                                    <View style={{ justifyContent: 'center', paddingRight: 7, flex: 1 }}>
                                        <Image source={{ uri: image2 ? image2 : stationHouseDTO.imageColumn }}
                                            style={{ marginLeft: 7, marginVertical: 10, padding: 10, width: sizes.width / 6, height: sizes.height / 11 }}
                                            indicator={ProgressBar}
                                            indicatorProps={{
                                                size: 10,
                                                borderWidth: 0,
                                                color: '#42b3f5',
                                                unfilledColor: 'rgba(200, 200, 200, 0.2)',
                                                width: 40
                                            }}
                                        />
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
                                        <Image source={{ uri: image3 ? image3 : stationHouseDTO.imageStationHouse, cache: 'reload', }}
                                            style={{ marginLeft: 7, marginVertical: 10, padding: 10, width: sizes.width / 6, height: sizes.height / 11 }}
                                            indicator={ProgressBar}
                                            indicatorProps={{
                                                size: 10,
                                                borderWidth: 0,
                                                color: '#42b3f5',
                                                unfilledColor: 'rgba(200, 200, 200, 0.2)',
                                                width: 40
                                            }}
                                            resizeMode='cover'
                                        />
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
                        defaultButtonText={cbxGroupProblemName ? cbxGroupProblemName : languageData.GROUP_PROBLEM}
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
                        onFocus={() => { dispatch(fetchRootCbx('STATION_HOUSE_PROBLEM', cbxGroupProblem)); Keyboard.dismiss(); }}
                        // defaultValueByIndex={1}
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
                {props.updateDetailProgress ?
                    <>
                        <View style={styles.row} >
                            <View style={styles.leftRow}>
                                <View style={{ flexDirection: 'row', marginRight: 5 }}>
                                    <CText
                                        type='bold'
                                        size={15}
                                        label={languageData.PROCESSING_DETAIL + ":"}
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
                                value={resolveProgress}
                                onChangeText={setResolveProgress}
                                placeholder={languageData.PROCESSING_DETAIL}
                            />
                        </View>
                        <View style={[styles.imgBox, { paddingBottom: 10 }]}>
                            <View style={styles.leftRow}>
                                <View style={{ flexDirection: 'row', marginRight: 5 }}>
                                    <CText
                                        type='bold'
                                        size={15}
                                        label={languageData.PROCESSING_IMAGE + ":"}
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
                                    {lstImageResolved.length != 0 ?
                                        (<View style={{ flex: 1, paddingRight: 10 }}>
                                            <ScrollView horizontal >
                                                {
                                                    lstImageResolved.map((item, index) => (
                                                        <TouchableOpacity style={{ flexDirection: 'row', marginRight: 7 }} key={index}
                                                            onPress={() => { setImage([...lstImageResolved]), setVisibleModalImage(true), setIndexImg(index) }}>
                                                            <Image source={{ uri: item.uri }}
                                                                style={{ marginLeft: 7, marginVertical: 10, padding: 10, width: sizes.width / 6, height: sizes.height / 11 }}
                                                            />
                                                            <TouchableOpacity onPress={() => { deleteImage(index, 5) }} style={{ position: 'absolute', right: -6, top: 2, backgroundColor: colors.red, borderRadius: 10 }}>
                                                                <Icon name='x' size={15} color={'white'} />
                                                            </TouchableOpacity>
                                                            {render5 ? <LoadingIndicator styleLoad={{ position: 'absolute', justifyContent: 'center', left: 20, top: 15 }} /> : null}
                                                        </TouchableOpacity>
                                                    ))
                                                }
                                            </ScrollView>
                                        </View>)
                                        : (
                                            <View style={{ flex: 1, paddingRight: 10 }}>
                                                <ScrollView horizontal >
                                                    {
                                                        stationHouseDTO.lstUrl ? stationHouseDTO.lstUrl.map((item, index) => (
                                                            <TouchableOpacity style={{ flexDirection: 'row', marginRight: 7 }} key={index}
                                                                onPress={() => {
                                                                    setImage([...stationHouseDTO.lstUrl.map((img) => ({ url: img }))]),
                                                                        setVisibleModalImage(true),
                                                                        setIndexImg(index)
                                                                }}
                                                            >
                                                                <Image source={{ uri: item }}
                                                                    style={{ marginLeft: 7, marginVertical: 10, padding: 10, width: sizes.width / 6, height: sizes.height / 11 }}
                                                                />
                                                            </TouchableOpacity>
                                                        ))
                                                            : <View style={{ justifyContent: 'center', paddingRight: 7, flex: 1 }}>
                                                                <Image source={icons.empty_img}
                                                                    style={{ marginLeft: 7, marginVertical: 10, padding: 10, width: sizes.width / 6, height: sizes.height / 11 }}
                                                                    indicator={ProgressBar}
                                                                    indicatorProps={{
                                                                        size: 10,
                                                                        borderWidth: 0,
                                                                        color: '#42b3f5',
                                                                        unfilledColor: 'rgba(200, 200, 200, 0.2)',
                                                                        width: 40
                                                                    }}
                                                                />
                                                            </View>
                                                    }
                                                </ScrollView>
                                            </View>
                                        )
                                    }
                                    <View style={{ flex: 0.15, flexDirection: 'column', justifyContent: 'space-between', paddingRight: 10 }}>
                                        <TouchableOpacity
                                            onPress={() => {
                                                if (lstImageResolved.length == 5) {
                                                    Toast.show({
                                                        type: 'error',
                                                        text1: languageData.NOTIFICATION,
                                                        text2: languageData.LENGTH_OF_LIST_PROCESSING_IMAGE_WARNING,
                                                        autoHide: true,
                                                        visibilityTime: 2000
                                                    });
                                                } else {
                                                    openCamera(lstImageResolved, 5)
                                                }
                                            }}
                                            style={{ flex: 1, paddingVertical: 10 }}
                                        >
                                            <Icon name='camera' size={25} color={colors.black} />
                                        </TouchableOpacity>
                                        <TouchableOpacity style={{ paddingVertical: 10, flex: 1 }}
                                            onPress={() => {
                                                if (lstImageResolved.length == 5) {
                                                    Toast.show({
                                                        type: 'error',
                                                        text1: languageData.NOTIFICATION,
                                                        text2: languageData.LENGTH_OF_LIST_PROCESSING_IMAGE_WARNING,
                                                        autoHide: true,
                                                        visibilityTime: 2000
                                                    });
                                                } else {
                                                    openGallery(lstImageResolved, 5)
                                                }
                                            }}>
                                            <IconFontAwesome name='folder-open-o' size={25} color={colors.black} />
                                        </TouchableOpacity>
                                    </View>
                                </View>
                            </View>
                        </View></> : null}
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
                <View style={{ alignItems: 'center', marginTop: 20, marginBottom: 10, display: showButton() }}>
                    <Button
                        label={languageData.SAVE_CHANGE}
                        style={{ width: sizes.width / 2.5, height: sizes.height / 20 }}
                        onPress={() => { onEditPress() }}
                        loading={loading}
                    />
                </View>
            </ScrollView>

            <Modal
                visible={visibleModalImage}
                transparent={true}
                onRequestClose={() => { setVisibleModalImage(!visibleModalImage), setImage([]), setIndexImg(0) }}
                statusBarTranslucent
            >
                <ImageViewer
                    style={{ height: sizes.height / 2, width: sizes.width }}
                    imageUrls={image}
                    index={indexImg ? indexImg : 0}
                    onSwipeDown={() => {
                        setVisibleModalImage(!visibleModalImage), setImage([]), setIndexImg(0)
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
        paddingRight: 5,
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

export default EditStationHouseScreen;