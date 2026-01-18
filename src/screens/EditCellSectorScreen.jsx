import React, { useEffect, useRef, useState } from 'react';
import {
    Alert,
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
import Image from 'react-native-image-progress';
import ImageViewer from 'react-native-image-zoom-viewer';
import ProgressBar from 'react-native-progress/Bar';
import SelectDropdown from 'react-native-select-dropdown';
import { Toast } from 'react-native-toast-message/lib/src/Toast';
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
import { editCellSectorData, updateDetailProgressCellSector, uploadCellSectorData } from '../services/cellsector.service.js';
import { fetchCbxAntenType, fetchCbxCell, fetchCbxFrequencyBand, fetchCbxOptionSetValue, fetchCbxProblem, fetchGroupProblem, fetchRootCbx } from '../store/actions/cbx.action';
import { getLstCellSector } from '../store/actions/cellsector.action.js';
import { getLstProvince } from '../store/actions/location.action';
import { getCbxLstStationHouse } from '../store/actions/stationhouse.action';
import { TYPES } from '../store/types.js';
import { changealias, convert, mappingValueLanguage } from '../utils/helper.js';
import { request, PERMISSIONS } from 'react-native-permissions';
import ImageResizer from 'react-native-image-resizer';
import { Chip } from 'react-native-paper';
import CheckBox from '@react-native-community/checkbox';
import IconEntypo from 'react-native-vector-icons/Entypo.js';
import Geolocation from 'react-native-geolocation-service';
import icons from '../constants/icons.js';
import DatePicker from 'react-native-date-picker';
import Combobox from '../components/Combobox.jsx';
import moment from 'moment';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

var isDay = new Date();
function EditCellSectorScreen({ navigation, route }) {
    const insets = useSafeAreaInsets();
    const { cellSectorDTO } = route.params;
    const props = route.params;
    const dispatch = useDispatch();
    React.useEffect(() => {
        dispatch(getLstProvince());
        dispatch({ type: TYPES.RE_SET_LANGUAGE });
        // (async () => {
        //     const granted = await PermissionsAndroid.request(
        //         PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        //     );
        // })();
    }, []);

    const { listProvince, listDistrict, templistProvince, templistDistrict } = useSelector((state) => state.locationState);
    const { userDistrictName, userProvinceName, userProvinceId, userDistrictId, staffId, userName, admin } = useSelector((state) => state.authState);
    const { languageData, code, name, flag } = useSelector((state) => state.languageState);
    const stationHouseState = useSelector((state) => state.stationHouseState);
    const cellSectorState = useSelector((state) => state.cellSectorState);

    const cbxState = useSelector((state) => state.cbxState);
    const [stationHouseCode, setStationHouseCode] = useState(cellSectorDTO.stationHouseCode);
    const [cellCode, setCellCode] = useState(cellSectorDTO.cellCode);
    const [technology, setTechnology] = useState(cellSectorDTO.technology);
    const [sector, setSector] = useState(cellSectorDTO.sector);
    const [frequencyBand, setFrequencyBand] = useState(cellSectorDTO.frequencyBand);
    const [antenHightColumn, setAntenHightColumn] = useState(cellSectorDTO.antenHightColumn);
    const [antenHightLand, setAntenHightLand] = useState(cellSectorDTO.antenHightLand);
    const [azimuth, setAzimuth] = useState(cellSectorDTO.azimuth);
    const [mechanicalTilt, setMechanicalTilt] = useState(cellSectorDTO.mechanicalTilt);
    const [electricTilt, setElectricTilt] = useState(cellSectorDTO.electricTilt);
    const [antenType, setAntenType] = useState(cellSectorDTO.antenType);
    const [problem, setProblem] = useState(cellSectorDTO.problem);
    const [valueInput, setValueInput] = useState();
    const [indexImg, setIndexImg] = useState();
    const [lstImageAnten, setLstImageAnten] = useState([]);
    const [lstImageMechanicalTilt, setLstImageMechanicalTilt] = useState([]);
    const [lstImageElectricTilt, setLstImageElectricTilt] = useState([]);
    const [lstImageAzimuth, setLstImageAzimuth] = useState([]);
    const [lstImageResolved, setLstImageResolved] = useState([]);
    const [cbxStationHouse, setCbxStationHouse] = useState(stationHouseState.cbxStationHouse);
    const [cbxAntenType, setCbxAntenType] = useState(cbxState.cbxAntenType);
    const [cbxFrequencyBand, setCbxFrequencyBand] = useState(cbxState.cbxFrequencyBand);
    const [cbxOptionSetValue, setCbxOptionSetValue] = useState(cbxState.cbxOptionSetValue);
    const [cbxCell, setCbxCell] = useState(cbxState.cbxCell);
    const [cbxProblem, setCbxProblem] = useState(cbxState.cbxProblem);
    const [render1, setRender1] = useState(false);
    const [render2, setRender2] = useState(false);
    const [render3, setRender3] = useState(false);
    const [render4, setRender4] = useState(false);
    const [render5, setRender5] = useState(false);
    const [resolveProgress, setResolveProgress] = useState(cellSectorDTO.resolveProgress ? cellSectorDTO.resolveProgress : null);
    const [cbxGroupProblem, setCbxGroupProblem] = useState(cellSectorDTO.groupProblemId ? cellSectorDTO.groupProblemId : null);
    const [cbxGroupProblemName, setCbxGroupProblemName] = useState(cellSectorDTO.groupProblemName ? cellSectorDTO.groupProblemName : null);

    const [checkbox, setCheckBox] = useState((cellSectorDTO.longitude && cellSectorDTO.latitude) ? true : false);
    const [longitude, setLongitude] = useState(cellSectorDTO.longitude);
    const [latitude, setLatitude] = useState(cellSectorDTO.latitude);
    const [image, setImage] = useState([]);
    const [visibleModalImage, setVisibleModalImage] = useState(false);
    const [loading, setLoading] = useState(false);
    const [fromDate, setFromDate] = useState(new Date(isDay.getFullYear(), isDay.getMonth(), isDay.getDate() - 10));
    const [toDate, setToDate] = useState(isDay);
    const [createdDatetime, setCreatedDatetime] = useState(
        () => {
            try {
                return moment(cellSectorDTO.createdDatetime, "DD/MM/YYYY HH:mm:ss").toDate();
            } catch (e) {
                return isDay;
            }
        }
    );
    const [dateOpen, setDateOpen] = useState(false);
    const dropdownRef = useRef({});
    const antenTypeRef = useRef({});
    const frequencyBandRef = useRef({});
    const networkTechnologyRef = useRef({});
    const sectorRef = useRef({});
    const cellRef = useRef({});
    const problemRef = useRef({});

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
    const showButton = () => {
        if (props.updateDetailProgress) {
            if (cellSectorDTO.resolveStatus != undefined && (cellSectorDTO.resolveStatus == 3 || cellSectorDTO.resolveStatus == 1)) {
                return 'none';
            } else {
                return 'flex';
            }
        } else {
            return 'flex';
        }
    }
    const deleteImage = (index, type) => {
        switch (type) {
            case 1:
                // ảnh tọa độ
                var list = lstImageAnten;
                list.splice(index, 1);
                setLstImageAnten([...list]);
                break;
            case 2:
                // ảnh cột
                var list = lstImageMechanicalTilt;
                list.splice(index, 1);
                setLstImageMechanicalTilt([...list]);
                break;
            case 3:
                // ảnh nhà trạm
                var list = lstImageElectricTilt;
                list.splice(index, 1);
                setLstImageElectricTilt([...list]);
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
    useEffect(() => {
        setCbxStationHouse(stationHouseState.cbxStationHouse);
    }, [stationHouseState.loadingCbx]);
    useEffect(() => {
        setCbxAntenType(cbxState.cbxAntenType);
    }, [cbxState.loadingAT]);
    useEffect(() => {
        setCbxFrequencyBand(cbxState.cbxFrequencyBand);
    }, [cbxState.loadingFB]);
    useEffect(() => {
        setCbxOptionSetValue(cbxState.cbxOptionSetValue);
    }, [cbxState.loadingOSV]);
    useEffect(() => {
        setCbxCell(cbxState.cbxCell);
    }, [cbxState.loadingCell]);
    useEffect(() => {
        setCbxProblem(cbxState.cbxProblem);
    }, [cbxState.loadingProblem]);
    const onSearchStationHouse = (value) => {
        const current = stationHouseState.cbxStationHouse.filter((item) => {
            return changealias(item.stationHouseCode).toLowerCase().includes(changealias(value).toLowerCase())
        });
        setStationHouseCode(value);
        setCbxStationHouse(current);
    };
    const onSearchAntenType = (value) => {
        const current = cbxState.cbxAntenType.filter((item) => {
            return changealias(item.type).toLowerCase().includes(changealias(value).toLowerCase())
        });
        setAntenType(value);
        setCbxAntenType(current);
    };
    const onSearchFrequencyBand = (value) => {
        const current = cbxState.cbxFrequencyBand.filter((item) => {
            return changealias(item.frequency).toLowerCase().includes(changealias(value).toLowerCase())
        });
        setFrequencyBand(value);
        setCbxFrequencyBand(current);
    };
    const onSearchTechnology = (value) => {
        const current = cbxState.cbxOptionSetValue.filter((item) => {
            return changealias(item.value).toLowerCase().includes(changealias(value).toLowerCase())
        });
        // setTechnology(value);
        setCbxOptionSetValue(current);
    };
    const onSearchSector = (value) => {
        const current = cbxState.cbxOptionSetValue.filter((item) => {
            return changealias(item.value).toLowerCase().includes(changealias(value).toLowerCase())
        });
        // setSector(value);
        setCbxOptionSetValue(current);
    };
    const onSearchCell = (value) => {
        const current = cbxState.cbxCell.filter((item) => {
            return changealias(item.cellCode).toLowerCase().includes(changealias(value).toLowerCase())
        });
        setCellCode(value);
        setCbxCell(current);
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
                    // setLstImageMechanicalTilt([...lst]);
                    ImageResizer.createResizedImage(response.assets[0].uri, response.assets[0].width, response.assets[0].height, 'JPEG', 60, 0)
                        .then((result) => {
                            console.log(result);
                            switch (type) {
                                case 1:
                                    // ảnh tọa độ
                                    setRender1(false)
                                    setLstImageAnten([{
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
                                    setLstImageMechanicalTilt([{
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
                                    setLstImageElectricTilt([{
                                        name: response.assets[0].fileName,
                                        fileCopyUri: null,
                                        size: response.assets[0].fileSize,
                                        type: response.assets[0].type,
                                        uri: "file://" + result.uri,
                                        url: "file://" + result.uri,
                                    }]);
                                    // ảnh nhà trạm
                                    break;
                                case 4:
                                    setRender4(false)
                                    setLstImageAzimuth([{
                                        name: response.assets[0].fileName,
                                        fileCopyUri: null,
                                        size: response.assets[0].fileSize,
                                        type: response.assets[0].type,
                                        uri: "file://" + result.uri,
                                        url: "file://" + result.uri,
                                    }]);
                                    // ảnh nhà trạm
                                    break;
                                case 5:
                                    setRender5(false)
                                    setLstImageResolved(prevImages => [...prevImages, {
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
                }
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
            console.log(type);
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
                    // setLstImageMechanicalTilt([...lst]);
                    if (type == 5) {
                        response.assets.forEach((img) => {
                            ImageResizer.createResizedImage(img.uri, img.width, img.height, 'JPEG', 60, 0)
                                .then((result) => {
                                    console.log("jztr", img);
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
                                        setLstImageAnten([{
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
                                        setLstImageMechanicalTilt([{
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
                                        setLstImageElectricTilt([{
                                            name: response.assets[0].fileName,
                                            fileCopyUri: null,
                                            size: result.fileSize,
                                            type: response.assets[0].type,
                                            uri: "file://" + result.uri,
                                            url: "file://" + result.uri,
                                        }]);
                                        // ảnh nhà trạm
                                        break;
                                    case 4:
                                        setRender4(false)
                                        setLstImageAzimuth([{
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
    const onUploadPress = async () => {
        try {
            setLoading(true);
            var latRegex = /^[-+]?([1-8]?\d(\.\d+)?|90(\.0+)?)$/;
            var lonRegex = /^[-+]?(180(\.0+)?|((1[0-7]\d)|([1-9]?\d))(\.\d+)?)$/;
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
            if (!technology) {
                Toast.show({
                    type: 'error',
                    text1: languageData.NOTIFICATION,
                    text2: languageData.REMIND_NETWORK_TECH,
                    autoHide: true,
                    visibilityTime: 2000
                });
                setLoading(false);
                return;
            }
            if (!cellCode) {
                Toast.show({
                    type: 'error',
                    text1: languageData.NOTIFICATION,
                    text2: languageData.REMIND_CELL_CODE,
                    autoHide: true,
                    visibilityTime: 2000
                });
                setLoading(false);
                return;
            }
            if (!sector) {
                Toast.show({
                    type: 'error',
                    text1: languageData.NOTIFICATION,
                    text2: languageData.REMIND_SECTOR,
                    autoHide: true,
                    visibilityTime: 2000
                });
                setLoading(false);
                return;
            }
            if (!frequencyBand) {
                Toast.show({
                    type: 'error',
                    text1: languageData.NOTIFICATION,
                    text2: languageData.REMIND_FREQUENCY_BAND,
                    autoHide: true,
                    visibilityTime: 2000
                });
                setLoading(false);
                return;
            }
            if (!antenHightColumn) {
                Toast.show({
                    type: 'error',
                    text1: languageData.NOTIFICATION,
                    text2: languageData.REMIND_ANTEN_HIGHT_COLUMN,
                    autoHide: true,
                    visibilityTime: 2000
                });
                setLoading(false);
                return;
            } else if (parseFloat(antenHightColumn) <= 0) {
                Toast.show({
                    type: 'error',
                    text1: languageData.NOTIFICATION,
                    text2: languageData.WARNING_ANTEN_HEIGHT,
                    autoHide: true,
                    visibilityTime: 2000
                });
                setLoading(false);
                return;
            }

            if (!antenHightLand) {
                Toast.show({
                    type: 'error',
                    text1: languageData.NOTIFICATION,
                    text2: languageData.REMIND_ANTEN_HIGHT_LAND,
                    autoHide: true,
                    visibilityTime: 2000
                });
                setLoading(false);
                return;
            } else if (parseFloat(antenHightLand) <= 0) {
                Toast.show({
                    type: 'error',
                    text1: languageData.NOTIFICATION,
                    text2: languageData.WARNING_ANTEN_HEIGHT,
                    autoHide: true,
                    visibilityTime: 2000
                });
                setLoading(false);
                return;
            }

            if (!azimuth) {
                Toast.show({
                    type: 'error',
                    text1: languageData.NOTIFICATION,
                    text2: languageData.REMIND_AZIMUTH,
                    autoHide: true,
                    visibilityTime: 2000
                });
                setLoading(false);
                return;
            }
            // if (!mechanicalTilt) {
            //     Toast.show({
            //         type: 'error',
            //         text1: languageData.NOTIFICATION,
            //         text2: languageData.REMIND_MECHANICAL_TILT,
            //         autoHide: true,
            //         visibilityTime: 2000
            //     });
            //     setLoading(false);
            //     return;
            // }
            // if (!electricTilt) {
            //     Toast.show({
            //         type: 'error',
            //         text1: languageData.NOTIFICATION,
            //         text2: languageData.REMIND_ELECTRIC_TILT,
            //         autoHide: true,
            //         visibilityTime: 2000
            //     });
            //     setLoading(false);
            //     return;
            // }
            if (!antenType) {
                Toast.show({
                    type: 'error',
                    text1: languageData.NOTIFICATION,
                    text2: languageData.REMIND_ANTEN_TYPE,
                    autoHide: true,
                    visibilityTime: 2000
                });
                setLoading(false);
                return;
            }

            if (lstImageAnten.length != 0) {
                listFileImage.append('lstImageAnten', {
                    name: lstImageAnten[0].name,
                    type: lstImageAnten[0].type,
                    uri: lstImageAnten[0].uri,
                });
            } else {
                listFileImage.append('lstImageAnten', "hí")
            }
            if (lstImageMechanicalTilt.length != 0) {
                listFileImage.append('lstImageMechanicalTilt', {
                    name: lstImageMechanicalTilt[0].name,
                    type: lstImageMechanicalTilt[0].type,
                    uri: lstImageMechanicalTilt[0].uri,
                });
            } else {
                listFileImage.append('lstImageMechanicalTilt', "hello");
            }
            console.log(lstImageElectricTilt)
            if (lstImageElectricTilt.length != 0) {
                listFileImage.append('lstImageElectricTilt', {
                    name: lstImageElectricTilt[0].name,
                    type: lstImageElectricTilt[0].type,
                    uri: lstImageElectricTilt[0].uri,
                });
            } else {
                listFileImage.append('lstImageElectricTilt', "chao");
            }
            if (lstImageAzimuth.length != 0) {
                listFileImage.append('lstImageAzimuth', {
                    name: lstImageAzimuth[0].name,
                    type: lstImageAzimuth[0].type,
                    uri: lstImageAzimuth[0].uri,
                });
            } else {
                listFileImage.append('lstImageAzimuth', "chao");
            }
            if (checkbox) {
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
                } else if (cellSectorDTO.lstUrl && cellSectorDTO.lstUrl.length > 0) {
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
            var data;
            if (props.updateDetailProgress) {
                data = await updateDetailProgressCellSector(listFileImage,
                    cellSectorDTO.id,
                    cellCode,
                    technology,
                    sector,
                    antenHightColumn,
                    antenHightLand,
                    frequencyBand,
                    azimuth,
                    mechanicalTilt ? mechanicalTilt : '',
                    electricTilt,
                    antenType,
                    stationHouseCode,
                    userProvinceId,
                    problem ? problem : "",
                    checkbox ? longitude : null,
                    checkbox ? latitude : null,
                    cbxGroupProblem ? cbxGroupProblem : 0,
                    resolveProgress,
                    moment(createdDatetime).format('YYYY-MM-DD HH:mm:ss.S')
                );
            } else {
                data = await editCellSectorData(listFileImage,
                    cellSectorDTO.id,
                    cellCode,
                    technology,
                    sector,
                    antenHightColumn,
                    antenHightLand,
                    frequencyBand,
                    azimuth,
                    mechanicalTilt ? mechanicalTilt : '',
                    electricTilt,
                    antenType,
                    stationHouseCode,
                    userProvinceId,
                    problem ? problem : "",
                    checkbox ? longitude : null,
                    checkbox ? latitude : null,
                    cbxGroupProblem > 0 ? cbxGroupProblem : 0,
                    moment(createdDatetime).format('YYYY-MM-DD HH:mm:ss.S')
                );
            }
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
                dispatch(getLstCellSector({ fromDate: convert(fromDate), toDate: convert(toDate), isAdmin: admin }));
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
                title={props.updateDetailProgress ? languageData.UPDATE_DETAIL_PROGESS_CELL_SECTOR : languageData.EDIT_CELL_SECTOR_DATA}
                colorTitle={colors.white}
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
                                label={languageData.NETWORK_TECH + ":"}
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
                        ref={networkTechnologyRef}
                        data={cbxOptionSetValue}
                        onFocus={() => { dispatch(fetchCbxOptionSetValue("TECHNOLOGY")) }}
                        // defaultValueByIndex={1}
                        defaultValue={technology}
                        onSelect={(item, index) => {
                            setTechnology(item.value)
                        }}
                        defaultButtonText={technology ? technology : languageData.NETWORK_TECH}
                        buttonTextAfterSelection={(selectedItem, index) => {
                            return selectedItem.value;
                        }}
                        rowTextForSelection={(item, index) => {
                            return item.value;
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
                            opacity: technology ? 1 : 0.6
                        }}
                        renderDropdownIcon={isOpened => {
                            return (cbxState.loadingOSV ? <LoadingIndicator size={20} color={colors.primary} /> : <Icon name={isOpened ? 'chevron-up' : 'chevron-down'} color={'#444'} size={18} />);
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
                            return <TouchableOpacity onPress={() => { dispatch(fetchCbxOptionSetValue("TECHNOLOGY")) }}>
                                {cbxState.loadingOSV ? <LoadingIndicator size={20} color={colors.primary} /> : <Icon name={'search'} color={colors.green} size={18} />}
                            </TouchableOpacity>
                        }}
                        renderSearchInputRightIcon={() => {
                            return <TouchableOpacity onPress={() => { networkTechnologyRef.current.reset(), networkTechnologyRef.current.closeDropdown() }}>
                                <IconFontAwesome name={'check-circle'} color={colors.green} size={25} />
                            </TouchableOpacity>
                        }}
                        onChangeSearchInputText={(value) => {
                            onSearchTechnology(value);
                        }}
                    />
                </View>
                <View style={styles.row} >
                    <View style={styles.leftRow}>
                        <View style={{ flexDirection: 'row', marginRight: 5 }}>
                            <CText
                                type='bold'
                                size={15}
                                label={languageData.CELL_CODE + ":"}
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
                        ref={cellRef}
                        data={cbxCell}
                        onFocus={() => {
                            if (stationHouseCode && technology) {
                                dispatch(fetchCbxCell(stationHouseCode, technology))
                            } else {
                                cellRef.current.closeDropdown()
                                Alert.alert(languageData.NOTIFICATION, languageData.REMIND_SHC_TECH,
                                    [
                                        {
                                            text: languageData.UNDERSTAND
                                        },
                                    ])
                            }

                        }}
                        // defaultValueByIndex={1}
                        defaultValue={cellCode}
                        onSelect={(item, index) => {
                            setCellCode(item.cellCode)
                        }}
                        defaultButtonText={cellCode ? cellCode : languageData.CELL_CODE}
                        buttonTextAfterSelection={(selectedItem, index) => {
                            return selectedItem.cellCode;
                        }}
                        rowTextForSelection={(item, index) => {
                            return item.cellCode;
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
                            opacity: cellCode ? 1 : 0.6
                        }}
                        renderDropdownIcon={isOpened => {
                            return (cbxState.loadingCell ? <LoadingIndicator size={20} color={colors.primary} /> : <Icon name={isOpened ? 'chevron-up' : 'chevron-down'} color={'#444'} size={18} />);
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
                            return <TouchableOpacity onPress={() => { dispatch(fetchCbxOptionSetValue("TECHNOLOGY")) }}>
                                {cbxState.loadingCell ? <LoadingIndicator size={20} color={colors.primary} /> : <Icon name={'search'} color={colors.green} size={18} />}
                            </TouchableOpacity>
                        }}
                        renderSearchInputRightIcon={() => {
                            return <TouchableOpacity onPress={() => { cellRef.current.reset(), cellRef.current.closeDropdown() }}>
                                <IconFontAwesome name={'check-circle'} color={colors.green} size={25} />
                            </TouchableOpacity>
                        }}
                        onChangeSearchInputText={(value) => {
                            onSearchCell(value);
                        }}
                    />
                </View>
                <View style={styles.row} >
                    <View style={styles.leftRow}>
                        <View style={{ flexDirection: 'row', marginRight: 5 }}>
                            <CText
                                type='bold'
                                size={15}
                                label={languageData.SECTOR + ":"}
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
                        ref={sectorRef}
                        data={cbxOptionSetValue}
                        onFocus={() => { dispatch(fetchCbxOptionSetValue("SECTOR")) }}
                        // defaultValueByIndex={1}
                        defaultValue={sector}
                        onSelect={(item, index) => {
                            setSector(item.value)
                        }}
                        defaultButtonText={sector ? sector : languageData.SECTOR}
                        buttonTextAfterSelection={(selectedItem, index) => {
                            return selectedItem.value;
                        }}
                        rowTextForSelection={(item, index) => {
                            return item.value;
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
                            opacity: sector ? 1 : 0.6
                        }}
                        renderDropdownIcon={isOpened => {
                            return (cbxState.loadingOSV ? <LoadingIndicator size={20} color={colors.primary} /> : <Icon name={isOpened ? 'chevron-up' : 'chevron-down'} color={'#444'} size={18} />);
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
                            return <TouchableOpacity onPress={() => { dispatch(fetchCbxOptionSetValue("SECTOR")) }}>
                                {cbxState.loadingOSV ? <LoadingIndicator size={20} color={colors.primary} /> : <Icon name={'search'} color={colors.green} size={18} />}
                            </TouchableOpacity>
                        }}
                        renderSearchInputRightIcon={() => {
                            return <TouchableOpacity onPress={() => { sectorRef.current.reset(), sectorRef.current.closeDropdown() }}>
                                <IconFontAwesome name={'check-circle'} color={colors.green} size={25} />
                            </TouchableOpacity>
                        }}
                        onChangeSearchInputText={(value) => {
                            onSearchSector(value);
                        }}
                    />
                </View>

                <View style={styles.row} >
                    <View style={styles.leftRow}>
                        <View style={{ flexDirection: 'row', marginRight: 5 }}>
                            <CText
                                type='bold'
                                size={15}
                                label={languageData.FREQUENCY_BAND + ":"}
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
                        ref={frequencyBandRef}
                        data={cbxFrequencyBand}
                        onFocus={() => { dispatch(fetchRootCbx('FREQUENCY_BAND')) }}
                        // defaultValueByIndex={1}
                        defaultValue={frequencyBand}
                        onSelect={(item, index) => {
                            setFrequencyBand(item.frequency)
                        }}
                        defaultButtonText={frequencyBand ? frequencyBand : languageData.FREQUENCY_BAND}
                        buttonTextAfterSelection={(selectedItem, index) => {
                            return selectedItem.frequency;
                        }}
                        rowTextForSelection={(item, index) => {
                            return item.frequency;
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
                            opacity: frequencyBand ? 1 : 0.6
                        }}
                        renderDropdownIcon={isOpened => {
                            return (cbxState.loadingFB ? <LoadingIndicator size={20} color={colors.primary} /> : <Icon name={isOpened ? 'chevron-up' : 'chevron-down'} color={'#444'} size={18} />);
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
                            return <TouchableOpacity onPress={() => { dispatch(fetchRootCbx('FREQUENCY_BAND')); }}>
                                {cbxState.loadingFB ? <LoadingIndicator size={20} color={colors.primary} /> : <Icon name={'search'} color={colors.green} size={18} />}
                            </TouchableOpacity>
                        }}
                        renderSearchInputRightIcon={() => {
                            return <TouchableOpacity onPress={() => { frequencyBandRef.current.reset(), frequencyBandRef.current.closeDropdown() }}>
                                <IconFontAwesome name={'check-circle'} color={colors.green} size={25} />
                            </TouchableOpacity>
                        }}
                        onChangeSearchInputText={(value) => {
                            onSearchFrequencyBand(value);
                        }}
                    />
                </View>
                <View style={styles.row} >
                    <View style={styles.leftRow}>
                        <View style={{ flexDirection: 'row', marginRight: 5 }}>
                            <CText
                                type='bold'
                                size={15}
                                label={languageData.ANTEN_HIGHT_COLUMN + ":"}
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
                        value={antenHightColumn}
                        onChangeText={setAntenHightColumn}
                        placeholder={languageData.ANTEN_HIGHT_COLUMN}
                        keyboardType='numeric'
                    />
                </View>
                <View style={styles.row} >
                    <View style={styles.leftRow}>
                        <View style={{ flexDirection: 'row', marginRight: 5 }}>
                            <CText
                                type='bold'
                                size={15}
                                label={languageData.ANTEN_HIGHT_LAND + ":"}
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
                        value={antenHightLand}
                        onChangeText={setAntenHightLand}
                        placeholder={languageData.ANTEN_HIGHT_LAND}
                        keyboardType='numeric'
                    />
                </View>
                <View style={styles.imgBox}>
                    <View style={styles.leftRow}>
                        <View style={{ flexDirection: 'row', marginRight: 5 }}>
                            <CText
                                type='bold'
                                size={15}
                                label={languageData.IMAGE_ANTEN + ":"}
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
                            {lstImageAnten.length != 0 ?
                                (<View style={{ flex: 1, paddingRight: 10 }}>
                                    <ScrollView horizontal >
                                        {
                                            lstImageAnten.map((item, index) => (
                                                <TouchableOpacity style={{ flexDirection: 'row', marginRight: 7 }} key={index}
                                                    onPress={() => { setImage([...lstImageAnten]), setVisibleModalImage(true) }}>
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
                                        <Image source={cellSectorDTO.imageAnten ? { uri: cellSectorDTO.imageAnten } : icons.empty_img}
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
                            <View style={{ flex: 0.15, flexDirection: 'column', justifyContent: 'space-between', paddingRight: 10 }}>
                                <TouchableOpacity
                                    onPress={() => { openCamera(lstImageAnten, 1) }}
                                    style={{ flex: 1, paddingVertical: 10 }}
                                >
                                    <Icon name='camera' size={25} color={colors.black} />
                                </TouchableOpacity>
                                <TouchableOpacity style={{ paddingVertical: 10, flex: 1 }} onPress={() => { openGallery(lstImageAnten, 1) }}>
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
                                label={languageData.AZIMUTH + ":"}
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
                        value={azimuth}
                        onChangeText={setAzimuth}
                        placeholder={languageData.AZIMUTH}
                        keyboardType='numeric'
                    />
                </View>
                <View style={styles.imgBox}>
                    <View style={styles.leftRow}>
                        <View style={{ flexDirection: 'row', marginRight: 5 }}>
                            <CText
                                type='bold'
                                size={15}
                                label={languageData.IMAGE_AZIMUTH + ":"}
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
                            {lstImageAzimuth.length != 0 ?
                                (<View style={{ flex: 1, paddingRight: 10 }}>
                                    <ScrollView horizontal >
                                        {
                                            lstImageAzimuth.map((item, index) => (
                                                <TouchableOpacity style={{ flexDirection: 'row', marginRight: 7 }} key={index}
                                                    onPress={() => { setImage([...lstImageAzimuth]), setVisibleModalImage(true) }}>
                                                    <Image source={{ uri: item.uri }}
                                                        style={{ marginLeft: 7, marginVertical: 10, padding: 10, width: sizes.width / 6, height: sizes.height / 11 }}
                                                    />
                                                    <TouchableOpacity onPress={() => { deleteImage(index, 2) }} style={{ position: 'absolute', right: -6, top: 2, backgroundColor: colors.red, borderRadius: 10 }}>
                                                        <Icon name='x' size={15} color={'white'} />
                                                    </TouchableOpacity>
                                                    {render4 ? <LoadingIndicator styleLoad={{ position: 'absolute', justifyContent: 'center', left: 20, top: 15 }} /> : null}
                                                </TouchableOpacity>
                                            ))
                                        }
                                    </ScrollView>
                                </View>)
                                : (
                                    <View style={{ justifyContent: 'center', paddingRight: 7, flex: 1 }}>
                                        <Image source={cellSectorDTO.imageAzimuth ? { uri: cellSectorDTO.imageAzimuth } : icons.empty_img}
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
                            <View style={{ flex: 0.15, flexDirection: 'column', justifyContent: 'space-between', paddingRight: 10 }}>
                                <TouchableOpacity
                                    onPress={() => { openCamera(lstImageAzimuth, 4) }}
                                    style={{ flex: 1, paddingVertical: 10 }}
                                >
                                    <Icon name='camera' size={25} color={colors.black} />
                                </TouchableOpacity>
                                <TouchableOpacity style={{ paddingVertical: 10, flex: 1 }} onPress={() => { openGallery(lstImageAzimuth, 4) }}>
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
                                label={languageData.MECHANICAL_TILT + ":"}
                            />
                        </View>
                    </View>
                    <Input
                        style={styles.rightRow}
                        value={mechanicalTilt}
                        onChangeText={setMechanicalTilt}
                        placeholder={languageData.MECHANICAL_TILT}
                        keyboardType='numeric'
                    />
                </View>
                <View style={styles.imgBox}>
                    <View style={styles.leftRow}>
                        <View style={{ flexDirection: 'row', marginRight: 5 }}>
                            <CText
                                type='bold'
                                size={15}
                                label={languageData.IMAGE_MECHANICAL_TILT + ":"}
                            />
                        </View>
                    </View>
                    <View style={{ flexDirection: 'row', flex: 1.6, borderRadius: 10, borderWidth: 0.5 }}>
                        <View style={{ flexDirection: 'row', textAlign: 'center', justifyContent: 'space-between', flex: 1 }}>
                            {lstImageMechanicalTilt.length != 0 ?
                                (<View style={{ flex: 1, paddingRight: 10 }}>
                                    <ScrollView horizontal >
                                        {
                                            lstImageMechanicalTilt.map((item, index) => (
                                                <TouchableOpacity style={{ flexDirection: 'row', marginRight: 7 }} key={index}
                                                    onPress={() => { setImage([...lstImageMechanicalTilt]), setVisibleModalImage(true) }}>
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
                                        <Image source={cellSectorDTO.imageMechanicalTilt ? { uri: cellSectorDTO.imageMechanicalTilt } : icons.empty_img}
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
                            <View style={{ flex: 0.15, flexDirection: 'column', justifyContent: 'space-between', paddingRight: 10 }}>
                                <TouchableOpacity
                                    onPress={() => { openCamera(lstImageMechanicalTilt, 2) }}
                                    style={{ flex: 1, paddingVertical: 10 }}
                                >
                                    <Icon name='camera' size={25} color={colors.black} />
                                </TouchableOpacity>
                                <TouchableOpacity style={{ paddingVertical: 10, flex: 1 }} onPress={() => { openGallery(lstImageMechanicalTilt, 2) }}>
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
                                label={languageData.ELECTRIC_TILT + ":"}
                            />
                            {/* <CText
                                color={colors.red}
                                size={20}
                                label=' *'
                                style={{ opacity: 1 }}
                            /> */}
                        </View>
                    </View>
                    <Input
                        style={styles.rightRow}
                        value={electricTilt}
                        onChangeText={setElectricTilt}
                        placeholder={languageData.ELECTRIC_TILT}
                        keyboardType='numeric'
                    />
                </View>
                <View style={styles.imgBox}>
                    <View style={styles.leftRow}>
                        <View style={{ flexDirection: 'row', marginRight: 5 }}>
                            <CText
                                type='bold'
                                size={15}
                                label={languageData.IMAGE_ELECTRIC_TILT + ":"}
                            />
                            {/* <CText
                                color={colors.red}
                                size={20}
                                label=' *'
                                style={{ opacity: 1 }}
                            /> */}
                        </View>
                    </View>
                    <View style={{ flexDirection: 'row', flex: 1.6, borderRadius: 10, borderWidth: 0.5 }}>
                        <View style={{ flexDirection: 'row', textAlign: 'center', justifyContent: 'space-between', flex: 1 }}>
                            {lstImageElectricTilt.length != 0 ?
                                (<View style={{ flex: 1, paddingRight: 10 }}>
                                    <ScrollView horizontal >
                                        {
                                            lstImageElectricTilt.map((item, index) => (
                                                <TouchableOpacity style={{ flexDirection: 'row', marginRight: 7 }} key={index}
                                                    onPress={() => { setImage([...lstImageElectricTilt]), setVisibleModalImage(true) }}>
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
                                        <Image source={cellSectorDTO.imageElectricTilt ? { uri: cellSectorDTO.imageElectricTilt } : icons.empty_img}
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
                            <View style={{ flex: 0.15, flexDirection: 'column', justifyContent: 'space-between', paddingRight: 10 }}>
                                <TouchableOpacity
                                    onPress={() => { openCamera(lstImageElectricTilt, 3) }}
                                    style={{ flex: 1, paddingVertical: 10 }}
                                >
                                    <Icon name='camera' size={25} color={colors.black} />
                                </TouchableOpacity>
                                <TouchableOpacity style={{ paddingVertical: 10, flex: 1 }} onPress={() => { openGallery(lstImageElectricTilt, 3) }}>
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
                                label={languageData.ANTEN_TYPE + ":"}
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
                        ref={antenTypeRef}
                        data={cbxAntenType}
                        onFocus={() => { dispatch(fetchRootCbx('ANTEN_TYPE')) }}
                        // defaultValueByIndex={1}
                        defaultValue={antenType}
                        onSelect={(item, index) => {
                            setAntenType(item.type)
                        }}
                        defaultButtonText={antenType ? antenType : languageData.ANTEN_TYPE}
                        buttonTextAfterSelection={(selectedItem, index) => {
                            return selectedItem.type;
                        }}
                        rowTextForSelection={(item, index) => {
                            return item.type;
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
                            opacity: antenType ? 1 : 0.6
                        }}
                        renderDropdownIcon={isOpened => {
                            return (cbxState.loadingAT ? <LoadingIndicator size={20} color={colors.primary} /> : <Icon name={isOpened ? 'chevron-up' : 'chevron-down'} color={'#444'} size={18} />);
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
                            return <TouchableOpacity onPress={() => { dispatch(fetchRootCbx('ANTEN_TYPE')) }}>
                                {cbxState.loadingAT ? <LoadingIndicator size={20} color={colors.primary} /> : <Icon name={'search'} color={colors.green} size={18} />}
                            </TouchableOpacity>
                        }}
                        renderSearchInputRightIcon={() => {
                            return <TouchableOpacity onPress={() => { antenTypeRef.current.reset(), antenTypeRef.current.closeDropdown() }}>
                                <IconFontAwesome name={'check-circle'} color={colors.green} size={25} />
                            </TouchableOpacity>
                        }}
                        onChangeSearchInputText={(value) => {
                            onSearchAntenType(value);
                        }}
                    />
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
                        onFocus={() => { dispatch(fetchGroupProblem({ groupCode: "CELL_SECTOR_PROBLEM" })); Keyboard.dismiss(); }}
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
                        // renderDropdownIcon={isOpened => {
                        //     return (cbxState.loadingGroupProblem ? <LoadingIndicator size={20} color={colors.primary} /> : <Icon name={isOpened ? 'chevron-up' : 'chevron-down'} color={'#444'} size={18} />);
                        // }}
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
                            return <TouchableOpacity onPress={() => { dispatch(fetchGroupProblem({ groupCode: "CELL_SECTOR_PROBLEM" })); Keyboard.dismiss(); }}>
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
                        onFocus={() => { dispatch(fetchRootCbx('CELL_SECTOR_PROBLEM', cbxGroupProblem)); Keyboard.dismiss(); }}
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
                            return <TouchableOpacity onPress={() => { dispatch(fetchRootCbx('CELL_SECTOR_PROBLEM', cbxGroupProblem)) }}>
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
                <View style={styles.row} >
                    <View style={styles.leftRow}>
                        <View style={{ flexDirection: 'row', marginRight: 5 }}>
                            <CText
                                type='bold'
                                size={15}
                                label={languageData.GET_LOCATION_CELL + ":"}
                            />
                        </View>
                    </View>
                    <View style={{ flex: 1.6, alignItems: 'flex-start' }}>
                        <CheckBox
                            value={checkbox}
                            onValueChange={(value) => {
                                setCheckBox(value);
                                if (value) {
                                    // getDeviceCurrentLocation()
                                } else {
                                    setLongitude(); setLatitude();
                                }
                            }}
                        />
                    </View>
                </View>
                <View style={{ display: checkbox ? "flex" : 'none' }}>
                    <View style={styles.row} >
                        <View style={styles.leftRow}>
                            <View style={{ flexDirection: 'row', marginRight: 5 }}>
                                <CText
                                    type='bold'
                                    size={15}
                                    label={languageData.LONGITUDE + ":"}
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
                                                            onPress={() => { setImage([...lstImageResolved]), setVisibleModalImage(true) }}>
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
                                                        cellSectorDTO.lstUrl ? cellSectorDTO.lstUrl.map((item, index) => (
                                                            <TouchableOpacity style={{ flexDirection: 'row', marginRight: 7 }} key={index}
                                                                onPress={() => {
                                                                    setImage([...cellSectorDTO.lstUrl.map((img) => ({ url: img }))]),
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
                <View style={{ alignItems: 'center', marginTop: 20, marginBottom: 20, display: showButton() }}>
                    <Button
                        label={languageData.SAVE_CHANGE}
                        style={{ width: sizes.width / 2.5, height: sizes.height / 20 }}
                        onPress={() => { onUploadPress() }}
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
                    index={0}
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
        paddingRight: 10,
        marginRight: 10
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

export default EditCellSectorScreen;