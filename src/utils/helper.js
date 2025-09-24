import moment from "moment";

export const changealias = (alias) => {
  var str = alias;
  // str = str.toLowerCase();
  // str = str.replace(/à|á|ạ|ả|ã|â|ầ|ấ|ậ|ẩ|ẫ|ă|ằ|ắ|ặ|ẳ|ẵ|À|Á|Ạ|Ả|Ã|Â|Ầ|Ấ|Ậ|Ẩ|Ẫ|Ă|Ằ|Ắ|Ặ|Ẳ|Ẵ/g,"a"); 
  // str = str.replace(/è|é|ẹ|ẻ|ẽ|ê|ề|ế|ệ|ể|ễ|È|É|Ẹ|Ẻ|Ẽ|Ê|Ề|Ế|Ệ|Ể|Ễ/g,"e"); 
  // str = str.replace(/ì|í|ị|ỉ|ĩ|Ì|Í|Ị|Ỉ|Ĩ/g,"i"); 
  // str = str.replace(/ò|ó|ọ|ỏ|õ|ô|ồ|ố|ộ|ổ|ỗ|ơ|ờ|ớ|ợ|ở|ỡ|Ò|Ó|Ọ|Ỏ|Õ|Ô|Ồ|Ố|Ộ|Ổ|Ỗ|Ơ|Ờ|Ớ|Ợ|Ở|Ỡ/g,"o"); 
  // str = str.replace(/ù|ú|ụ|ủ|ũ|ư|ừ|ứ|ự|ử|ữ|Ù|Ú|Ụ|Ủ|Ũ|Ư|Ừ|Ứ|Ự|Ử|Ữ/g,"u"); 
  // str = str.replace(/ỳ|ý|ỵ|ỷ|ỹ|Ỳ|Ý|Ỵ|Ỷ|Ỹ/g,"y"); 
  // str = str.replace(/đ|Đ/g,"d");
  // str = str.replace(/!|@|%|\^|\*|\(|\)|\+|\=|\<|\>|\?|\/|,|\.|\:|\;|\'|\"|\&|\#|\[|\]|~|\$|_|`|-|{|}|\||\\/g," ");
  // str = str.replace(/ + /g," ");

  str = str.replace(/à|á|ạ|ả|ã|â|ầ|ấ|ậ|ẩ|ẫ|ă|ằ|ắ|ặ|ẳ|ẵ/g, "a");
  str = str.replace(/è|é|ẹ|ẻ|ẽ|ê|ề|ế|ệ|ể|ễ/g, "e");
  str = str.replace(/ì|í|ị|ỉ|ĩ/g, "i");
  str = str.replace(/ò|ó|ọ|ỏ|õ|ô|ồ|ố|ộ|ổ|ỗ|ơ|ờ|ớ|ợ|ở|ỡ/g, "o");
  str = str.replace(/ù|ú|ụ|ủ|ũ|ư|ừ|ứ|ự|ử|ữ/g, "u");
  str = str.replace(/ỳ|ý|ỵ|ỷ|ỹ/g, "y");
  str = str.replace(/đ/g, "d");
  str = str.replace(/À|Á|Ạ|Ả|Ã|Â|Ầ|Ấ|Ậ|Ẩ|Ẫ|Ă|Ằ|Ắ|Ặ|Ẳ|Ẵ/g, "A");
  str = str.replace(/È|É|Ẹ|Ẻ|Ẽ|Ê|Ề|Ế|Ệ|Ể|Ễ/g, "E");
  str = str.replace(/Ì|Í|Ị|Ỉ|Ĩ/g, "I");
  str = str.replace(/Ò|Ó|Ọ|Ỏ|Õ|Ô|Ồ|Ố|Ộ|Ổ|Ỗ|Ơ|Ờ|Ớ|Ợ|Ở|Ỡ/g, "O");
  str = str.replace(/Ù|Ú|Ụ|Ủ|Ũ|Ư|Ừ|Ứ|Ự|Ử|Ữ/g, "U");
  str = str.replace(/Ỳ|Ý|Ỵ|Ỷ|Ỹ/g, "Y");
  str = str.replace(/Đ/g, "D");


  str = str.trim();
  return str;
};

