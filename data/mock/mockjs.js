const surnames = ["林", "陈", "周", "许", "宋", "沈", "叶", "顾", "李", "王"];
const givenNames = ["知夏", "一鸣", "若宁", "嘉言", "安然", "星河", "清欢", "南舟", "明轩", "予安"];
const paragraphs = [
  "这是一段模拟业务说明，用于检查列表卡片、详情内容、长文本换行和空状态切换。",
  "页面可以通过这些数据观察图片、标题、价格、时间、发布人、评论和状态标签是否完整渲染。",
  "模拟数据只存在于本地 MockServer 中，不需要数据库，也不会污染真实接口。",
];

function integer(min = 0, max = 100) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function float(min = 0, max = 100, dmin = 1, dmax = 2) {
  const digits = integer(dmin, dmax);
  return Number((Math.random() * (max - min) + min).toFixed(digits));
}

function pick(list) {
  return list[integer(0, list.length - 1)];
}

function date(format = "yyyy-MM-dd HH:mm:ss") {
  const base = new Date("2026-05-06T09:00:00+08:00");
  base.setDate(base.getDate() - integer(0, 45));
  base.setHours(integer(8, 21), integer(0, 1) ? 30 : 0, 0, 0);
  const values = {
    yyyy: base.getFullYear(),
    MM: String(base.getMonth() + 1).padStart(2, "0"),
    dd: String(base.getDate()).padStart(2, "0"),
    HH: String(base.getHours()).padStart(2, "0"),
    mm: String(base.getMinutes()).padStart(2, "0"),
    ss: String(base.getSeconds()).padStart(2, "0"),
  };
  return format.replace(/yyyy|MM|dd|HH|mm|ss/g, (key) => values[key]);
}

function future(days = 7, hour = 18) {
  const base = new Date("2026-05-06T09:00:00+08:00");
  base.setDate(base.getDate() + integer(1, days));
  base.setHours(hour, integer(0, 1) ? 30 : 0, 0, 0);
  return dateFrom(base);
}

function dateFrom(base) {
  return `${base.getFullYear()}-${String(base.getMonth() + 1).padStart(2, "0")}-${String(base.getDate()).padStart(2, "0")} ${String(base.getHours()).padStart(2, "0")}:${String(base.getMinutes()).padStart(2, "0")}:00`;
}

function cname() {
  return `${pick(surnames)}${pick(givenNames)}`;
}

function paragraph() {
  return `${pick(paragraphs)}${pick(paragraphs)}`;
}

function image(seed = "default") {
  const width = 360 + (Math.abs(hash(seed)) % 4) * 120;
  const height = 260 + (Math.abs(hash(`${seed}-h`)) % 3) * 100;
  return `https://picsum.photos/seed/campus-mock-${encodeURIComponent(seed)}/${width}/${height}`;
}

function hash(value) {
  return String(value).split("").reduce((total, char) => total + char.charCodeAt(0), 0);
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function mock(template) {
  if (typeof template === "function") return template(Random);
  if (Array.isArray(template)) return template.map((item) => mock(item));
  if (!template || typeof template !== "object") return template;
  return Object.keys(template).reduce((result, key) => {
    const match = key.match(/^(.+)\|(\d+)(?:-(\d+))?$/);
    if (!match) {
      result[key] = mock(template[key]);
      return result;
    }
    const [, realKey, min, max] = match;
    const count = integer(Number(min), Number(max || min));
    const value = template[key];
    result[realKey] = Array.isArray(value)
      ? Array.from({ length: count }, (_, index) => mock(typeof value[0] === "function" ? () => value[0](index + 1) : value[0]))
      : count;
    return result;
  }, {});
}

const Random = {
  cname,
  date,
  future,
  float,
  image,
  integer,
  paragraph,
  pick,
};

export default { mock, Random };
export { Random, mock };
