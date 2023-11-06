import { TYPES } from '../types.js';

const initState = {
    listAccount: []
};

const accountReducer = (state = initState, { type, payload }) => {
    switch (type) {
        case TYPES.SAVE_ACCOUNT:
            var lst = state.listAccount.concat(payload.lstAcc);
            return {
                ...state,
                listAccount:lst
            };
            case TYPES.REMOVE_ACCOUNT:
                state.listAccount.splice(payload.index,1);
                return {
                    ...state,
                    listAccount:state.listAccount
                };
        default:
            return state;
    }
};

export default accountReducer;