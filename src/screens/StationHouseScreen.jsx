import React, { useEffect, useState, useRef } from 'react';
import { ActivityIndicator, Modal, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import DatePicker from 'react-native-date-picker';
import ImageViewer from 'react-native-image-zoom-viewer';
import Icon from 'react-native-vector-icons/Feather';
import IconIonicons from 'react-native-vector-icons/Ionicons';
import IconFontAwesome from 'react-native-vector-icons/FontAwesome';
import { useDispatch, useSelector } from 'react-redux';
import Button from '../components/Button.jsx';
import Combobox from '../components/Combobox.jsx';
import Container from '../components/Container.jsx';
import Divider from '../components/Divider.jsx';
import ItemStationHouse from '../components/ItemStationHouse.jsx';
import LoadingIndicator from '../components/LoadingIndicator.jsx';
import SizedBox from '../components/SizedBox.jsx';
import CText from '../components/Text.jsx';
import TopNavigation from '../components/TopNavigation.jsx';
import { colors, sizes } from '../constants/theme.js';
import { getCbxLstStationHouse, getLstStationHouse, getMoreLstStationHouse } from '../store/actions/stationhouse.action.js';
import { changealias, convert, mappingResolveStatus, mappingStatus } from '../utils/helper.js';
import SelectDropdown from 'react-native-select-dropdown';
import { fetchRootCbx } from '../store/actions/cbx.action.js';
import TopNavigationIcon from '../components/TopNavigationIcon.jsx';
import FastImage from 'react-native-fast-image';
import { getLstProvince } from '../store/actions/location.action.js';
import { FlashList } from '@shopify/flash-list';
var isDay = new Date();
const PAGE_SIZE = 40;

function StationHouseScreen({ navigation, route }) {
    const payload = route.params
    const { userProvinceId, userProvinceName, admin } = useSelector((state) => state.authState);
    const stationHouseState = useSelector((state) => state.stationHouseState);
    const cbxState = useSelector((state) => state.cbxState);
    const { languageData, code, name, flag } = useSelector((state) => state.languageState);
    const { listProvince, listDistrict, templistProvince, templistDistrict } = useSelector((state) => state.locationState);
    const lstStatus = [1, 2, 3];
    const lstProcessStatus = [0, 1, 2, 3];
    const [status, setStatus] = useState();
    const [statusName, setStatusName] = useState();
    const [resolveStatus, setResolveStatus] = useState();
    const [resolveStatusName, setResolveStatusName] = useState();
    const [fromDate, setFromDate] = useState(new Date(isDay.getFullYear(), isDay.getMonth(), isDay.getDate() - 10));
    const [toDate, setToDate] = useState(isDay);
    const [image, setImage] = useState([]);
    const [visibleModalImage, setVisibleModalImage] = useState(false);
    const [spin, setSpin] = useState(false);
    const [indexImg, setIndexImg] = useState(0);

    const [fromDateOpen, setFromDateOpen] = useState(false);
    const [toDateOpen, setToDateOpen] = useState(false);

    const [cbxStationHouse, setCbxStationHouse] = useState(stationHouseState.cbxStationHouse);
    const [cbxColumnType, setCbxColumnType] = useState(cbxState.cbxColumnType);
    const [cbxMasterColumn, setCbxMasterColumn] = useState(cbxState.cbxMasterColumn);

    const [stationHouseCode, setStationHouseCode] = useState();
    const [columnType, setColumnType] = useState();
    const [masterColumn, setMasterColumn] = useState();
    const [columnTypeId, setColumnTypeId] = useState();
    const [masterColumnId, setMasterColumnId] = useState();
    const [provinceId, setProvinceId] = useState();
    const [provinceName, setProvinceName] = useState();
    const [isProblem, setIsProblem] = useState();
    const dropdownRef = useRef({});
    const columnTypeRef = useRef({});
    const masterColumnRef = useRef({});
    const provinceRef = useRef({});
    const statusRef = useRef({});
    const resolveStatusRef = useRef({});
    const [showSearchTab, setShowSearchTab] = useState(true);
    const dispatch = useDispatch();
    const imageRef = useRef(null);
    const [pageSize, setPageSize] = useState(PAGE_SIZE);

    useEffect(() => {
        return () => {
            // Ngừng tải ảnh khi component bị hủy
            if (imageRef.current) {
                imageRef.current.cancel();
            }
        };
    }, []);

    const onSearchPress = () => {
        var body = {
            fromDate: convert(fromDate),
            toDate: convert(toDate),
            stationHouseCode,
            columnTypeId,
            masterColumnId,
            status,
            isAdmin: admin,
            provinceId,
            isProblem: isProblem ? 1 : 0,
            resolveStatus,
            pageIndex: 0,
            pageSize: pageSize
        }
        console.log(body);
        dispatch(getLstStationHouse(body));
    }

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
    useEffect(() => {
        setCbxColumnType(cbxState.cbxColumnType);
    }, [cbxState.loadingCT]);
    useEffect(() => {
        setCbxMasterColumn(cbxState.cbxMasterColumn);
    }, [cbxState.loadingMC]);
    useEffect(() => {
        setCbxStationHouse(stationHouseState.cbxStationHouse);
    }, [stationHouseState.loadingCbx]);
    useEffect(() => {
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
                            label={languageData.COLUMN_TYPE + ":"}
                        />
                    </View>
                    <SelectDropdown
                        ref={columnTypeRef}
                        data={cbxColumnType}
                        onFocus={() => { dispatch(fetchRootCbx('COLUMN_TYPE')) }}
                        // defaultValueByIndex={1}
                        defaultValue={columnType}
                        onSelect={(item, index) => {
                            setColumnType(item.name);
                            setColumnTypeId(item.id);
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
                            fontSize: 14,
                            textAlign: 'left',
                            marginLeft: 3,
                            opacity: columnType ? 1 : 0.4
                        }}
                        renderDropdownIcon={isOpened => {
                            return <TouchableOpacity onPress={() => { columnTypeRef.current.reset(), setColumnType(), setColumnTypeId() }}>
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
                            return <TouchableOpacity onPress={() => { dispatch(fetchRootCbx('COLUMN_TYPE')) }}>
                                {cbxState.loadingCT ? <LoadingIndicator size={20} color={colors.primary} /> : <Icon name={'search'} color={colors.green} size={18} />}
                            </TouchableOpacity>
                        }}
                        renderSearchInputRightIcon={() => {
                            return <TouchableOpacity onPress={() => { columnTypeRef.current.reset(), columnTypeRef.current.closeDropdown() }}>
                                <IconFontAwesome name={'check-circle'} color={colors.green} size={25} />
                            </TouchableOpacity>
                        }}
                    // onChangeSearchInputText={(value) => {
                    //     onSearchColumnType(value);
                    // }}
                    />
                </View>
                <View style={styles.row} >
                    <View style={styles.leftRow}>
                        <CText
                            type='bold'
                            size={15}
                            label={languageData.MASTER_COLUMN + ":"}
                        />
                    </View>
                    <SelectDropdown
                        ref={masterColumnRef}
                        data={cbxMasterColumn}
                        onFocus={() => { dispatch(fetchRootCbx('MASTER_COLUMN')) }}
                        // defaultValueByIndex={1}
                        defaultValue={masterColumn}
                        onSelect={(item, index) => {
                            setMasterColumn(item.code);
                            setMasterColumnId(item.id);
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
                            fontSize: 14,
                            textAlign: 'left',
                            marginLeft: 3,
                            opacity: masterColumn ? 1 : 0.4
                        }}
                        renderDropdownIcon={isOpened => {
                            return <TouchableOpacity onPress={() => { masterColumnRef.current.reset(), setMasterColumn(), setMasterColumnId() }}>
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
                            return <TouchableOpacity onPress={() => { dispatch(fetchRootCbx('MASTER_COLUMN')) }}>
                                {cbxState.loadingMC ? <LoadingIndicator size={20} color={colors.primary} /> : <Icon name={'search'} color={colors.green} size={18} />}
                            </TouchableOpacity>
                        }}
                        renderSearchInputRightIcon={() => {
                            return <TouchableOpacity onPress={() => { masterColumnRef.current.reset(), masterColumnRef.current.closeDropdown() }}>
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
                                return PAGE_SIZE;
                            });
                        }}
                        loading={stationHouseState.loading}
                    />
                </View>

            </View>
            <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }} onPress={() => setShowSearchTab(!showSearchTab)}>
                <CText numberOfLines={4} size={10} type={'bold'} style={{ marginHorizontal: 20, flex: 1, textAlign: 'left' }}>{languageData.SEARCH_RESULT + " (" + stationHouseState.listStationHouse.length + ')'}</CText>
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
                title={languageData.STATION_HOUSE_DATA}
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
                        onPress={() => { navigation.navigate('AddStationHouseScreen') }}
                    />}
            />
            <Divider />

            {/* {stationHouseState.loading
                ? <LoadingIndicator />

                : */}
            <FlashList
                estimatedItemSize={100}
                data={stationHouseState.listStationHouse}
                renderItem={({ item, index }) => {
                    return (
                        <ItemStationHouse item={item} index={index} setSpin={setSpin} setImage={setImage} setVisibleModalImage={setVisibleModalImage} fromDate={fromDate} toDate={toDate} setIndexImg={setIndexImg}
                            searchBody={{
                                fromDate: convert(fromDate),
                                toDate: convert(toDate),
                                stationHouseCode,
                                columnTypeId,
                                masterColumnId,
                                status,
                                isAdmin: admin,
                                provinceId
                            }} />
                    );
                }}
                ListHeaderComponent={contentHeader}
                keyExtractor={(item) => item.id}
                onEndReached={() => {
                    if (stationHouseState.listStationHouse.length > 0 && stationHouseState.listStationHouse.length >= pageSize) {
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
                    stationHouseState.loading && <View style={{ marginVertical: 10 }}>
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
                animationType={"fade"}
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
                    display: spin || stationHouseState.loading ? 'flex' : 'none'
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
export default StationHouseScreen;