export const formatDDMMYY = (day) => {
  return day.toISOString().slice(0, day.toISOString().indexOf("T")).split("-").reverse().join("/").toString();
};
export const acronymsName = (name) => {
  var text = ''
  for (i = 0; i < name.length; i++) {
    if (name[i] != " ") {
      if (name[i] == name[i].toUpperCase()) {
        if (text === '') {
          text = name[i]
        } else {
          text = text + name[i]
        }
      }
    }
  }
  return text;
};
export function convert(str) {
  var date = new Date(str),
    mnth = ("0" + (date.getMonth() + 1)).slice(-2),
    day = ("0" + date.getDate()).slice(-2);
  return [date.getFullYear(), mnth, day].reverse().join("/");
}
export function convert01MMYY(str) {
  var date = new Date(str),
    mnth = ("0" + (date.getMonth() + 1)).slice(-2),
    day = ("0" + date.getDate()).slice(-2);
  return [date.getFullYear(), mnth, '01'].reverse().join("/");
}
export function convertMMYYY(str) {
  var date = new Date(str),
    mnth = ("0" + (date.getMonth() + 1)).slice(-2),
    day = ("0" + date.getDate()).slice(-2);
  return [date.getFullYear(), mnth].reverse().join("/");
}
export const computeQuantityOfReportCustomer = (list, index) => {
  return list.reduce(
    (total, item) =>
      total +
      (Number.isInteger(item.lstReportByParcel[index].quantity)
        ? item.lstReportByParcel[index].quantity
        : parseInt(item.lstReportByParcel[index].quantity)),
    0,
  );
};
export const computeTotalAmountParcelOfReportCustomer = (list) => {
  return list.reduce(
    (total, item) =>
      total +
      (Number.isInteger(item.totalQuantity)
        ? item.totalQuantity
        : parseInt(item.totalQuantity)),
    0,
  );
};
export const computeAmountOfReportCustomer = (list) => {
  return list.reduce(
    (total, item) =>
      total +
      (Number.isInteger(item.amount)
        ? item.amount
        : parseInt(item.amount)),
    0,
  );
};
export const computeTotalAmountOfReportCustomer = (list) => {
  return list.reduce(
    (total, item) =>
      total +
      (Number.isInteger(item.totalAmount)
        ? item.totalAmount
        : parseInt(item.totalAmount)),
    0,
  );
};
export const computeChargeExtOfReportCustomer = (list) => {
  return list.reduce(
    (total, item) =>
      total +
      (Number.isInteger(item.totalChargeExt)
        ? item.totalChargeExt
        : parseInt(item.totalChargeExt)),
    0,
  );
};

export const toUpperCaseCust = (text) => {
  if (text != '' && text != null) {
    let arr = text.split(" ");  // đưa string thành mảng
    var arrfullname = arr.filter((value) => {
      return value != '' && value != ' ';
    }); //đưa ra mảng không có '' và ' '
    for (let i = 0; i < arrfullname.length; i++) {
      arrfullname[i] = arrfullname[i][0].toUpperCase() + arrfullname[i].slice(1);
    } //viết hoa chữ cái đầu từng phần tử
    var name = '';
    for (let i = 0; i < arrfullname.length; i++) {
      if (name == '') {
        name = arrfullname[i];
      } else {
        name = name + ' ' + arrfullname[i];
      }
    } //gộp
    return name;
  } else {
    return '';
  }
};

export const STATUSES = {
  WAITING: 1,
  REJECT: 2,
  APPROVE: 3,
  NO_PROCESS: 0
};

export const mappingStatus = (status, languageData) => {
  switch (status) {
    case STATUSES.NO_PROCESS:
      return languageData.NO_PROCESS;
    case STATUSES.WAITING:
      return languageData.WAITING;
    case STATUSES.REJECT:
      return languageData.REJECT;
    case STATUSES.APPROVE:
      return languageData.APPROVE;
    default:
      return 'Chờ duyệt';
  }
};
export const mappingColorStatus = (status) => {
  switch (status) {
    case STATUSES.NO_PROCESS:
      return "#0011ff";
    case STATUSES.WAITING:
      return "#D3A202";
    case STATUSES.REJECT:
      return "#FF0F02";
    case STATUSES.APPROVE:
      return "#2ec400";
    default:
      return "#0011ff";
  }
};

