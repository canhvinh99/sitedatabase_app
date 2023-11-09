import {
    View,
    StyleSheet, TouchableOpacity
} from 'react-native';
import { colors, sizes } from '../constants/theme.js';
import React from 'react';
import CText from '../components/Text.jsx';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import Icon from './Icon.jsx';

var isDay = new Date();
const ItemFunction = ({
    item,
    setBase64,
    setVisibleModalImage,
    setSpin,
    fromDate,
    toDate
}) => {
    const navigation = useNavigation();
    const dispatch = useDispatch();
    const { languageData, code, name, flag } = useSelector((state) => state.languageState);

    return (
        <TouchableOpacity style={{ height: sizes.width / 3, width: sizes.width / 3, borderColor: colors.white, borderWidth: 2, borderRadius: 20, justifyContent: 'center', alignItems: 'center', backgroundColor: '#ff8330' }}
            onPress={() => { navigation.navigate(item.screenName) }}
        >
            <View style={[style.toptext, { flex: 2, justifyContent: 'center', alignItems: 'center' }]}>
                <Icon name={item.iconName} color={colors.white} size={40} type={item.iconType}/>
            </View>
            <CText type='bold' size={13} label={item.label} color={'white'} style={[style.bottomtext, { flex: 1, justifyContent: 'center', alignItems: 'center' }]} />
        </TouchableOpacity>
    );
};
const style = StyleSheet.create({
    edit: {
        flexDirection: 'column',
        // justifyContent: 'center',
        // alignItems: 'center',
        borderColor: colors.green,
        borderWidth: 1,
        backgroundColor: "#FFFFCC",
        borderRadius: 10,
        margin: 2,
        padding: 10
    }
});

export default ItemFunction;