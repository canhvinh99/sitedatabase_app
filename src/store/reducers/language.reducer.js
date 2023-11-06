import { TYPES } from '../types.js';
import { VI } from '../vi.js';
import { EN } from '../en.js';
import { LA } from '../la.js';
import icons from '../../constants/icons.js';
const initState = {
    languageData: VI,
    code: 'vi',
    name: 'Tiếng Việt',
    flag: icons.vietnam
};

const languageReducer = (state = initState, { type, payload }) => {
    switch (type) {
        case TYPES.CHOOSE_LANGUAGE:
            switch (payload.item.code) {
                case 'vi':
                    return {
                        ...state,
                        languageData: VI,
                        code: payload.item.code,
                        name: payload.item.name,
                        flag: payload.item.flag
                    };
                case 'en':
                    return {
                        ...state,
                        languageData: EN,
                        code: payload.item.code,
                        name: payload.item.name,
                        flag: payload.item.flag
                    };
                case 'la':
                    return {
                        ...state,
                        languageData: LA,
                        code: payload.item.code,
                        name: payload.item.name,
                        flag: payload.item.flag
                    };
                default:
                    return state;
            };
        case TYPES.RE_SET_LANGUAGE:
            switch (state.code) {
                case 'vi':
                    return {
                        ...state,
                        languageData: VI,
                    };
                case 'en':
                    return {
                        ...state,
                        languageData: EN,
                    };
                case 'la':
                    return {
                        ...state,
                        languageData: LA,
                    };
                default:
                    return state;
            };
        default:
            return state;
    }
};

export default languageReducer;