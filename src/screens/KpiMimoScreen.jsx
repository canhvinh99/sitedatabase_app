import React, { useState } from 'react';
import {
    View,
    StyleSheet,
    TouchableOpacity,
    Text, ScrollView
} from 'react-native';
import { colors, fonts, sizes } from '../constants/theme.js';
import CText from '../components/Text.jsx';
import Container from '../components/Container.jsx';
import TopNavigation from '../components/TopNavigation.jsx';
import TopNavigationIcon from '../components/TopNavigationIcon.jsx';
import Divider from '../components/Divider.jsx';
import { convert, convertYMDHMS } from '../utils/helper.js';
import { useSelector, useDispatch } from 'react-redux';
import Combobox from '../components/Combobox.jsx';
import Icon from 'react-native-vector-icons/Feather';
import IconIonicons from 'react-native-vector-icons/Ionicons';
import IconFontAwesome from 'react-native-vector-icons/FontAwesome';
import DatePicker from 'react-native-date-picker';
import { FlashList } from '@shopify/flash-list';
import SizedBox from '../components/SizedBox.jsx';
import { getAllCell } from '../services/kpi.service.js';
import { fetchAllCell, fetchCelLData } from '../store/actions/kpi.action.js';
import Button from '../components/Button.jsx';
import ItemKpiOss from '../components/ItemKpiOss.jsx';
import { useEffect } from 'react';
import { Dimensions } from 'react-native';
import KpiMimoChart from '../components/KpiMimoChart.jsx';

var isDay = new Date();
const PAGE_SIZE = 10;
function KpiMimoScreen({ navigation, route }) {
    const props = route.params;
    const dispatch = useDispatch();
    const { languageData, code, name, flag } = useSelector((state) => state.languageState);
    const kpiState = useSelector((state) => state.kpiState);
    const [cellCode, setCellCode] = useState();
    const [showSearchTab, setShowSearchTab] = useState(true);
    const [fromDate, setFromDate] = useState(new Date(isDay.getFullYear(), isDay.getMonth(), isDay.getDate()));
    const [toDate, setToDate] = useState(isDay);
    const [fromDateOpen, setFromDateOpen] = useState(false);
    const [toDateOpen, setToDateOpen] = useState(false);
    const [pageIndex, setPageIndex] = useState(1);

    const screenWidth = Dimensions.get('window').width;

    const data = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
            {
                data: [50, 45, (45 + 70) / 2, 70, 55, 80],
            },
            {
                data: [12, 34, 23, 12, 43, 2],
            },
        ],
    };

    const chartConfig = {
        backgroundGradientFrom: '#ffffff',
        backgroundGradientTo: '#ffffff',
        color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
        withVerticalLabels: true, // Hiển thị yAxisLabel bên phải
        horizontalLabelRotation: 90,
    };

    useEffect(() => {
        // setInterval(() => { console.log("hi"); onSearchPress() }
        // ,10000)
        const interval = setInterval(() => {
            onSearchPress();
            console.log("hi");
        }, 10000);

        // Chúng ta cần xóa interval này khi useEffect bị hủy
        return () => clearInterval(interval);
    }, []);

    const onSearchPress = () => {
        setPageIndex(1);
        var body = {
            fromDate: convertYMDHMS(fromDate),
            toDate: convertYMDHMS(toDate),
            cellName: props.cellName ? props.cellName : '',
        }
        dispatch(fetchCelLData(body));
    }
    return (
        <Container style={{
            flex: 1,
            backgroundColor: colors.white
        }}>
            <TopNavigation
                style={{ backgroundColor: '#f49e2b', paddingHorizontal: 5 }}
                title={'KPI MIMO'}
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
                {/* <View style={styles.row} >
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
                    // ref={inputRef}
                    />
                </View> */}
                <View style={{ alignItems: 'center', marginVertical: 5 }}>
                    <Button
                        label={languageData.SEARCH}
                        style={{ width: sizes.width / 2.5, height: sizes.height / 20 }}
                        onPress={() => { onSearchPress() }}
                        loading={kpiState.loading}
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
                <CText numberOfLines={4} size={10} type={'bold'} style={{ marginHorizontal: 20, flex: 1, textAlign: 'right' }}></CText>
            </TouchableOpacity>
            <Divider />
            <KpiMimoChart />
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
                }}
                onCancel={() => {
                    setToDateOpen(false)
                }}
                confirmText='Xác nhận'
                cancelText='Hủy'
                title='Đến ngày'
                theme='light'

            />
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
});

export default KpiMimoScreen;
