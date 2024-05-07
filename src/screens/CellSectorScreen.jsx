import { FlashList } from '@shopify/flash-list';
import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Modal, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import DatePicker from 'react-native-date-picker';
import FastImage from 'react-native-fast-image';
import ImageViewer from 'react-native-image-zoom-viewer';
import SelectDropdown from 'react-native-select-dropdown';
import Icon from 'react-native-vector-icons/Feather';
import IconFontAwesome from 'react-native-vector-icons/FontAwesome';
import IconIonicons from 'react-native-vector-icons/Ionicons';
import { useDispatch, useSelector } from 'react-redux';
import Button from '../components/Button.jsx';
import Combobox from '../components/Combobox.jsx';
import Container from '../components/Container.jsx';
import Divider from '../components/Divider.jsx';
import Input from '../components/Input.jsx';
import ItemCellSector from '../components/ItemCellSector.jsx';
import LoadingIndicator from '../components/LoadingIndicator.jsx';
import SizedBox from '../components/SizedBox.jsx';
import CText from '../components/Text.jsx';
import TopNavigation from '../components/TopNavigation.jsx';
import TopNavigationIcon from '../components/TopNavigationIcon.jsx';
import { colors, sizes } from '../constants/theme.js';
import { fetchCbxOptionSetValue, fetchRootCbx } from '../store/actions/cbx.action.js';
import { getLstCellSector } from '../store/actions/cellsector.action.js';
import { getLstProvince } from '../store/actions/location.action.js';
import { getCbxLstStationHouse } from '../store/actions/stationhouse.action.js';
import { TYPES } from '../store/types.js';
import { changealias, convert, mappingResolveStatus, mappingStatus } from '../utils/helper.js';

var isDay = new Date();
const PAGE_SIZE = 40;

