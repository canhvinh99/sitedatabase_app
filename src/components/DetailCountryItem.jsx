import React from 'react';
import { colors, fonts, sizes } from '../constants/theme.js';
import { Text, TouchableOpacity, View, StyleSheet, Image } from 'react-native';
import Icon from 'react-native-vector-icons/Feather.js';
import IconAntDesign from 'react-native-vector-icons/AntDesign.js';
import { useDispatch, useSelector } from 'react-redux';
import icons from '../constants/icons.js';

import CText from '../components/Text.jsx';
function DetailCountryItem({ item }) {
    const { languageData, code, name, flag } = useSelector((state) => state.languageState);
    const { reportCountry } = useSelector((state) => state.reportState);

    return (
        <View style={{ flex: 0.3, borderWidth: 0.5, borderRadius: 10, flexDirection: 'row', padding: 5 }}>
            <View style={{ flex: 3.5 }}>
                {/* //start */}
                <View style={{ flex: 1, borderBottomWidth: 0.5 }}>
                    <View style={{ flex: 1.5 }}>
                        <CText size={20} type={'bold'} color={'#000000'}>{languageData.STL}</CText>
                    </View>
                    <View style={{ flex: 3, flexDirection: 'row' }}>
                        <View style={{ flex: 1, marginHorizontal: 1 }}>
                            <View style={{ height: sizes.height / 30, justifyContent: 'flex-start' }}>
                                <CText size={10} >{languageData.PDC_QUANTITY}</CText>
                            </View>
                            {reportCountry.stlTotalCommune.length < 3
                            ?<CText size={18} type={'bold'} color={'#205AA7'} style={{ flex: 2 }}>{reportCountry.stlTotalProvince + '/' + reportCountry.stlTotalDistrict + '/' + reportCountry.stlTotalCommune}</CText>
                            :<CText size={18} type={'bold'} color={'#205AA7'} style={{ flex: 2 }}>{reportCountry.stlTotalProvince + '/' + reportCountry.stlTotalDistrict + '\n'+'/' + reportCountry.stlTotalCommune}</CText>
                            }
                        </View>
                        <View style={{ flex: 1, marginHorizontal: 1 }}>
                            <View style={{ height: sizes.height / 30, justifyContent: 'flex-start' }}>
                                <CText size={10} >{languageData.VALUE_REACHED}</CText>
                            </View>
                            <CText size={18} type={'bold'} color={'#205AA7'} style={{ flex: 2, alignItems: 'flex-end' }}>{parseFloat(reportCountry.stlQualified).toFixed(2) + '%'}</CText>
                        </View>
                        <View style={{ flex: 1, marginHorizontal: 1 }}>
                            <View style={{ height: sizes.height / 30, justifyContent: 'flex-start' }}>
                                <CText size={10} >{languageData.AVERAGE_DOWNLOAD + ' (Mbps)'}</CText>
                            </View>
                            <CText size={18} type={'bold'} color={'#205AA7'} style={{ flex: 2 }}>{parseFloat(reportCountry.stlAvgDownload).toFixed(2)}</CText>
                        </View>
                        <View style={{ flex: 1, marginHorizontal: 1 }}>
                            <View style={{ height: sizes.height / 30, justifyContent: 'flex-start' }}>
                                <CText size={10} >{languageData.AVERAGE_UPLOAD + ' (Mbps)'}</CText>
                            </View>
                            <CText size={18} type={'bold'} color={'#205AA7'} style={{ flex: 2 }}>{parseFloat(reportCountry.stlAvgUpload).toFixed(2)}</CText>
                        </View>
                    </View>
                </View>
                <View style={{ flex: 1, borderBottomWidth: 0.5 }}>
                    <View style={{ flex: 1.5 }}>
                        <CText size={20} type={'bold'} color={'#000000'}>{languageData.LTC}</CText>
                    </View>
                    <View style={{ flex: 3, flexDirection: 'row' }}>
                        <View style={{ flex: 1, marginHorizontal: 1 }}>
                            <View style={{ height: sizes.height / 30, justifyContent: 'flex-start' }}>  
                                <CText size={10} >{languageData.PDC_QUANTITY}</CText>
                            </View>
                            {reportCountry.ltcTotalCommune.length < 3
                                ? <CText size={18} type={'bold'} color={'#00B2BF'} style={{ flex: 2 }}>{reportCountry.ltcTotalProvince + '/' + reportCountry.ltcTotalDistrict + '/' + reportCountry.ltcTotalCommune}</CText>
                                : <CText size={18} type={'bold'} color={'#00B2BF'} style={{ flex: 2 }}>{reportCountry.ltcTotalProvince + '/' + reportCountry.ltcTotalDistrict + '\n'+'/' + reportCountry.ltcTotalCommune}</CText>
                            }
                        </View>
                        <View style={{ flex: 1, marginHorizontal: 1 }}>
                            <View style={{ height: sizes.height / 30, justifyContent: 'flex-start' }}>
                                <CText size={10} >{languageData.VALUE_REACHED}</CText>
                            </View>
                            <CText size={18} type={'bold'} color={'#00B2BF'} style={{ flex: 2 }}>{parseFloat(reportCountry.ltcQualified).toFixed(2) + '%'}</CText>
                        </View>
                        <View style={{ flex: 1, marginHorizontal: 1 }}>
                            <View style={{ height: sizes.height / 30, justifyContent: 'flex-start' }}>
                                <CText size={10} >{languageData.AVERAGE_DOWNLOAD + ' (Mbps)'}</CText>
                            </View>
                            <CText size={18} type={'bold'} color={'#00B2BF'} style={{ flex: 2 }}>{parseFloat(reportCountry.ltcAvgDownload).toFixed(2)}</CText>
                        </View>
                        <View style={{ flex: 1, marginHorizontal: 1 }}>
                            <View style={{ height: sizes.height / 30, justifyContent: 'flex-start' }}>
                                <CText size={10} >{languageData.AVERAGE_UPLOAD + ' (Mbps)'}</CText>
                            </View>
                            <CText size={18} type={'bold'} color={'#00B2BF'} style={{ flex: 2 }}>{parseFloat(reportCountry.ltcAvgUpload).toFixed(2)}</CText>
                        </View>
                    </View>
                </View>
                <View style={{ flex: 1, padding: 1 }}>
                    <View style={{ flex: 1.5 }}>
                        <CText size={20} type={'bold'} color={'#000000'}>{languageData.COMPARE}</CText>
                    </View>
                    <View style={{ flex: 1, padding: 1, flexDirection: 'row' }} >
                        <View style={{ flex: 1, paddingHorizontal: 1 }}>
                            <View style={{ flex: 1 }}>
                                <View style={{ flex: 1 }}>
                                    <CText size={10} style={{}}>{languageData.AREA_4G}</CText>
                                </View>
                                <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
                                    {/* {reportCountry.fiddPercent4G < 0 ? <Icon name='arrow-down-right' color={'red'} size={20} /> : <Icon name='arrow-up-right' color={'green'} size={20} />} */}
                                    <CText style={{ flex: 1 }} size={15} type={'bold'} color={reportCountry.fiddPercent4G < 0 ? 'green' : 'red'} >{parseFloat(reportCountry.fiddPercent4G).toFixed(2) + '%'}</CText>
                                </View>
                            </View>
                            <View style={{ flex: 1 }}>
                                <View style={{ flex: 1 }}>
                                    <CText size={10}>{languageData.RANK_STL}</CText>
                                </View>
                                <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}>
                                    {/* <IconAntDesign name='star' color={'#FCF54C'} size={20}></IconAntDesign>
                            <CText size={15} type={'bold'} color={'#00A06B'}>{item.compare.ratings}</CText> */}
                                    {reportCountry.ranking4G == 1 ? <Image
                                        source={icons.medal1}
                                        style={{ height: 25, width: 25, justifyContent: 'center', alignItems: 'center' }}
                                    /> : <Image
                                        source={icons.medal2}
                                        style={{ height: 25, width: 25, justifyContent: 'center', alignItems: 'center' }}
                                    />
                                    }

                                </View>

                            </View>
                        </View>
                        <View style={{ flex: 1, paddingHorizontal: 1 }}>
                            <View style={{ flex: 1 }}>
                                <View style={{ flex: 1 }}>
                                    <CText size={10} style={{}}>{languageData.AVERAGE_DOWNLOAD}</CText>
                                </View>
                                <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
                                    {/* {reportCountry.fiddPercentDownload < 0 ? <Icon name='arrow-down-right' color={'red'} size={20} /> : <Icon name='arrow-up-right' color={'green'} size={20} />} */}
                                    <CText style={{ flex: 1 }} size={15} type={'bold'} color={reportCountry.fiddPercentDownload < 0 ? 'green' : 'red'} >{parseFloat(reportCountry.fiddPercentDownload).toFixed(2) + '%'}</CText>
                                </View>
                            </View>
                            <View style={{ flex: 1 }}>
                                <View style={{ flex: 1 }}>
                                    <CText size={10}>{languageData.RANK_STL}</CText>
                                </View>
                                <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}>
                                    {/* <IconAntDesign name='star' color={'#FCF54C'} size={20}></IconAntDesign>
                            <CText size={15} type={'bold'} color={'#00A06B'}>{item.compare.ratings}</CText> */}
                                    {reportCountry.rankingDownload == 1 ? <Image
                                        source={icons.medal1}
                                        style={{ height: 25, width: 25, justifyContent: 'center', alignItems: 'center' }}
                                    /> : <Image
                                        source={icons.medal2}
                                        style={{ height: 25, width: 25, justifyContent: 'center', alignItems: 'center' }}
                                    />
                                    }

                                </View>

                            </View>
                        </View>
                        <View style={{ flex: 1, paddingHorizontal: 1 }}>
                            <View style={{ flex: 1 }}>
                                <View style={{ flex: 1 }}>
                                    <CText size={10} style={{}}>{languageData.AVERAGE_UPLOAD}</CText>
                                </View>
                                <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
                                    {/* {reportCountry.fiddPercentUpload < 0 ? <Icon name='arrow-down-right' color={'red'} size={20} /> : <Icon name='arrow-up-right' color={'green'} size={20} />} */}
                                    <CText style={{ flex: 1 }} size={15} type={'bold'} color={reportCountry.fiddPercentUpload < 0 ? 'green' : 'red'} >{parseFloat(reportCountry.fiddPercentUpload).toFixed(2) + '%'}</CText>
                                </View>
                            </View>
                            <View style={{ flex: 1 }}>
                                <View style={{ flex: 1 }}>
                                    <CText size={10}>{languageData.RANK_STL}</CText>
                                </View>
                                <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}>
                                    {/* <IconAntDesign name='star' color={'#FCF54C'} size={20}></IconAntDesign>
                                    <CText size={15} type={'bold'} color={'#00A06B'}>{item.compare.ratings}</CText> */}
                                    {reportCountry.rankingUpload == 1 ? <Image
                                        source={icons.medal1}
                                        style={{ height: 25, width: 25, justifyContent: 'center', alignItems: 'center' }}
                                    /> : <Image
                                        source={icons.medal2}
                                        style={{ height: 25, width: 25, justifyContent: 'center', alignItems: 'center' }}
                                    />
                                    }

                                </View>

                            </View>
                        </View>
                    </View>
                </View>
            </View>

        </View>
    );
}

const style = StyleSheet.create({
    container: {
        paddingVertical: sizes.padding,
        borderBottomWidth: 1,
        borderBottomColor: colors.lightGray,
        alignItems: 'center',
        justifyContent: 'space-between',
        flexDirection: 'row',
    },
    leftContainer: { flexDirection: 'row', alignItems: 'center' },
    leftIcon: {
        borderRadius: 20,
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.lightGray,
    },
    text: {
        ...fonts.h4,
        fontWeight: '500',
        color: colors.black,
        marginLeft: sizes.padding,
    },
});

export default DetailCountryItem;
