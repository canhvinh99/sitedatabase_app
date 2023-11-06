import React from 'react';
import { colors, fonts, sizes } from '../constants/theme.js';
import { Text, TouchableOpacity, View, StyleSheet, Image } from 'react-native';
import Icon from 'react-native-vector-icons/Feather.js';
import IconAntDesign from 'react-native-vector-icons/AntDesign.js';
import { useDispatch, useSelector } from 'react-redux';
import icons from '../constants/icons.js';

import CText from '../components/Text.jsx';
function DetailProvinceItem({ item }) {
    const { languageData, code, name, flag } = useSelector((state) => state.languageState);
    const { reportProvince } = useSelector((state) => state.reportState);
    return (
        <View style={{ flex: 0.3, borderWidth: 0.5, borderRadius: 10, flexDirection: 'row', padding: 5 }}>
            <View style={{ flex: 3.5 }}>
                {/* //start */}
                <View style={{ flex: 1, borderBottomWidth: 0.5 }}>
                    <View style={{ flex: 1.5 }}>
                        <CText size={20} type={'bold'} color={'#000000'}>{languageData.STL}</CText>
                    </View>
                    <View style={{ flex: 3, flexDirection: 'row' }}>
                        <View style={{ flex: 1, marginHorizontal:1 }}>
                            <View style={{ height:sizes.height/30, justifyContent: 'flex-start' }}>
                                <CText size={10} >{languageData.DC_QUANTITY}</CText>
                            </View>
                            <CText size={18} type={'bold'} color={'#205AA7'} style={{ flex: 2 }}>{reportProvince.stlTotalDistrict + '/' + reportProvince.stlTotalCommune}</CText>
                        </View>
                        <View style={{ flex: 1, marginHorizontal:1 }}>
                            <View style={{ height:sizes.height/30, justifyContent: 'flex-start' }}>
                                <CText size={10} >{languageData.VALUE_REACHED}</CText>
                            </View>
                            <CText size={18} type={'bold'} color={'#205AA7'} style={{ flex: 2,alignItems:'flex-end'}}>{parseFloat(reportProvince.stlQualified).toFixed(2) + '%'}</CText>
                        </View>
                        <View style={{ flex: 1, marginHorizontal:1 }}>
                            <View style={{ height:sizes.height/30, justifyContent: 'flex-start' }}>
                                <CText size={10} >{languageData.AVERAGE_DOWNLOAD + ' (Mbps)'}</CText>
                            </View>
                            <CText size={18} type={'bold'} color={'#205AA7'} style={{ flex: 2 }}>{parseFloat(reportProvince.stlAvgDownload).toFixed(2)}</CText>
                        </View>
                        <View style={{ flex: 1, marginHorizontal:1 }}>
                            <View style={{ height:sizes.height/30, justifyContent: 'flex-start' }}>
                                <CText size={10} >{languageData.AVERAGE_UPLOAD + ' (Mbps)'}</CText>
                            </View>
                            <CText size={18} type={'bold'} color={'#205AA7'} style={{ flex: 2 }}>{parseFloat(reportProvince.stlAvgUpload).toFixed(2)}</CText>
                        </View>
                    </View>
                </View>
                <View style={{ flex: 1, borderBottomWidth: 0.5 }}>
                    <View style={{ flex: 1.5 }}>
                        <CText size={20} type={'bold'} color={'#000000'}>{languageData.LTC}</CText>
                    </View>
                    <View style={{ flex: 3, flexDirection: 'row' }}>
                        <View style={{ flex: 1, marginHorizontal:1 }}>
                            <View style={{  height:sizes.height/30, justifyContent: 'flex-start' }}>
                                <CText size={10} >{languageData.DC_QUANTITY}</CText>
                            </View>
                            <CText size={18} type={'bold'} color={'#00B2BF'} style={{ flex: 2 }}>{reportProvince.ltcTotalDistrict + '/' + reportProvince.ltcTotalCommune}</CText>
                        </View>
                        <View style={{ flex: 1, marginHorizontal:1 }}>
                            <View style={{  height:sizes.height/30, justifyContent: 'flex-start' }}>
                                <CText size={10} >{languageData.VALUE_REACHED}</CText>
                            </View>
                            <CText size={18} type={'bold'} color={'#00B2BF'} style={{ flex: 2 }}>{parseFloat(reportProvince.ltcQualified).toFixed(2)+ '%'}</CText>
                        </View>
                        <View style={{ flex: 1, marginHorizontal:1 }}>
                            <View style={{  height:sizes.height/30, justifyContent: 'flex-start' }}>
                                <CText size={10} >{languageData.AVERAGE_DOWNLOAD+' (Mbps)'}</CText>
                            </View>
                            <CText size={18} type={'bold'} color={'#00B2BF'} style={{ flex: 2 }}>{parseFloat(reportProvince.ltcAvgDownload).toFixed(2)}</CText>
                        </View>
                        <View style={{ flex: 1, marginHorizontal:1 }}>
                            <View style={{  height:sizes.height/30, justifyContent: 'flex-start' }}>
                                <CText size={10} >{languageData.AVERAGE_UPLOAD+' (Mbps)'}</CText>
                            </View>
                            <CText size={18} type={'bold'} color={'#00B2BF'} style={{ flex: 2 }}>{parseFloat(reportProvince.ltcAvgUpload).toFixed(2)}</CText>
                        </View>
                    </View>
                </View>
                <View style={{ flex: 1, padding: 1 }}>
                    <View style={{ flex: 1.5 }}>
                        <CText size={20} type={'bold'} color={'#000000'}>{languageData.COMPARE}</CText>
                    </View>
                    <View style={{ flex: 1, padding: 1, flexDirection: 'row' }} >
                        <View style={{ flex: 1,paddingHorizontal:1 }}>
                            <View style={{ flex: 1 }}>
                                <View style={{ flex: 1 }}>
                                    <CText size={10} style={{}}>{languageData.AREA_4G}</CText>
                                </View>
                                <View style={{ flex:1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
                                    {/* {reportProvince.fiddPercent4G < 0 ? <Icon name='arrow-down-right' color={'red'} size={20} /> : <Icon name='arrow-up-right' color={'green'} size={20} />} */}
                                    <CText style={{ flex: 1 }} size={15} type={'bold'} color={reportProvince.fiddPercent4G < 0 ? 'green' : 'red'} >{parseFloat(reportProvince.fiddPercent4G).toFixed(2) + '%'}</CText>
                                </View>
                            </View>
                            <View style={{ flex: 1 }}>
                                <View style={{flex: 1}}>
                                    <CText size={10}>{languageData.RANK_STL}</CText>
                                </View>
                                <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}>
                                    {/* <IconAntDesign name='star' color={'#FCF54C'} size={20}></IconAntDesign>
                            <CText size={15} type={'bold'} color={'#00A06B'}>{item.compare.ratings}</CText> */}
                                    {reportProvince.ranking4G == 1 ? <Image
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
                        <View style={{ flex: 1,paddingHorizontal:1 }}>
                            <View style={{ flex: 1 }}>
                                <View style={{ flex: 1 }}>
                                    <CText size={10} style={{}}>{languageData.AVERAGE_DOWNLOAD}</CText>
                                </View>
                                <View style={{ flex:1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
                                    {/* {reportProvince.fiddPercentDownload < 0 ? <Icon name='arrow-down-right' color={'red'} size={20} /> : <Icon name='arrow-up-right' color={'green'} size={20} />} */}
                                    <CText style={{ flex: 1 }} size={15} type={'bold'} color={reportProvince.fiddPercentDownload < 0 ? 'green' : 'red'} >{parseFloat(reportProvince.fiddPercentDownload).toFixed(2) + '%'}</CText>
                                </View>
                            </View>
                            <View style={{ flex: 1}}>
                                <View style={{flex: 1}}>
                                    <CText size={10}>{languageData.RANK_STL}</CText>
                                </View>
                                <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}>
                                    {/* <IconAntDesign name='star' color={'#FCF54C'} size={20}></IconAntDesign>
                            <CText size={15} type={'bold'} color={'#00A06B'}>{item.compare.ratings}</CText> */}
                                    {reportProvince.rankingDownload == 1 ? <Image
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
                        <View style={{ flex: 1,paddingHorizontal:1 }}>
                            <View style={{ flex: 1 }}>
                                <View style={{ flex: 1 }}>
                                    <CText size={10} style={{}}>{languageData.AVERAGE_UPLOAD}</CText>
                                </View>
                                <View style={{ flex:1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
                                    {/* {reportProvince.fiddPercentUpload < 0 ? <Icon name='arrow-down-right' color={'red'} size={20} /> : <Icon name='arrow-up-right' color={'green'} size={20} />} */}
                                    <CText style={{ flex: 1 }} size={15} type={'bold'} color={reportProvince.fiddPercentUpload < 0 ? 'green' : 'red'} >{parseFloat(reportProvince.fiddPercentUpload).toFixed(2) + '%'}</CText>
                                </View>
                            </View>
                            <View style={{ flex: 1 }}>
                                <View style={{flex: 1}}>
                                    <CText size={10}>{languageData.RANK_STL}</CText>
                                </View>
                                <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}>
                                    {/* <IconAntDesign name='star' color={'#FCF54C'} size={20}></IconAntDesign>
                                    <CText size={15} type={'bold'} color={'#00A06B'}>{item.compare.ratings}</CText> */}
                                    {reportProvince.rankingUpload == 1 ? <Image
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

export default DetailProvinceItem;
