import React, { useEffect, useRef, useState } from 'react';
import { Keyboard, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import SelectDropdown from 'react-native-select-dropdown';
import { colors, fonts, sizes } from '../../constants/theme.js';
import Icon, { Icons } from '../Icon.jsx';
import CText from '../Text.jsx';
import { useSelector } from 'react-redux';

function SelectedProblemGroup({ item, index, cbxGroupProblem, setCbxGroupProblem }) {
    const { languageData, code, name, flag } = useSelector((state) => state.languageState);

    const [listProblem, setListProblem] = useState(['vd1', 'vd2']);
    const [showList, setShowList] = useState(false);
    const [showDrop, setShowDrop] = useState(false);
    const cusRef = useRef({});

    useEffect(() => {
        if (showDrop) {
            cusRef.current.reset(), cusRef.current.openDropdown()
        }
    }, [showDrop]);
    return (
        <View style={{ flex: 1, borderRadius: 5, paddingVertical: 2, marginHorizontal: 10 }}>
            <TouchableOpacity style={{ flex: 1, flexDirection: 'row', alignItems: 'center', padding: 10, borderRadius: 5, backgroundColor: '#ffe0e0' }}
                onPress={() => {
                    setShowList(!showList)
                }}
            >
                <Icon name={'warning'} size={20} type={Icons.Ionicons} color={'orange'} />
                <View style={{ flex: 1, paddingHorizontal: 5 }}>
                    <CText label={item.valueVn} size={15} type={'bold'} />
                </View>
                <TouchableOpacity onPress={() => { setShowDrop(true); }} style={{ paddingRight: 10 }}>
                    <Icon name={'plus-circle'} size={20} type={Icons.FontAwesome} color={'green'} />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => {
                    var list = cbxGroupProblem;
                    list.splice(index, 1);
                    setCbxGroupProblem([...list]);
                }} style={{ paddingLeft: 10 }}>
                    <Icon name={'minus-circle'} size={20} type={Icons.FontAwesome} color={'red'} />
                </TouchableOpacity>
            </TouchableOpacity>
            <View style={{ flex: 1, backgroundColor: 'red', alignItems: 'flex-end', display: showDrop ? 'flex' : 'none' }}>
                <SelectDropdown
                    ref={cusRef}
                    data={item.lstProblem}
                    onFocus={() => { setShowDrop(true); Keyboard.dismiss(); }}
                    // defaultValueByIndex={1}
                    onBlur={() => {
                        setShowDrop(false)
                    }}
                    defaultValue={'hi'}
                    onSelect={(item, index) => {

                    }}
                    defaultButtonText={languageData.PROBLEM}
                    buttonTextAfterSelection={(selectedItem, index) => {
                        return "hkoko";
                    }}
                    rowTextForSelection={(item, index) => {
                        return item.problem;
                    }}
                    buttonStyle={[styles.rightRow, {
                        backgroundColor: colors.lightGray,
                        borderRadius: 10,
                        alignItems: 'center',
                        height: 40, width: 'auto'
                    }]}
                    buttonTextStyle={{
                        fontFamily: 'HelveticaNeue',
                        color: colors.black,
                        fontSize: 12,
                        textAlign: 'left',
                        marginLeft: 3,
                        opacity: 0.6
                    }}
                    // renderDropdownIcon={isOpened => {
                    //     return (cbxState.loadingProblem ? <LoadingIndicator size={20} color={colors.primary} /> : <Icon name={isOpened ? 'chevron-up' : 'chevron-down'} color={'#444'} size={18} />);
                    // }}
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

            <View style={{ display: showList ? 'flex' : 'none' }}>
                {
                    listProblem.map((item, index) => {
                        return (
                            <View style={{ flex: 1, backgroundColor: 'red', padding: 5, marginLeft: 5 }} key={index}>
                                <CText label={item} size={15} type={'bold'} />
                            </View>

                        )
                    })
                }
            </View>

        </View>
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
        marginRight: 5
    },
    rightRow: {
        flex: 1,
        paddingLeft: 10
    },
    dropdown1RowTxtStyle: {
        fontFamily: 'HelveticaNeue-Medium',
        color: colors.black,
        fontSize: 13,
        textAlign: 'left'
    },
    imgBox: { flexDirection: 'row', alignItems: 'center', marginVertical: 2, marginHorizontal: sizes.padding * 2 },

});
export default SelectedProblemGroup;