const AMAP_KEY = "2cd1e0575f858327a30a75ebffcc5ae0";

function valueOf(part) {
  return Array.isArray(part) ? part[0] || "" : part || "";
}

function removePrefix(value = "", parts = []) {
  return parts.reduce((result, part) => {
    const text = valueOf(part);
    return text && result.startsWith(text) ? result.slice(text.length) : result;
  }, value);
}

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

export function formatUserAddress(item = {}) {
  return `${item.province || ""}${item.city || ""}${item.district || ""}${item.detailAddress || ""}`;
}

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
