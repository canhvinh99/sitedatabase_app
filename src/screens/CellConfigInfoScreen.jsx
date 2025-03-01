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
import { convert, convertDMYHMS, convertYMDHMS, formatMiniTime } from '../utils/helper.js';
import { useSelector, useDispatch } from 'react-redux';
import Combobox from '../components/Combobox.jsx';
import Icon from 'react-native-vector-icons/Feather';
import IconIonicons from 'react-native-vector-icons/Ionicons';
import IconFontAwesome from 'react-native-vector-icons/FontAwesome';
import DatePicker from 'react-native-date-picker';
import { FlashList } from '@shopify/flash-list';
import SizedBox from '../components/SizedBox.jsx';
import { getAllCell } from '../services/kpi.service.js';
import { fetchAllCell, fetchCellData } from '../store/actions/kpi.action.js';
import Button from '../components/Button.jsx';
import ItemKpiOss from '../components/ItemKpiOss.jsx';
import { useEffect } from 'react';
import { Dimensions } from 'react-native';
import KpiMimoChart from '../components/KpiMimoChart.jsx';
import { useRef } from 'react';
import SelectDropdown from 'react-native-select-dropdown';
import { TYPES } from '../store/types.js';
import moment from 'moment';
import ItemCellConfigInfo from '../components/ItemCellConfigInfo.jsx';

var isDay = new Date();
const PAGE_SIZE = 10;
function CellConfigInfoScreen({ navigation, route }) {
    const props = route.params;
    const dispatch = useDispatch();
    const { languageData, code, name, flag } = useSelector((state) => state.languageState);
    const kpiState = useSelector((state) => state.kpiState);

    return (
        <Container style={{
            flex: 1,
            backgroundColor: colors.white
        }}>
            <TopNavigation
                style={{ backgroundColor: '#f49e2b', paddingHorizontal: 5 }}
                title={languageData.CONFIG_CELL}
                leftAction={(
                    <TouchableOpacity onPress={() => { navigation.goBack() }}>
                        <Icon name={"chevron-left"} size={30} color={colors.white} />
                    </TouchableOpacity>
                )}
            />
            <FlashList
                estimatedItemSize={100}
                data={props.lstConfigCell}
                renderItem={({ item, index }) => {
                    return (
                        <ItemCellConfigInfo item={item} index={index} />
                    );
                }}
                keyExtractor={(item) => item.cellName}
                ListEmptyComponent={
                    <Container center>
                        <SizedBox height={10} />
                        <CText size={17} >
                            {languageData.NO_RESULT}
                        </CText>
                    </Container>
                }
                showsVerticalScrollIndicator={false}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: sizes.height / 17 }}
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
    dropdown1RowTxtStyle: {
        fontFamily: 'HelveticaNeue-Medium',
        color: colors.black,
        fontSize: 13,
        textAlign: 'left'
    },
});

export default CellConfigInfoScreen;
