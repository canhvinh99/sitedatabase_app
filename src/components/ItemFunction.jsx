import {
    View,
    StyleSheet, TouchableOpacity, Pressable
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
        <Pressable style={{
            opacity: item.hide ? 0 : 1, margin: 15, height: sizes.width / 3, width: sizes.width / 3,
            borderColor: colors.white, borderWidth: 2, borderRadius: 20,
            justifyContent: 'center', alignItems: 'center', backgroundColor: '#ff8330',
            padding: 1
        }}
            disabled={item.hide}
            onPress={() => { navigation.navigate(item.screenName) }}
        >
            <View style={[style.toptext, { flex: 2, justifyContent: 'center', alignItems: 'center' }]}>
                <Icon name={item.iconName} color={colors.white} size={40} type={item.iconType} />
            </View>
            <View style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'center' }}>
                <CText type='bold' size={13} label={item.label} color={'white'} style={[style.bottomtext]} />
            </View>
        </Pressable>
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
    },
    bottomtext: {
        color: colors.white,
        fontWeight: "bold",
        justifyContent: "center",
        alignItems: "center",
        textAlign: 'center'
    },
});

export default ItemFunction;