function CellSectorScreen({ navigation, route }) {
    const payload = route.params
    const { staffInformation, userProvinceId, userProvinceName, admin } = useSelector((state) => state.authState);
    const cellSectorState = useSelector((state) => state.cellSectorState);
    const stationHouseState = useSelector((state) => state.stationHouseState);
    const cbxState = useSelector((state) => state.cbxState);
    const { languageData, code, name, flag } = useSelector((state) => state.languageState);
    const { listProvince, listDistrict, templistProvince, templistDistrict } = useSelector((state) => state.locationState);

    const [fromDate, setFromDate] = useState(new Date(isDay.getFullYear(), isDay.getMonth(), isDay.getDate() - 10));
    const [toDate, setToDate] = useState(isDay);
    const [image, setImage] = useState([]);
    const [visibleModalImage, setVisibleModalImage] = useState(false);
    const [spin, setSpin] = useState(false);
    const [indexImg, setIndexImg] = useState(0);
    const [isProblem, setIsProblem] = useState();
    const [fromDateOpen, setFromDateOpen] = useState(false);
    const [toDateOpen, setToDateOpen] = useState(false);
    const lstStatus = [1, 2, 3];
    const lstProcessStatus = [0, 1, 2, 3];
    const [status, setStatus] = useState();
    const [statusName, setStatusName] = useState();
    const [resolveStatus, setResolveStatus] = useState();
    const [resolveStatusName, setResolveStatusName] = useState();
    const [cbxStationHouse, setCbxStationHouse] = useState(stationHouseState.cbxStationHouse);
    const [cbxAntenType, setCbxAntenType] = useState(cbxState.cbxAntenType);
    const [cbxFrequencyBand, setCbxFrequencyBand] = useState(cbxState.cbxFrequencyBand);
    const [cbxOptionSetValue, setCbxOptionSetValue] = useState(cbxState.cbxOptionSetValue);
    const [cbxCell, setCbxCell] = useState(cbxState.cbxCell);
    const [stationHouseCode, setStationHouseCode] = useState();
    const [cellCode, setCellCode] = useState();
    const [technology, setTechnology] = useState();
    const [sector, setSector] = useState();
    const [frequencyBand, setFrequencyBand] = useState();
    const [antenType, setAntenType] = useState();
    const [frequencyBandId, setFrequencyBandId] = useState();
    const [antenTypeId, setAntenTypeId] = useState();
    const [provinceId, setProvinceId] = useState();
    const [provinceName, setProvinceName] = useState();
    const dropdownRef = useRef({});
    const antenTypeRef = useRef({});
    const frequencyBandRef = useRef({});
    const networkTechnologyRef = useRef({});
    const sectorRef = useRef({});
    const cellRef = useRef({});
    const inputRef = useRef(null);
    const imageRef = useRef(null);
    const provinceRef = useRef({});
    const statusRef = useRef({});
    const resolveStatusRef = useRef({});
    const [pageSize, setPageSize] = useState(PAGE_SIZE);

    useEffect(() => {
        return () => {
            // Ngừng tải ảnh khi component bị hủy
            if (imageRef.current) {
                imageRef.current.cancel();
            }
        };
    }, []);
    const handleBlur = () => {
        inputRef.current.blur();
    };
    const [showSearchTab, setShowSearchTab] = useState(true);


    const dispatch = useDispatch();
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
        setTechnology(value);
        setCbxOptionSetValue(current);
    };
    const onSearchSector = (value) => {
        const current = cbxState.cbxOptionSetValue.filter((item) => {
            return changealias(item.value).toLowerCase().includes(changealias(value).toLowerCase())
        });
        setSector(value);
        setCbxOptionSetValue(current);
    };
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

    const onSearchPress = () => {
        var body = {
            fromDate: convert(fromDate),
            toDate: convert(toDate),
            stationHouseCode,
            technology,
            sector,
            frequencyBandId,
            antenTypeId,
            cellCode,
            status,
            isAdmin: admin,
            provinceId,
            isProblem: isProblem ? 1 : 0,
            resolveStatus,
            pageIndex: 0,
            pageSize: pageSize
        }
        dispatch(getLstCellSector(body));
    }
    useEffect(() => {
        dispatch({ type: TYPES.RE_SET_LANGUAGE });
        onSearchPress();
    }, [pageSize]);

    const contentHeader = (
        <>
            <View style={{ paddingTop: 5, display: showSearchTab ? "flex" : "none" }}>
                <View style={styles.row}>
                    <Combobox
                        style={styles.rightRow}
                        value={convert(fromDate)}
                        onPress={() => { setFromDateOpen(true) }}
                        editable={false}
                        rightAction={
                            <IconFontAwesome name='calendar' size={15} style={{ marginRight: 5 }} color={'green'} />
                        }
                    />
                    <View style={{ justifyContent: 'center' }}><Text> --- </Text></View>
                    <Combobox
                        style={styles.rightRow}
                        value={convert(toDate)}
                        onPress={() => { setToDateOpen(true) }}
                        editable={false}
                        rightAction={
                            <IconFontAwesome name='calendar' size={15} style={{ marginRight: 5 }} color={'green'} />
                        }
                    />
                </View>
                <View style={styles.row} >
                    <View style={styles.leftRow}>
                        <CText
                            type='bold'
                            size={15}
                            label={languageData.CELL_CODE + ":"}
                        />
                    </View>
                    <Input
                        style={styles.rightRow}
                        value={cellCode}
                        onChangeText={setCellCode}
                        placeholder={languageData.CELL_CODE}
                        placeholderTextColor={colors.gray}
                        ref={inputRef}
                    />
                </View>
                {admin ? <View style={styles.row} >
                    <View style={styles.leftRow}>
                        <View style={{ flexDirection: 'row', marginRight: 5 }}>
                            <CText
                                type='bold'
                                size={15}
                                label={languageData.PROVINCE + ":"}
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
                            fontSize: 14,
                            textAlign: 'left',
                            marginLeft: 3,
                            opacity: provinceId ? 1 : 0.4
                        }}
                        renderDropdownIcon={isOpened => {
                            return <TouchableOpacity onPress={() => { provinceRef.current.reset(), setProvinceId(), setStationHouseCode(), setProvinceName(), dropdownRef.current.reset() }}>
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
                        <CText
                            type='bold'
                            size={15}
                            label={languageData.STATION_HOUSE_CODE + ":"}
                        />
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
                            fontSize: 14,
                            textAlign: 'left',
                            marginLeft: 3,
                            opacity: stationHouseCode ? 1 : 0.4
                        }}
                        renderDropdownIcon={isOpened => {
                            return <TouchableOpacity onPress={() => { dropdownRef.current.reset(), setStationHouseCode() }}>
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
                        <CText
                            type='bold'
                            size={15}
                            label={languageData.NETWORK_TECH + ":"}
                        />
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
                            fontSize: 14,
                            textAlign: 'left',
                            marginLeft: 3,
                            opacity: technology ? 1 : 0.4
                        }}
                        renderDropdownIcon={isOpened => {
                            return <TouchableOpacity onPress={() => { networkTechnologyRef.current.reset(), setTechnology() }}>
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
                        <CText
                            type='bold'
                            size={15}
                            label={languageData.SECTOR + ":"}
                        />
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
                            fontSize: 14,
                            textAlign: 'left',
                            marginLeft: 3,
                            opacity: sector ? 1 : 0.4
                        }}
                        renderDropdownIcon={isOpened => {
                            return <TouchableOpacity onPress={() => { sectorRef.current.reset(), setSector() }}>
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
                        <CText
                            type='bold'
                            size={15}
                            label={languageData.FREQUENCY_BAND + ":"}
                        />
                    </View>
                    <SelectDropdown
                        ref={frequencyBandRef}
                        data={cbxFrequencyBand}
                        onFocus={() => { dispatch(fetchRootCbx('FREQUENCY_BAND')) }}
                        // defaultValueByIndex={1}
                        defaultValue={frequencyBand}
                        onSelect={(item, index) => {
                            setFrequencyBand(item.frequency);
                            setFrequencyBandId(item.id);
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
                            fontSize: 14,
                            textAlign: 'left',
                            marginLeft: 3,
                            opacity: frequencyBand ? 1 : 0.4
                        }}
                        renderDropdownIcon={isOpened => {
                            return <TouchableOpacity onPress={() => { frequencyBandRef.current.reset(), setFrequencyBand(), setFrequencyBandId() }}>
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
                            return <TouchableOpacity onPress={() => { dispatch(fetchRootCbx('FREQUENCY_BAND')); }}>
                                {cbxState.loadingFB ? <LoadingIndicator size={20} color={colors.primary} /> : <Icon name={'search'} color={colors.green} size={18} />}
                            </TouchableOpacity>
                        }}
                        renderSearchInputRightIcon={() => {
                            return <TouchableOpacity onPress={() => { frequencyBandRef.current.reset(), frequencyBandRef.current.closeDropdown() }}>
                                <IconFontAwesome name={'check-circle'} color={colors.green} size={25} />
                            </TouchableOpacity>
                        }}
                    // onChangeSearchInputText={(value) => {
                    //     onSearchFrequencyBand(value);
                    // }}
                    />
                </View>
                <View style={styles.row} >
                    <View style={styles.leftRow}>
                        <CText
                            type='bold'
                            size={15}
                            label={languageData.ANTEN_TYPE + ":"}
                        />
                    </View>
                    <SelectDropdown
                        ref={antenTypeRef}
                        data={cbxAntenType}
                        onFocus={() => { dispatch(fetchRootCbx('ANTEN_TYPE')) }}
                        // defaultValueByIndex={1}
                        defaultValue={antenType}
                        onSelect={(item, index) => {
                            setAntenType(item.type);
                            setAntenTypeId(item.id);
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
                            fontSize: 14,
                            textAlign: 'left',
                            marginLeft: 3,
                            opacity: antenType ? 1 : 0.4
                        }}
                        renderDropdownIcon={isOpened => {
                            return <TouchableOpacity onPress={() => { antenTypeRef.current.reset(), setAntenType(), setAntenTypeId() }}>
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
                            return <TouchableOpacity onPress={() => { dispatch(fetchRootCbx('ANTEN_TYPE')) }}>
                                {cbxState.loadingAT ? <LoadingIndicator size={20} color={colors.primary} /> : <Icon name={'search'} color={colors.green} size={18} />}
                            </TouchableOpacity>
                        }}
                        renderSearchInputRightIcon={() => {
                            return <TouchableOpacity onPress={() => { antenTypeRef.current.reset(), antenTypeRef.current.closeDropdown() }}>
                                <IconFontAwesome name={'check-circle'} color={colors.green} size={25} />
                            </TouchableOpacity>
                        }}
                    // onChangeSearchInputText={(value) => {
                    //     onSearchAntenType(value);
                    // }}
                    />
                </View>
                <View style={styles.row} >
                    <View style={styles.leftRow}>
                        <CText
                            type='bold'
                            size={15}
                            label={languageData.STATUS + ":"}
                        />
                    </View>
                    <SelectDropdown
                        ref={statusRef}
                        data={lstStatus}
                        // onFocus={() => { dispatch(fetchRootCbx('MASTER_COLUMN')) }}
                        // defaultValueByIndex={1}
                        defaultValue={mappingStatus(status, languageData)}
                        onSelect={(item, index) => {
                            setStatus(item);
                            setStatusName(mappingStatus(item, languageData));
                        }}
                        defaultButtonText={statusName ? statusName : languageData.STATUS}
                        buttonTextAfterSelection={(selectedItem, index) => {
                            return mappingStatus(selectedItem, languageData);
                        }}
                        rowTextForSelection={(item, index) => {
                            return mappingStatus(item, languageData);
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
                            fontSize: 14,
                            textAlign: 'left',
                            marginLeft: 3,
                            opacity: status ? 1 : 0.4
                        }}
                        renderDropdownIcon={isOpened => {
                            return <TouchableOpacity onPress={() => { statusRef.current.reset(), setStatus(), setStatusName() }}>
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
                        // renderSearchInputLeftIcon={() => {
                        //     return <TouchableOpacity>
                        //         {cbxState.loadingMC ? <LoadingIndicator size={20} color={colors.primary} /> : <Icon name={'search'} color={colors.green} size={18} />}
                        //     </TouchableOpacity>
                        // }}
                        renderSearchInputRightIcon={() => {
                            return <TouchableOpacity onPress={() => { statusRef.current.reset(), statusRef.current.closeDropdown() }}>
                                <IconFontAwesome name={'check-circle'} color={colors.green} size={25} />
                            </TouchableOpacity>
                        }}
                    // onChangeSearchInputText={(value) => {
                    //     onSearchMasterColumn(value);
                    // }}
                    />
                </View>
                <View style={styles.row} >
                    <View style={styles.leftRow}>
                        <CText
                            type='bold'
                            size={15}
                            label={languageData.RESOLVE_STATUS + ":"}
                        />
                    </View>
                    <SelectDropdown
                        ref={resolveStatusRef}
                        data={lstProcessStatus}
                        // onFocus={() => { dispatch(fetchRootCbx('MASTER_COLUMN')) }}
                        // defaultValueByIndex={1}
                        defaultValue={mappingResolveStatus(resolveStatus, languageData)}
                        onSelect={(item, index) => {
                            setResolveStatus(item);
                            setResolveStatusName(mappingResolveStatus(item, languageData));
                        }}
                        defaultButtonText={resolveStatusName ? resolveStatusName : languageData.RESOLVE_STATUS}
                        buttonTextAfterSelection={(selectedItem, index) => {
                            return mappingResolveStatus(selectedItem, languageData);
                        }}
                        rowTextForSelection={(item, index) => {
                            return mappingResolveStatus(item, languageData);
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
                            fontSize: 14,
                            textAlign: 'left',
                            marginLeft: 3,
                            opacity: resolveStatus != undefined ? 1 : 0.4
                        }}
                        renderDropdownIcon={isOpened => {
                            return <TouchableOpacity onPress={() => { resolveStatusRef.current.reset(), setResolveStatus(), setResolveStatusName() }}>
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
                        // renderSearchInputLeftIcon={() => {
                        //     return <TouchableOpacity>
                        //         {cbxState.loadingMC ? <LoadingIndicator size={20} color={colors.primary} /> : <Icon name={'search'} color={colors.green} size={18} />}
                        //     </TouchableOpacity>
                        // }}
                        renderSearchInputRightIcon={() => {
                            return <TouchableOpacity onPress={() => { resolveStatusRef.current.reset(), resolveStatusRef.current.closeDropdown() }}>
                                <IconFontAwesome name={'check-circle'} color={colors.green} size={25} />
                            </TouchableOpacity>
                        }}
                    // onChangeSearchInputText={(value) => {
                    //     onSearchMasterColumn(value);
                    // }}
                    />
                </View>
                {/* <View style={styles.row} >
                    <View style={styles.leftRow}>
                        <CText
                            type='bold'
                            size={15}
                            label={languageData.IS_PROBLEM + ":"}
                        />
                    </View>
                    <View style={styles.rightRow}>
                        <CheckBox value={isProblem} onValueChange={(value) => { setIsProblem(value) }} boxType='square' />
                    </View>
                </View> */}
                <View style={{ alignItems: 'center', marginVertical: 5 }}>
                    <Button
                        label={languageData.SEARCH}
                        style={{ width: sizes.width / 2.5, height: sizes.height / 20 }}
                        onPress={() => {
                            setPageSize(prev => {
                                if (prev == PAGE_SIZE) {
                                    onSearchPress();
                                }
                                handleBlur()
                                return PAGE_SIZE;
                            });
                        }}
                        loading={cellSectorState.loading}
                    />
                </View>

            </View>
            <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }} onPress={() => setShowSearchTab(!showSearchTab)}>
                <CText numberOfLines={4} size={10} type={'bold'} style={{ marginHorizontal: 20, flex: 1, textAlign: 'left' }}>{languageData.SEARCH_RESULT + " (" + cellSectorState.listCellSector.length + ')'}</CText>
                {
                    showSearchTab
                        ? <Icon name={"chevron-down"} size={28} color={colors.black} />
                        : <Icon name={"chevron-up"} size={28} color={colors.black} />
                }
                <CText numberOfLines={4} size={10} type={'bold'} style={{ marginHorizontal: 20, flex: 1, textAlign: 'right' }}>{languageData.PROVINCE + ": " + (admin ? (provinceId ? provinceName : languageData.ALL) : userProvinceName)}</CText>
            </TouchableOpacity>
            <Divider />
        </>
    );
    return (
        <Container style={{
            flex: 1,
            backgroundColor: colors.white
        }}>
            <TopNavigation
                style={{ backgroundColor: '#f49e2b', paddingHorizontal: 5 }}
                title={languageData.CELL_SECTOR_DATA}
                leftAction={(
                    <TouchableOpacity onPress={() => { navigation.goBack() }}>
                        <Icon name={"chevron-left"} size={30} color={colors.white} />
                    </TouchableOpacity>
                )}
                rightAction={
                    <TopNavigationIcon
                        icon='plus-square'
                        style={{ backgroundColor: colors.primary }}
                        color={colors.white}
                        size={30}
                        // backgroundColor={colors.white}
                        onPress={() => { navigation.navigate('AddCellSectorScreen') }}
                    />}
            />
            <Divider />

            {/* {cellSectorState.loading
                ? <LoadingIndicator />

                : */}
            <FlashList
                estimatedItemSize={100}
                data={cellSectorState.listCellSector}
                renderItem={({ item, index }) => {
                    return (
                        <ItemCellSector item={item} index={index} setSpin={setSpin} setImage={setImage} setVisibleModalImage={setVisibleModalImage} fromDate={fromDate} toDate={toDate} setIndexImg={setIndexImg}
                            searchBody={{
                                fromDate: convert(fromDate),
                                toDate: convert(toDate),
                                stationHouseCode,
                                technology,
                                sector,
                                frequencyBandId,
                                antenTypeId,
                                cellCode,
                                status,
                                isAdmin: admin,
                                provinceId
                            }}
                        />
                    );
                }}
                ListHeaderComponent={contentHeader}
                keyExtractor={(item) => item.id}
                onEndReached={() => {
                    if (cellSectorState.listCellSector.length > 0 && cellSectorState.listCellSector.length >= pageSize) {
                        setPageSize(prev => prev + PAGE_SIZE);
                    }
                }}
                onEndReachedThreshold={0.4}
                ListEmptyComponent={
                    <Container center>
                        <SizedBox height={10} />
                        <CText size={17} >
                            {languageData.NO_RESULT}
                        </CText>
                    </Container>
                }
                ListFooterComponent={
                    cellSectorState.loading && <View style={{ marginVertical: 10 }}>
                        <LoadingIndicator color={colors.primary} />
                    </View>
                }
            />
            {/* } */}

            <DatePicker
                maximumDate={toDate}
                modal
                open={fromDateOpen}
                date={fromDate}
                mode='date'
                onConfirm={(date) => {
                    setFromDateOpen(false)
                    setFromDate(date)
                }}
                onCancel={() => {
                    setFromDateOpen(false)
                }}
                confirmText='Xác nhận'
                cancelText='Hủy'
                title='Từ ngày'
                theme='light'
            />
            <DatePicker
                maximumDate={isDay}
                minimumDate={fromDate}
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
                confirmText='Xác nhận'
                cancelText='Hủy'
                title='Đến ngày'
                theme='light'

            />
            <Modal
                visible={visibleModalImage}
                transparent={true}
                onRequestClose={() => { setVisibleModalImage(!visibleModalImage), setImage([]) }}
            >
                <ImageViewer
                    style={{ height: sizes.height / 2, width: sizes.width }}
                    imageUrls={image}
                    index={indexImg}
                    onSwipeDown={() => {
                        setVisibleModalImage(!visibleModalImage), setImage([])
                    }}
                    loadingRender={() => {
                        return <View style={{ width: '100%' }}>
                            <ActivityIndicator
                                color={'grey'}
                                size="large"
                                style={{
                                    height: sizes.height,
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                }}
                            /></View>
                    }}
                    renderHeader={() => {
                        return <SafeAreaView style={{ zIndex: 1, position: 'absolute', right: 10, top: 10 }}>
                            <TouchableOpacity style={{ justifyContent: 'center', alignItems: 'center' }} onPress={() => { setVisibleModalImage(!visibleModalImage), setImage([]) }} >
                                <Icon size={30} color='white' name="x" type='material' />
                            </TouchableOpacity >
                        </SafeAreaView>
                    }}
                    renderImage={(props) => {
                        return <FastImage
                            ref={imageRef}
                            style={{ flex: 1, width: '100%', height: "100%" }}
                            source={{
                                uri: props.source.uri,
                                priority: FastImage.priority.high,
                            }}
                            resizeMode={FastImage.resizeMode.contain}
                            defaultSource={require('../assets/images/pls_wait.png')}
                        />
                    }}
                    enableSwipeDown={true}
                />
            </Modal>
            {/* <View
                style={{
                    position: 'absolute',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: 'white',
                    opacity: 0.7,
                    left: 0,
                    right: 0,
                    top: 0,
                    bottom: 0,
                    display: spin || cellSectorState.loading ? 'flex' : 'none'
                }}>
                <ActivityIndicator size={sizes.width / 4} color={colors.red} style={{ opacity: 1 }} />
            </View> */}
        </Container>
    );
}

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 2,
        marginHorizontal: sizes.padding * 2
    },
    leftRow: {
        flexDirection: 'row',
        flex: 1
    },
    rightRow: {
        flex: 2
    },
    item: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',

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
    list: {
        marginHorizontal: 6,
        marginBottom: 3,
        marginTop: 2,
        padding: 5,
        flex: 1,
        borderWidth: 0.5, borderRadius: 10, borderColor: colors.green,
        backgroundColor: "#FFFFCC"
    },
    contentContainer: {
        marginHorizontal: sizes.padding,
        padding: 5,
        backgroundColor: colors.white,
    },
    dropdown1RowTxtStyle: {
        fontFamily: 'HelveticaNeue-Medium',
        color: colors.black,
        fontSize: 13,
        textAlign: 'left'
    },
})
export default CellSectorScreen;
