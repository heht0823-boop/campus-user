const AMAP_KEY = "2cd1e0575f858327a30a75ebffcc5ae0";

/**
 * 高德逆地理接口部分字段可能返回数组，这里统一取首个文本值。
 * @param {string|Array<string>} part 地址字段。
 * @returns {string} 可拼接的文本。
 */
function valueOf(part) {
  return Array.isArray(part) ? part[0] || "" : part || "";
}

/**
 * 从完整地址中剥离省市区前缀，得到更适合表单保存的详细地址。
 * @param {string} value 完整地址。
 * @param {Array<string|Array<string>>} parts 需要剥离的行政区字段。
 * @returns {string} 详细地址。
 */
function removePrefix(value = "", parts = []) {
  return parts.reduce((result, part) => {
    const text = valueOf(part);
    return text && result.startsWith(text) ? result.slice(text.length) : result;
  }, value);
}

/**
 * 将高德错误码转换为用户可理解的错误文案。
 * @param {Object} data 高德接口响应。
 * @returns {string} 错误文案。
 */
function getAmapErrorMessage(data = {}) {
  if (data.info === "INVALID_USER_KEY" || data.infocode === "10001") {
    return "高德地图 Key 无效，请检查 Key 或服务配置";
  }
  if (data.info === "SERVICE_NOT_AVAILABLE" || data.infocode === "10019") {
    return "高德地图服务不可用，请确认 Key 已开通 Web 服务";
  }
  if (data.info === "USERKEY_PLAT_NOMATCH" || data.infocode === "10009") {
    return "高德地图 Key 与调用平台不匹配，请确认使用微信小程序 Key";
  }
  return data.info || data.message || "地址解析失败";
}

/**
 * 将用户地址对象拼接为展示用完整地址。
 * @param {Object} item 用户地址记录。
 * @returns {string} 完整地址。
 */
export function formatUserAddress(item = {}) {
  return `${item.province || ""}${item.city || ""}${item.district || ""}${item.detailAddress || ""}`;
}

/**
 * 规范化高德逆地理编码结果，供地址表单直接回填。
 * @param {Object} regeocode 高德 regeocode 字段。
 * @param {Object} fallback 定位点兜底信息。
 * @returns {Object} 标准地址对象。
 */
export function normalizeAmapLocation(regeocode = {}, fallback = {}) {
  const component = regeocode.addressComponent || {};
  const province = valueOf(component.province);
  const city = valueOf(component.city) || province;
  const district = valueOf(component.district);
  const township = valueOf(component.township);
  const street = valueOf(component.streetNumber?.street);
  const streetNumber = valueOf(component.streetNumber?.number);
  const formattedAddress = regeocode.formatted_address || fallback.address || "";
  const pois = Array.isArray(regeocode.pois) ? regeocode.pois : [];
  const roads = Array.isArray(regeocode.roads) ? regeocode.roads : [];
  const firstPoi = pois[0]?.name || "";
  const firstRoad = roads[0]?.name || "";
  const baseDetail = removePrefix(formattedAddress, [province, city, district]);
  const detailAddress =
    baseDetail ||
    [township, street, streetNumber].filter(Boolean).join("") ||
    firstPoi ||
    firstRoad ||
    fallback.name ||
    fallback.address ||
    "";

  return {
    name: firstPoi || fallback.name || detailAddress || formattedAddress,
    address: formattedAddress || fallback.address || fallback.name || "",
    province,
    city,
    district,
    detailAddress,
    latitude: fallback.latitude,
    longitude: fallback.longitude,
  };
}

/**
 * 根据经纬度反查校内地址信息。
 * @param {{longitude:number,latitude:number}} location 经纬度。
 * @returns {Promise<Object>} 标准地址对象。
 */
export function reverseGeocode({ longitude, latitude }) {
  return new Promise((resolve, reject) => {
    if (!longitude || !latitude) {
      reject(new Error("缺少定位坐标"));
      return;
    }
    uni.request({
      url: "https://restapi.amap.com/v3/geocode/regeo",
      method: "GET",
      data: {
        key: AMAP_KEY,
        location: `${longitude},${latitude}`,
        extensions: "all",
        radius: 1000,
        roadlevel: 0,
        s: "rsx",
        platform: "WXJS",
        appname: AMAP_KEY,
        sdkversion: "1.2.0",
        logversion: "2.0",
      },
      success(res) {
        const data = res.data || {};
        if (data.status === "1" && data.regeocode) {
          resolve(
            normalizeAmapLocation(data.regeocode, {
              latitude,
              longitude,
            }),
          );
          return;
        }
        reject(new Error(getAmapErrorMessage(data)));
      },
      fail(error) {
        reject(error);
      },
    });
  });
}
