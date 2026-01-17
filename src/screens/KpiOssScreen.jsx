import { FlashList } from '@shopify/flash-list';
import React, { useEffect, useRef, useState } from 'react';
import {
    ActivityIndicator,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import DatePicker from 'react-native-date-picker';
import SelectDropdown from 'react-native-select-dropdown';
import { Toast } from 'react-native-toast-message/lib/src/Toast.js';
import Icon from 'react-native-vector-icons/Feather';
import IconFontAwesome from 'react-native-vector-icons/FontAwesome';
import IconIonicons from 'react-native-vector-icons/Ionicons';
import { useDispatch, useSelector } from 'react-redux';
import Button from '../components/Button.jsx';
import Combobox from '../components/Combobox.jsx';
import Container from '../components/Container.jsx';
import Divider from '../components/Divider.jsx';
import Input from '../components/Input.jsx';
import ItemKpiOss from '../components/ItemKpiOss.jsx';
import LoadingIndicator from '../components/LoadingIndicator.jsx';
import SizedBox from '../components/SizedBox.jsx';
import CText from '../components/Text.jsx';
import TopNavigation from '../components/TopNavigation.jsx';
import TopNavigationIcon from '../components/TopNavigationIcon.jsx';
import { colors, fonts, sizes } from '../constants/theme';
import { getConfigCell } from '../services/kpi.service.js';
import { fetchAllCell, fetchFilterCellName, fetchTrendKPIConfig } from '../store/actions/kpi.action.js';
import { TYPES } from '../store/types.js';
import { changealias, convert, convertYMD } from '../utils/helper.js';
import { useSafeAreaInsets } from 'react-native-safe-area-context'

var isDay = new Date();
const PAGE_SIZE = 40;
function KpiOssScreen({ navigation }) {
    const dispatch = useDispatch();
    const { languageData, code, name, flag } = useSelector((state) => state.languageState);
    const kpiState = useSelector((state) => state.kpiState);
    const [cellCode, setCellCode] = useState();
    const [showSearchTab, setShowSearchTab] = useState(true);
    const [fromDate, setFromDate] = useState(new Date(isDay.getFullYear(), isDay.getMonth(), isDay.getDate() - 1));
    const [toDate, setToDate] = useState(isDay);
    const [fromDateOpen, setFromDateOpen] = useState(false);
    const [toDateOpen, setToDateOpen] = useState(false);
    const [pageIndex, setPageIndex] = useState(1);
    const dropdownRef = useRef({});
    const [filter, setFilter] = useState();
    const [cbxCellName, setCbxCellName] = useState(kpiState.listFilterCellName);
    const [lstCellName, setLstCellName] = useState([]);
    const [euTranCell, setEuTranCell] = useState();
    const [checkAll, setCheckAll] = useState(false);
    const [spin, setSpin] = useState(false);
    const [eNodeBid, setENodeBid] = useState();
    const [cellId, setCellId] = useState();
    const [pageSize, setPageSize] = useState(PAGE_SIZE);

    useEffect(() => {
        onSearchPress();
        dispatch(fetchFilterCellName({}));
        dispatch(fetchTrendKPIConfig({ type: 1 })); //type =1 : 4g
    }, [filter, pageSize]);
    useEffect(() => {
        setCbxCellName(kpiState.listFilterCellName);
    }, [kpiState.loadingCbx]);
    const onSearchCellName = (value) => {
        setCellCode(value);
        dispatch(fetchFilterCellName({ cellName: value }))
        // console.log(current);
        // setCbxCellName(current);
    };

    const onSearchPress = () => {
        setPageIndex(1);
        var body = {
            fromDate: convertYMD(fromDate),
            toDate: convertYMD(toDate),
            limitValue: pageSize,
            fromRow: 0,
            cellName: cellCode,
            euTranCell: euTranCell ? euTranCell : null,
            nodeId: eNodeBid ? eNodeBid : null,
            cellId: cellId ? cellId : null
        }
        console.log(body);
        dispatch(fetchAllCell(body));
    }

    const onViewMulCell = (value) => {
        try {
            const selectedCellNames = kpiState.listKpiOss
                .filter((item) => item.selected)
                .map((item) => item.cellName);
            if (selectedCellNames.length) {
                navigation.navigate('KpiMimoScreen', { lstCellName: selectedCellNames, type: value })
            } else {
                Toast.show({
                    type: 'error',
                    text1: languageData.NOTIFICATION,
                    text2: languageData.REQ_SELECT_CELL,
                    autoHide: true,
                    visibilityTime: 2000
                });
            }

        }
        catch (e) {
            throw e;
        }
    }

    const onGetConfigCellPress = async () => {
        try {
            setSpin(true);
            const selectedCellNames = kpiState.listKpiOss
                .filter((item) => item.selected)
                .map((item) => item.cellName);
            if (selectedCellNames.length) {
                const rs = await getConfigCell({ lstCellName: selectedCellNames });
                if (rs.errorCode == 0) {
                    navigation.navigate('CellConfigInfoScreen', { lstConfigCell: rs.data })
                } else {
                    Toast.show({
                        type: 'error',
                        text1: languageData.NOTIFICATION,
                        text2: rs.description,
                        autoHide: true,
                        visibilityTime: 2000
                    });
                }
            } else {
                Toast.show({
                    type: 'error',
                    text1: languageData.NOTIFICATION,
                    text2: languageData.REQ_SELECT_CELL,
                    autoHide: true,
                    visibilityTime: 2000
                });
            }
            setSpin(false);
        }
        catch (e) {
            setSpin(false);
            Toast.show({
                type: 'error',
                text1: languageData.NOTIFICATION,
                text2: languageData.SYSTEM_ERROR,
                autoHide: true,
                visibilityTime: 2000
            });
            throw e;
        }
    }
    const selectAllPress = () => {
        try {
            if (!checkAll) {
                const lstSelectAll = kpiState.listKpiOss.map((item) => ({ ...item, selected: true }));
                dispatch({ type: TYPES.GET_ALL_CELL_KPI_SUCCESS, payload: lstSelectAll });
            } else {
                const lstSelectAll = kpiState.listKpiOss.map((item) => ({ ...item, selected: false }));
                dispatch({ type: TYPES.GET_ALL_CELL_KPI_SUCCESS, payload: lstSelectAll });
            }
            setCheckAll(!checkAll);
        }
        catch (e) {
            throw e;
        }
    }
    return (
        <Container style={{
            flex: 1,
            // backgroundColor: colors.white
        }}>
            <TopNavigation
                style={{ backgroundColor: '#f49e2b', paddingHorizontal: 5 }}
                title={languageData.CELL_PEAK_HOUR_KPI_MIMO}
                leftAction={(
                    <TouchableOpacity onPress={() => { navigation.goBack() }}>
                        <Icon name={"chevron-left"} size={30} color={colors.white} />
                    </TouchableOpacity>
                )}
            />
            <Divider />
            <View style={{ paddingTop: 5, display: showSearchTab ? "flex" : "none", backgroundColor: colors.white }}>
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
                    <View style={{ justifyContent: 'center' }}><Text>---</Text></View>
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
                {/* <View style={styles.row} >
                    <View style={styles.leftRow}>
                        <CText
                            type='bold'
                            size={15}
                            label={languageData.CELL_CODE + ":"}
                        />
                    </View>
                    <SelectDropdown
                        ref={dropdownRef}
                        data={cbxCellName}
                        // onFocus={() => { dispatch(fetchFilterCellName({})); }}
                        // defaultValueByIndex={1}
                        defaultValue={cellCode}
                        onSelect={(item, index) => {
                            setCellCode(item);
                        }}
                        defaultButtonText={cellCode ? cellCode : languageData.DEFAULT}
                        buttonTextAfterSelection={(selectedItem, index) => {
                            return selectedItem;
                        }}
                        rowTextForSelection={(item, index) => {
                            return item;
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
                            opacity: cellCode ? 1 : 0.4
                        }}
                        renderDropdownIcon={isOpened => {
                            return <TouchableOpacity onPress={() => {
                                dropdownRef.current.reset(), setCellCode()
                            }}>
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
                            return <TouchableOpacity onPress={() => { dispatch(fetchFilterCellName({ cellName: cellCode })) }}>
                                {kpiState.loadingCbx ? <LoadingIndicator size={20} color={colors.primary} /> : <Icon name={'search'} color={colors.green} size={18} />}
                            </TouchableOpacity>
                        }}
                        onChangeSearchInputText={(value) => {
                            onSearchCellName(value);
                        }}
                    />
                </View> */}

                <View style={{ flexDirection: 'row', paddingHorizontal: 8 }}>
                    <View style={{ flex: 1, marginRight: 5 }}>
                        <CText
                            type='bold'
                            size={15}
                            label={languageData.CELL_CODE + ":"}
                        />
                        <SelectDropdown
                            ref={dropdownRef}
                            data={cbxCellName}
                            // onFocus={() => { dispatch(fetchFilterCellName({})); }}
                            // defaultValueByIndex={1}
                            defaultValue={cellCode}
                            onSelect={(item, index) => {
                                setCellCode(item);
                            }}
                            defaultButtonText={cellCode ? cellCode : languageData.DEFAULT}
                            buttonTextAfterSelection={(selectedItem, index) => {
                                return selectedItem;
                            }}
                            rowTextForSelection={(item, index) => {
                                return item;
                            }}
                            buttonStyle={[{
                                backgroundColor: colors.lightGray,
                                borderRadius: 15,
                                alignItems: 'center',
                                width: '100%',
                                height: sizes.height / 17,
                            }]}
                            buttonTextStyle={{
                                fontFamily: 'HelveticaNeue',
                                color: colors.black,
                                fontSize: 14,
                                textAlign: 'left',
                                marginLeft: 3,
                                opacity: cellCode ? 1 : 0.4
                            }}
                            renderDropdownIcon={isOpened => {
                                return <TouchableOpacity onPress={() => {
                                    dropdownRef.current.reset(), setCellCode()
                                }}>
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
                                return <TouchableOpacity onPress={() => { dispatch(fetchFilterCellName({ cellName: cellCode })) }}>
                                    {kpiState.loadingCbx ? <LoadingIndicator size={20} color={colors.primary} /> : <Icon name={'search'} color={colors.green} size={18} />}
                                </TouchableOpacity>
                            }}
                            onChangeSearchInputText={(value) => {
                                onSearchCellName(value);
                            }}
                        />
                    </View>
                    <View style={{ flex: 1, marginLeft: 5 }}>
                        <CText
                            type='bold'
                            size={15}
                            label={"ECI:"}
                        />
                        <Input
                            style={{ flex: undefined, borderRadius: 15 }}
                            value={euTranCell}
                            onChangeText={setEuTranCell}
                            placeholder={"ECI"}
                            placeholderTextColor={colors.gray}
                            keyboardType="numeric"
                        />
                    </View>

                </View>
                <View style={{ flexDirection: 'row', paddingHorizontal: 8 }}>
                    <View style={{ flex: 1, marginRight: 5 }}>
                        <CText
                            type='bold'
                            size={15}
                            label={"eNodeB id :"}
                        />
                        <Input
                            style={{ flex: undefined, borderRadius: 15 }}
                            value={eNodeBid}
                            onChangeText={setENodeBid}
                            placeholder={"eNodeBid"}
                            placeholderTextColor={colors.gray}
                            keyboardType="numeric"
                        />
                    </View>
                    <View style={{ flex: 1, marginLeft: 5 }}>
                        <CText
                            type='bold'
                            size={15}
                            label={"Cell id:"}
                        />
                        <Input
                            style={{ flex: undefined, borderRadius: 15 }}
                            value={cellId}
                            onChangeText={setCellId}
                            placeholder={"cellId"}
                            placeholderTextColor={colors.gray}
                            keyboardType="numeric"
                        />
                    </View>
                </View>
                {/* <View style={styles.row} >
                    <View style={styles.leftRow}>
                        <CText
                            type='bold'
                            size={15}
                            label={"ECI:"}
                        />
                    </View>
                    <Input
                        style={styles.rightRow}
                        value={euTranCell}
                        onChangeText={setEuTranCell}
                        placeholder={"ECI"}
                        placeholderTextColor={colors.gray}
                        keyboardType="numeric"
                    />
                </View> */}
                {/* <View style={styles.row} >
                    <View style={styles.leftRow}>
                        <CText
                            type='bold'
                            size={15}
                            label={"eNodeB id :"}
                        />
                    </View>
                    <Input
                        style={styles.rightRow}
                        value={eNodeBid}
                        onChangeText={setENodeBid}
                        placeholder={"eNodeBid"}
                        placeholderTextColor={colors.gray}
                        keyboardType="numeric"
                    />
                </View>
                <View style={styles.row} >
                    <View style={styles.leftRow}>
                        <CText
                            type='bold'
                            size={15}
                            label={"Cell id:"}
                        />
                    </View>
                    <Input
                        style={styles.rightRow}
                        value={cellId}
                        onChangeText={setCellId}
                        placeholder={"cellId"}
                        placeholderTextColor={colors.gray}
                        keyboardType="numeric"
                    />
                </View> */}
                <View style={{ alignItems: 'center', marginVertical: 5, flexDirection: 'row', justifyContent: 'space-evenly' }}>
                    <Button
                        label={languageData.SEARCH}
                        style={{ width: '60%', height: sizes.height / 17 }}
                        onPress={() => {
                            setPageSize(prev => {
                                if (prev == PAGE_SIZE) {
                                    onSearchPress();
                                }
                                return PAGE_SIZE;
                            });
                        }}
                        loading={kpiState.loading}
                        sizeText={12}
                    />
                </View>
                <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
                    {/* <Button
                        label={"Trend KPI MIMO"}
                        style={{ width: sizes.width / 3.5, height: sizes.height / 18, marginHorizontal: 7 }}
                        onPress={() => { onViewMulCell(1) }}
                        // loading={kpiState.loading}
                        sizeText={10}
                    /> */}
                    <Button
                        label={"KPI Trend"}
                        color={colors.primary}
                        style={styles.button_sub}
                        onPress={() => { onViewMulCell(2) }}
                        // loading={kpiState.loading}
                        sizeText={10}
                    />
                    <Button
                        label={"Cell Configuration"}
                        color={colors.primary}
                        style={styles.button_sub}
                        onPress={() => { onGetConfigCellPress() }}
                        // loading={kpiState.loading}
                        sizeText={10}
                    />
                    <Button
                        label={checkAll ? languageData.UN_SELECT_ALL : languageData.SELECT_ALL}
                        color={colors.primary}
                        style={styles.button_sub}
                        onPress={() => { selectAllPress() }}
                        // loading={kpiState.loading}
                        sizeText={10}
                    />
                </View>
            </View>

            <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }} onPress={() => setShowSearchTab(!showSearchTab)}>
                <CText numberOfLines={4} size={10} type={'bold'} style={{ marginHorizontal: 20, flex: 1, textAlign: 'left' }}>{languageData.SEARCH_RESULT + " (" + kpiState.listKpiOss.length + ')'}</CText>
                {
                    showSearchTab
                        ? <Icon name={"chevron-down"} size={28} color={colors.black} />
                        : <Icon name={"chevron-up"} size={28} color={colors.black} />
                }
               <CText style={{ marginHorizontal: 20, flex: 1, textAlign: 'left' }} label={""}/>
                {/* <View style={{ marginHorizontal: 20, flex: 1, alignItems: 'flex-end' }}>
                    <TouchableOpacity onPress={() => { selectAllPress() }} disabled={kpiState.loading} style={{ backgroundColor: colors.primaryLight, padding: 10, borderRadius: 10 }}>
                        <CText label={checkAll ? languageData.UN_SELECT_ALL : languageData.SELECT_ALL} type={'bold'} />
                    </TouchableOpacity>
                </View> */}

            </TouchableOpacity>
            {/* <Divider /> */}
            <FlashList
                estimatedItemSize={100}
                data={kpiState.listKpiOss}
                renderItem={({ item, index }) => {
                    return (
                        <ItemKpiOss item={item} index={index} setLstCellName={setLstCellName} lstCellName={lstCellName} />
                    );
                }}
                keyExtractor={(item) => item.cellName}
                onEndReachedThreshold={0.6}
                onEndReached={() => {
                    if (kpiState.listKpiOss.length > 0 && kpiState.listKpiOss.length >= pageSize) {
                        setPageSize(prev => prev + PAGE_SIZE);
                    }
                }}
                ListEmptyComponent={
                    !kpiState.loading
                    && <Container center>
                        <SizedBox height={10} />
                        <CText size={17} >
                            {languageData.NO_RESULT}
                        </CText>
                    </Container>

                }
                showsVerticalScrollIndicator={false}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: sizes.height / 17 }}
                ListFooterComponent={
                    kpiState.loading && <LoadingIndicator />
                }
            />
            {/* <View style={styles.tabButtonKPI}>
                <View style={{ marginVertical: 5, flexDirection: 'row', backgroundColor: null }}>
                    <Button
                        label={"Trend KPI MIMO"}
                        style={{ width: sizes.width / 3.5, height: sizes.height / 18, marginHorizontal: 7 }}
                        onPress={() => { onViewMulCell(1) }}
                        sizeText={10}
                    />
                    <Button
                        label={"KPI Trend"}
                        style={{ width: sizes.width / 2.5, height: sizes.height / 18, marginHorizontal: 7 }}
                        onPress={() => { onViewMulCell(2) }}
                        sizeText={10}
                    />
                    <Button
                        label={"Cell Configuration"}
                        style={{ width: sizes.width / 2.555, height: sizes.height / 18, marginHorizontal: 7 }}
                        onPress={() => { onGetConfigCellPress() }}
                        sizeText={10}
                    />
                </View>
            </View> */}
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
            <View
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
                    display: spin ? 'flex' : 'none'
                }}>
                <ActivityIndicator size={sizes.width / 4} color={colors.red} style={{ opacity: 1 }} />
            </View>
        </Container>
    );
}

const styles = StyleSheet.create({
    layout: { flex: 1 },
    title: {
        ...fonts.body3,
        fontWeight: '500',
        marginTop: sizes.base * 2,
    },
    container: {
        flex: 1,
        flexDirection: 'column',
        paddingHorizontal: sizes.padding * 2,
        backgroundColor: colors.white,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 2,
        marginHorizontal: sizes.padding
    },
    leftRow: {
        flexDirection: 'row',
        flex: 1
    },
    rightRow: {
        flex: 2, borderRadius: 15
    },
    dropdown1RowTxtStyle: {
        fontFamily: 'HelveticaNeue-Medium',
        color: colors.black,
        fontSize: 13,
        textAlign: 'left'
    },
    tabButtonKPI: { position: 'absolute', bottom: 0, right: 0, left: 0, justifyContent: 'center', alignItems: 'center' },
    button_sub: { width: "30%", height: sizes.height / 17, marginHorizontal: 4, borderWidth: 2, borderColor: colors.primary, backgroundColor: colors.white }
});

export default KpiOssScreen;
