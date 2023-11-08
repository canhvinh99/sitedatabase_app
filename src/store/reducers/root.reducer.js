import authReducer from './auth.reducer.js';
import locationReducer from './location.reducer.js';
import networkReducer from './network.reducer.js';
import speedtestReducer from './speedtest.reducer.js';
import gnettrackReducer from './gnettrack.reducer.js';
import languageReducer from './language.reducer.js';
import accountReducer from './account.reducer.js';
import reportReducer from './report.reducer.js';
import cellSectorReducer from './cellsector.reducer.js';
import stationHouseReducer from './stationhouse.reducer.js';
import cbxReducer from './cbx.reducer.js';
import kpiReducer from './kpi.reducer.js';
const rootReducer = {
    authState: authReducer,
    locationState: locationReducer,
    networkState: networkReducer,
    speedtestState: speedtestReducer,
    gnettrackState: gnettrackReducer,
    languageState: languageReducer,
    accountState: accountReducer,
    reportState: reportReducer,
    stationHouseState: stationHouseReducer,
    cellSectorState: cellSectorReducer,
    cbxState: cbxReducer,
    kpiState : kpiReducer
};
export default rootReducer;