export const mappingResolveStatus = (status, languageData) => {
  switch (status) {
    case STATUSES.NO_PROCESS:
      return languageData.NO_PROCESS;
    case STATUSES.WAITING:
      return languageData.WAITING_PROCESS;
    case STATUSES.REJECT:
      return languageData.REJECT_PROCESS;
    case STATUSES.APPROVE:
      return languageData.APPROVE_PROCESS;
    default:
      return languageData.NO_PROCESS;
  }
};

export const mappingBackgroundColorStatus = (status) => {
  switch (status) {
    case STATUSES.NO_PROCESS:
      return "rgba(223, 225, 255, 1)";
    case STATUSES.WAITING:
      return "rgba(255, 251, 224, 1)";
    case STATUSES.REJECT:
      return "rgba(255, 207, 207, 1)";
    case STATUSES.APPROVE:
      return "rgba(233, 255, 234, 1)";
    default:
      return 'Chờ duyệt';
  }
};


export function convertYMDHMS(str) {
  var date = new Date(str),
    year = date.getFullYear(),
    month = ("0" + (date.getMonth() + 1)).slice(-2),
    day = ("0" + date.getDate()).slice(-2),
    hours = ("0" + date.getHours()).slice(-2),
    minutes = ("0" + date.getMinutes()).slice(-2),
    seconds = ("0" + date.getSeconds()).slice(-2);

  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}
export function convertDMYHMS(str) {
  const date = moment(str);
  const formattedDate = date.format('DD-MM-YYYY HH:mm:ss');
  return formattedDate;
}

export function convertYMD(str) {
  var date = new Date(str),
    year = date.getFullYear(),
    month = ("0" + (date.getMonth() + 1)).slice(-2),
    day = ("0" + date.getDate()).slice(-2);

  return `${year}-${month}-${day}`;
}

function convertToFormattedString(number) {
  if (Number.isInteger(number)) {
    return number.toString();
  } else {
    return number.toString();
  }
}

export const formatMiniTime = (seconds) => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;

  const formatNumber = (number) => (number < 10 ? `0${number}` : `${number}`);

  const formattedHours = formatNumber(hours);
  const formattedMinutes = formatNumber(minutes);
  const formattedSeconds = formatNumber(remainingSeconds);

  return `${formattedMinutes}:${formattedSeconds}`;
};

export function generateRandomColor() {
  // Sinh ra giá trị ngẫu nhiên cho mỗi thành phần màu (0-255)
  const red = Math.floor(Math.random() * 256);
  const green = Math.floor(Math.random() * 256);
  const blue = Math.floor(Math.random() * 256);

  // Chuyển đổi thành chuỗi hex
  const redHex = red.toString(16).padStart(2, '0');
  const greenHex = green.toString(16).padStart(2, '0');
  const blueHex = blue.toString(16).padStart(2, '0');

  // Kết hợp thành mã màu hex tổng cộng
  const hexColor = `#${redHex}${greenHex}${blueHex}`;

  return hexColor;
}


export const mappingValueLanguage = (item, langCode) => {
  console.log(langCode);
  switch (langCode) {
    case 'vi':
      return item.valueVn;
    case 'la':
      return item.valueLa;
    case 'en':
      return item.valueEn;
    default:
      return 'Kiểm tra lại nhóm vấn đề';
  }
};

export function isEmpty(obj) {
  console.log(obj);

  return obj && typeof obj === "object" && !Array.isArray(obj)
    ? Object.keys(obj).length === 0
    : true;
}

export function isValid(value) {
  return value !== null && value !== undefined;
}

export function safeToString(value, fallback = null) {
  try {
    if (value === null || value === undefined) return fallback;

    let str;

    if (typeof value === 'string') {
      str = value.trim();
    } else if (typeof value === 'number') {
      str = isNaN(value) ? fallback : String(value);
    } else if (typeof value === 'boolean') {
      str = value ? 'true' : 'false';
    } else if (value instanceof Date) {
      str = value.toISOString();
    } else if (Array.isArray(value)) {
      str = JSON.stringify(value);
    } else if (typeof value === 'object') {
      str = JSON.stringify(value);
    } else {
      str = String(value);
    }

    if (typeof str === 'string') {
      str = str.replace(/<=/g, '≤').replace(/>=/g, '≥');
    }

    return str;
  } catch (err) {
    console.error('safeToString error:', err);
    return fallback;
  }
}
