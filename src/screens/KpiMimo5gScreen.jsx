import moment from 'moment';
import React, { useEffect, useRef, useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import DatePicker from 'react-native-date-picker';
import SelectDropdown from 'react-native-select-dropdown';
import Icon from 'react-native-vector-icons/Feather';
import IconFontAwesome from 'react-native-vector-icons/FontAwesome';
import IconIonicons from 'react-native-vector-icons/Ionicons';
import { useDispatch, useSelector } from 'react-redux';
import Button from '../components/Button.jsx';
import Combobox from '../components/Combobox.jsx';
import Container from '../components/Container.jsx';
import Divider from '../components/Divider.jsx';
import KpiMimo5GChart from '../components/KpiMimo5GChart.jsx';
import CText from '../components/Text.jsx';
import TopNavigation from '../components/TopNavigation.jsx';
import { colors, fonts, sizes } from '../constants/theme.js';
import { convertDMYHMS, convertYMDHMS, isEmpty } from '../utils/helper.js';
import { fetchCellData5g } from '../store/actions/kpi.5g.action.js';
import { fetchTrendKPIConfig } from '../store/actions/kpi.action.js';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

var isDay = new Date();
const PAGE_SIZE = 10;
function KpiMimo5gScreen({ navigation, route }) {
    // console.log(moment().format('YYYY-MM-DDTHH:mm:ss'));
    const insets = useSafeAreaInsets();
    const props = route.params;
    const dispatch = useDispatch();
    const { languageData, code, name, flag } = useSelector((state) => state.languageState);
    const kpiState = useSelector((state) => state.kpiState);
    const [cellCode, setCellCode] = useState();
    const [showSearchTab, setShowSearchTab] = useState(true);
    const [fromDate, setFromDate] = useState(moment(isDay).subtract(4, 'hours').toDate());
    const [toDate, setToDate] = useState(new Date());
    const fromDateRef = useRef(fromDate);
    const toDateRef = useRef(toDate);
    const changedToDateRef = useRef(toDate);
    const [fromDateOpen, setFromDateOpen] = useState(false);
    const [toDateOpen, setToDateOpen] = useState(false);
    const [changedToDate, setChangedToDate] = useState(false);
    const dropdownRef = useRef({});
    const timeRef = useRef({});
    const kpiTypeRef = useRef({});
    const [filter, setFilter] = useState();
    const [loopTime, setLoopTime] = useState(10 * 1000);
    const [loopTimeLabel, setLoopTimeLabel] = useState();
    const intervalRef = useRef(null);
    const loopTimeRef = useRef(5);
    const initKpi = {
        id: 11,
        name: "MIMO DL Rank1",
        minValue: 0,
        maxValue: 100,
        target: 80.0,
        unit: "%",
        reportName: "KPI MIMO DL Rank1 (%)",
        typeStr: "5G"
    };
    const [trendKpiConfig, setTrendKpiConfig] = useState(kpiState.listTrendKpiConfig?.find(item => item?.name?.toLowerCase() == "MIMO DL Rank1".toLowerCase()));
    // console.log(kpiState.listTrendKpiConfig?.find(item => item?.name?.toLowerCase() == "MIMO DL Rank1".toLowerCase()));

    const listFilter = [
        {
            label: languageData.TO_DAY,
            fromDate: new Date(isDay.getFullYear(), isDay.getMonth(), isDay.getDate()),
            toDate: new Date()
        },
        {
            label: languageData.ONE_DAY_AGO,
            fromDate: new Date(isDay.getFullYear(), isDay.getMonth(), isDay.getDate() - 1),
            toDate: new Date()
        },
        {
            label: languageData.THREE_DAYS_AGO,
            fromDate: new Date(isDay.getFullYear(), isDay.getMonth(), isDay.getDate() - 3),
            toDate: new Date()
        },
        {
            label: languageData.SEVEN_DAYS_AGO,
            fromDate: new Date(isDay.getFullYear(), isDay.getMonth(), isDay.getDate() - 7),
            toDate: new Date()
        }
    ];

    const listTime = [
        {
            label: languageData.TEN_SECONDS,
            value: 10 * 1000
        },
        {
            label: languageData.THIRTY_SECONDS,
            value: 30 * 1000
        },
        {
            label: languageData.ONE_MIN,
            value: 60 * 1000
        },
        {
            label: languageData.FIVE_MINS,
            value: 5 * 60 * 1000
        },
        {
            label: languageData.TEN_MINS,
            value: 10 * 60 * 1000
        },
        {
            label: languageData.FIFTEEN_MINS,
            value: 15 * 60 * 1000
        }
    ]

    const [timeLeft, setTimeLeft] = useState(loopTime);
    useEffect(() => {
        setTimeLeft(loopTime);
        const interval = setInterval(() => {
            setTimeLeft((prevTime) => prevTime == 1000 ? loopTime : prevTime - 1000);
        }, 1000);
        const interval1 = setInterval(() => {
            onSearchPress(trendKpiConfig);
        }, loopTime);
        return () => {
            clearInterval(interval);
            clearInterval(interval1);
        };
    }, [loopTime, trendKpiConfig]);
    // trendKpiConfig?.value, fromDate, toDate
    useEffect(() => {
        fromDateRef.current = fromDate;
        toDateRef.current = toDate;
        changedToDateRef.current = changedToDate;
        loopTimeRef.current = loopTime;
    }, [fromDate, toDate, changedToDate, loopTime]);

    useEffect(() => {
        const intervalId = setInterval(() => {
            !changedToDateRef.current && setToDate(new Date());
        }, 1000);
        return () => {
            clearInterval(intervalId);
        };
    }, []);

    useEffect(() => {
        onSearchPress(trendKpiConfig);
    }, [cellCode, trendKpiConfig]);
    // trendKpiConfig?.value, fromDate, toDate
    const onSearchPress = (trendKpiConfig) => {
        var body = {
            fromDate: convertYMDHMS(fromDateRef.current),
            toDate: convertYMDHMS(toDateRef.current),
            // cellName: props.cellName ? props.cellName : '',
            lstCellName: props.lstCellName
        }
        dispatch(fetchCellData5g(body, trendKpiConfig));
        dispatch(fetchTrendKPIConfig({ type: 2 })); //type =2 : 5g
    }
    
    return (
        <Container style={{
            flex: 1,
            backgroundColor: colors.white,
            paddingBottom: insets.bottom
        }}>
            <ScrollView>
                <TopNavigation
                    style={{ backgroundColor: '#f49e2b', paddingHorizontal: 5 }}
                    title={'KPI 5G Realtime'}
                    leftAction={(
                        <TouchableOpacity onPress={() => { navigation.goBack() }}>
                            <Icon name={"chevron-left"} size={30} color={colors.white} />
                        </TouchableOpacity>
                    )}
                />
                <Divider />
                <View style={{ paddingTop: 5, display: showSearchTab ? "flex" : "none" }}>
                    <View style={styles.row}>
                        <Combobox
                            style={styles.rightRow}
                            value={convertDMYHMS(fromDate)}
                            onPress={() => { setFromDateOpen(true) }}
                            editable={false}
                            rightAction={
                                <IconFontAwesome name='calendar' size={15} style={{ marginRight: 5 }} color={'green'} />
                            }
                        />
                        <View style={{ justifyContent: 'center' }}><Text> --- </Text></View>
                        <Combobox
                            style={styles.rightRow}
                            value={convertDMYHMS(toDate)}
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
                                label={languageData.KPI_TYPE + ":"}
                            />
                        </View>
                        <SelectDropdown
                            ref={kpiTypeRef}
                            data={kpiState.listTrendKpiConfig}
                            onFocus={() => { }}
                            defaultValue={trendKpiConfig?.name}
                            onSelect={(item, index) => {
                                setTrendKpiConfig({ ...item });
                            }}
                            defaultButtonText={!isEmpty(trendKpiConfig) ? trendKpiConfig?.name : languageData.KPI_TYPE}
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
                                opacity: isEmpty(trendKpiConfig) ? 0.4 : 1
                            }}
                            renderDropdownIcon={isOpened => {
                                return <TouchableOpacity onPress={() => {
                                    kpiTypeRef.current.reset(), setTrendKpiConfig(kpiState.listTrendKpiConfig?.find(item => item?.name?.toLowerCase() == "mimo dl rank1") || {})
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
                            searchPlaceHolder={languageData.KPI_TYPE}
                            searchPlaceHolderColor={'darkgrey'}
                        />
                    </View>
                    <View style={styles.row} >
                        <View style={styles.leftRow}>
                            <CText
                                type='bold'
                                size={15}
                                label={languageData.SEARCH_OPTION + ":"}
                            />
                        </View>
                        <SelectDropdown
                            ref={dropdownRef}
                            data={listFilter}
                            onFocus={() => { }}
                            // defaultValueByIndex={1}
                            defaultValue={filter}
                            onSelect={(item, index) => {
                                setFilter(item.label);
                                setFromDate(item.fromDate);
                                setToDate(item.toDate);
                            }}
                            defaultButtonText={filter ? filter : languageData.DEFAULT}
                            buttonTextAfterSelection={(selectedItem, index) => {
                                return selectedItem.label;
                            }}
                            rowTextForSelection={(item, index) => {
                                return item.label;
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
                                opacity: filter ? 1 : 0.4
                            }}
                            renderDropdownIcon={isOpened => {
                                return <TouchableOpacity onPress={() => {
                                    dropdownRef.current.reset(), setFilter(), setChangedToDate(false),
                                        setFromDate(new Date(isDay.getFullYear(), isDay.getMonth(), isDay.getDate()));
                                    setToDate(new Date());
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
                        />
                    </View>
                    <View style={styles.row} >
                        <View style={styles.leftRow}>
                            <CText
                                type='bold'
                                size={15}
                                label={languageData.REFRESH_TIME + ":"}
                            />
                        </View>
                        <SelectDropdown
                            ref={timeRef}
                            data={listTime}
                            onFocus={() => { }}
                            // defaultValueByIndex={1}
                            defaultValue={filter}
                            onSelect={(item, index) => {
                                setLoopTime(item.value);
                                setLoopTimeLabel(item.label);
                            }}
                            defaultButtonText={loopTimeLabel ? loopTimeLabel : languageData.TEN_SECONDS}
                            buttonTextAfterSelection={(selectedItem, index) => {
                                return selectedItem.label;
                            }}
                            rowTextForSelection={(item, index) => {
                                return item.label;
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
                                opacity: loopTimeLabel ? 1 : 1
                            }}
                            renderDropdownIcon={isOpened => {
                                return <TouchableOpacity onPress={() => {
                                    timeRef.current.reset(), setLoopTime(10 * 1000), setLoopTimeLabel()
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
                        />
                    </View>

                    <View style={{ justifyContent: 'space-between', alignItems: 'center', marginVertical: 5, flexDirection: 'row' }}>
                        <CText label={''} style={{ marginHorizontal: 20, flex: 1, textAlign: 'left' }} />
                        <Button
                            label={languageData.SEARCH}
                            style={{ width: sizes.width / 2.5, height: sizes.height / 20 }}
                            onPress={() => { onSearchPress(trendKpiConfig) }}
                            loading={kpiState.loading}
                        />
                        <CText label={""} style={{ marginHorizontal: 20, flex: 1, textAlign: 'right' }} />
                    </View>
                </View>
                <Divider />
                <KpiMimo5GChart
                    // limitLine={props.type == 1 ? true : false}
                    target={trendKpiConfig?.target || null}
                    trendKpiConfig={trendKpiConfig || {}}
                />
                <DatePicker
                    maximumDate={toDate}
                    modal
                    open={fromDateOpen}
                    date={fromDate}
                    mode='datetime'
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
                    mode='datetime'
                    onConfirm={(date) => {
                        setToDateOpen(false)
                        setToDate(date)
                        setChangedToDate(true)
                    }}
                    onCancel={() => {
                        setToDateOpen(false)
                    }}
                    confirmText='Xác nhận'
                    cancelText='Hủy'
                    title='Đến ngày'
                    theme='light'
                />
            </ScrollView>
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
        flex: 2
    },
    dropdown1RowTxtStyle: {
        fontFamily: 'HelveticaNeue-Medium',
        color: colors.black,
        fontSize: 13,
        textAlign: 'left'
    },
});

export default KpiMimo5gScreen;
