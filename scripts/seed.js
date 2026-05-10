const axios = require("axios");
const FormData = require("form-data");
const chalk = require("chalk");

const BASE = "http://localhost:3000/api";
const RETRY_DELAY_BASE = 2000;
const MAX_RETRIES = 3;

let callCount = 0;
let passCount = 0;
let failCount = 0;
let users = [];

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function api(method, url, data, opts = {}) {
  const label = opts.label || `${method} ${url}`;
  const maxRetries = opts.retries ?? MAX_RETRIES;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    callCount++;
    try {
      const config = {
        method,
        url: BASE + url,
        timeout: 30000,
        headers: {},
      };
      if (opts.token) config.headers.Authorization = `Bearer ${opts.token}`;

      if (opts.formData) {
        config.headers = { ...config.headers, ...opts.formData.getHeaders() };
        config.data = opts.formData;
      } else {
        config.headers["Content-Type"] = "application/json";
        if (method === "get" || method === "delete") config.params = data;
        else config.data = data;
      }

      const res = await axios(config);
      passCount++;
      const icon = res.data && typeof res.data === "object" ? "✓" : "?";
      if (attempt > 0) {
        console.log(
          chalk.green(`  [${icon}]`),
          chalk.white(label),
          chalk.dim("(重试成功)"),
        );
      } else if (opts.quiet !== true) {
        console.log(
          chalk.green(`  [${icon}]`),
          chalk.white(label),
          chalk.dim(`→ ${JSON.stringify(res.data).slice(0, 100)}`),
        );
      }
      return res.data;
    } catch (e) {
      const status = e.response?.status || "ERR";

      if (status === 429 && attempt < maxRetries) {
        const waitMs = RETRY_DELAY_BASE * Math.pow(2, attempt);
        console.log(
          chalk.yellow(`  [429]`),
          chalk.white(label),
          chalk.dim(
            `→ 限流，${waitMs / 1000}s 后重试... (${attempt + 1}/${maxRetries})`,
          ),
        );
        await sleep(waitMs);
        continue;
      }

      const msg =
        e.response?.data?.msg || e.response?.data?.message || e.message;
      const shortMsg = String(msg).slice(0, 80);
      failCount++;
      console.log(
        chalk.red(`  [${status}]`),
        chalk.white(label),
        chalk.yellow(`→ ${shortMsg}`),
      );
      return null;
    } finally {
      if (callCount % 5 === 0) {
        await sleep(opts.slow ? 1500 : 500);
      }
    }
  }
}

function randomElement(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomBetween(a, b) {
  return Math.floor(Math.random() * (b - a + 1)) + a;
}

// ==========================================================
// 图片获取 & 上传
// ==========================================================

async function downloadImageBuffer(seed, w = 600, h = 400) {
  const key = encodeURIComponent(String(seed));
  const url = `https://picsum.photos/seed/${key}/${w}/${h}`;
  try {
    const res = await axios.get(url, {
      responseType: "arraybuffer",
      timeout: 15000,
    });
    return { buffer: Buffer.from(res.data), format: "jpg" };
  } catch {
    return null;
  }
}

async function uploadImage(token, seed, w = 600, h = 400) {
  const img = await downloadImageBuffer(seed, w, h);
  if (!img) return null;

  const form = new FormData();
  form.append("file", img.buffer, {
    filename: `seed-${String(seed).slice(0, 20)}.${img.format}`,
    contentType: "image/jpeg",
  });

  const res = await api("post", "/upload/upload", null, {
    token,
    formData: form,
    slow: true,
    quiet: true,
    retries: 3,
  });

  if (res) {
    const url = res.data?.url || res.url || "";
    if (url) {
      console.log(chalk.dim(`    📷 上传成功: ${url.slice(0, 60)}`));
      return url;
    }
  }
  return null;
}

async function uploadImages(token, prefix, count = 3) {
  const urls = [];
  for (let i = 0; i < count; i++) {
    const url = await uploadImage(token, `${prefix}-${i + 1}-${Date.now()}`);
    if (url) urls.push(url);
    if (i < count - 1) await sleep(500);
  }
  return urls;
}

// ==========================================================
// 真实用户数据库
// 密码 = "202605" + 身份证后四位
// ==========================================================
const PREDEFINED_USERS = [
  {
    studentId: "T2026059570",
    name: "萧思远",
    idCard: "610104200405249631",
    department: "电子信息与自动化学院",
    major: "自动化",
    role: 2,
  },
  {
    studentId: "T2026051039",
    name: "吕若曦",
    idCard: "500107199201049505",
    department: "外国语学院",
    major: "翻译",
    role: 2,
  },
  {
    studentId: "T2026056916",
    name: "傅明",
    idCard: "320102199312316113",
    department: "外国语学院",
    major: "日语",
    role: 2,
  },
  {
    studentId: "T2026053601",
    name: "宋志",
    idCard: "330106199705275946",
    department: "经济管理学院",
    major: "工商管理",
    role: 2,
  },
  {
    studentId: "T2026059193",
    name: "周磊",
    idCard: "330106199702032965",
    department: "数学与统计学院",
    major: "数学与应用数学",
    role: 2,
  },
  {
    studentId: "T2026050131",
    name: "邓辉",
    idCard: "37010219990907622X",
    department: "计算机科学与工程学院",
    major: "人工智能",
    role: 2,
  },
  {
    studentId: "T2026053614",
    name: "王可馨",
    idCard: "320102200101289843",
    department: "经济管理学院",
    major: "电子商务",
    role: 2,
  },
  {
    studentId: "T2026059182",
    name: "许丽华",
    idCard: "330106199904249038",
    department: "计算机科学与工程学院",
    major: "数据科学与大数据技术",
    role: 2,
  },
  {
    studentId: "T2026058689",
    name: "刘杰",
    idCard: "110105199610168008",
    department: "经济管理学院",
    major: "会计学",
    role: 2,
  },
  {
    studentId: "T2026055176",
    name: "赵杰",
    idCard: "610104199001221645",
    department: "计算机科学与工程学院",
    major: "人工智能",
    role: 2,
  },
  {
    studentId: "T2026054594",
    name: "胡诗涵",
    idCard: "37010220040322055X",
    department: "外国语学院",
    major: "法语",
    role: 2,
  },
  {
    studentId: "T2026056902",
    name: "何静",
    idCard: "110105199804031317",
    department: "外国语学院",
    major: "英语",
    role: 2,
  },
  {
    studentId: "T2026059654",
    name: "韩敏",
    idCard: "310106200005087356",
    department: "计算机科学与工程学院",
    major: "数据科学与大数据技术",
    role: 2,
  },
  {
    studentId: "T2026054194",
    name: "吕诗涵",
    idCard: "500107200108089567",
    department: "电子信息与自动化学院",
    major: "微电子科学与工程",
    role: 2,
  },
  {
    studentId: "T2026050629",
    name: "于明",
    idCard: "610104200111120787",
    department: "数学与统计学院",
    major: "数学与应用数学",
    role: 2,
  },
  {
    studentId: "S2026056480",
    name: "郭一鸣",
    idCard: "11010520010810280X",
    department: "电子信息与自动化学院",
    major: "自动化",
    role: 1,
  },
  {
    studentId: "S2026056265",
    name: "王秀兰",
    idCard: "320102199811151966",
    department: "计算机科学与工程学院",
    major: "软件工程",
    role: 1,
  },
  {
    studentId: "S2026052989",
    name: "曹刚",
    idCard: "500107200006063745",
    department: "经济管理学院",
    major: "国际经济与贸易",
    role: 1,
  },
  {
    studentId: "S2026053007",
    name: "梁天宇",
    idCard: "510104199504285671",
    department: "计算机科学与工程学院",
    major: "计算机科学与技术",
    role: 1,
  },
  {
    studentId: "S2026052104",
    name: "胡一鸣",
    idCard: "330106199809085688",
    department: "电子信息与自动化学院",
    major: "通信工程",
    role: 1,
  },
  {
    studentId: "S2026059157",
    name: "郑晓红",
    idCard: "420103200302241483",
    department: "数学与统计学院",
    major: "数学与应用数学",
    role: 1,
  },
  {
    studentId: "S2026054665",
    name: "董语嫣",
    idCard: "440103200507235128",
    department: "电子信息与自动化学院",
    major: "通信工程",
    role: 1,
  },
  {
    studentId: "S2026053288",
    name: "何语嫣",
    idCard: "500107200506073253",
    department: "电子信息与自动化学院",
    major: "通信工程",
    role: 1,
  },
];

function getPassword(user) {
  return "202605" + user.idCard.slice(-4);
}

// ========================
// Step 1: 学号密码登录
// ========================
async function loginUsers() {
  console.log(
    chalk.cyan.bold(
      `\n▶ 步骤1：学号密码登录（共${PREDEFINED_USERS.length}人）\n`,
    ),
  );

  for (let i = 0; i < PREDEFINED_USERS.length; i++) {
    const u = PREDEFINED_USERS[i];
    const pwd = getPassword(u);
    const roleLabel = u.role === 1 ? "学生" : "老师";

    console.log(
      chalk.dim(
        `  正在登录 [${i + 1}/${PREDEFINED_USERS.length}] ${u.name} (${u.studentId})...`,
      ),
    );
    const res = await api(
      "post",
      "/auth/login",
      { studentId: u.studentId, password: pwd },
      { label: `登录 ${u.name}`, slow: true, retries: 5, quiet: true },
    );

    if (!res || !res.data || !res.data.token) {
      console.log(chalk.red(`  ✗ ${u.name} 登录失败，跳过`));
      continue;
    }

    users.push({
      id: i + 1,
      token: res.data.token,
      name: u.name,
      studentId: u.studentId,
      dept: u.department,
      major: u.major,
      role: u.role,
      roleLabel,
    });

    console.log(
      chalk.green(
        `  ✓ [${i + 1}] ${u.name} (${roleLabel}) — ${u.department} ${u.major}`,
      ),
    );
    await sleep(1500);
  }

  if (users.length < 3) {
    console.log(chalk.red.bold("\n  ⚠ 登录成功用户不足3人，无法继续"));
    process.exit(1);
  }

  console.log(
    chalk.green(`\n  共 ${users.length}/${PREDEFINED_USERS.length} 人登录成功`),
  );
}

// ========================
// Step 2: 地址管理
// ========================
async function seedAddresses() {
  console.log(chalk.cyan.bold("\n▶ 步骤2：填充用户地址\n"));
  const districts = [
    "闵行区",
    "浦东新区",
    "徐汇区",
    "杨浦区",
    "松江区",
    "宝山区",
    "奉贤区",
    "嘉定区",
  ];
  const provinces = [
    "上海市",
    "北京市",
    "广东省",
    "浙江省",
    "江苏省",
    "湖北省",
  ];
  const streets = [
    "学府路",
    "中山路",
    "人民路",
    "解放路",
    "建设路",
    "文化路",
    "大学路",
    "科技路",
  ];

  for (const user of users) {
    const cnt = randomBetween(1, 2);
    for (let i = 0; i < cnt; i++) {
      const prov = randomElement(provinces);
      const street = randomElement(streets);
      await api(
        "post",
        "/users/addresses",
        {
          contactName: user.name,
          contactPhone: `1${String(randomBetween(3000000000, 3999999999)).slice(0, 10)}`,
          province: prov,
          city: "上海市",
          district: randomElement(districts),
          detailAddress: `${street}${randomBetween(1, 200)}号 ${randomBetween(1, 20)}栋${randomBetween(101, 608)}室`,
          tag: randomElement(["宿舍", "学校", "家", ""]),
          isDefault: i === 0 ? 1 : 0,
        },
        { token: user.token, label: `新增地址 ${user.name}`, slow: true },
      );
    }
  }
}

// ========================
// Step 3: 校园卡充值
// ========================
async function seedCardRecharges() {
  console.log(chalk.cyan.bold("\n▶ 步骤3：校园卡充值\n"));
  for (const user of users) {
    const count = randomBetween(2, 4);
    for (let i = 0; i < count; i++) {
      await api(
        "post",
        "/cards/recharge",
        {
          cardId: user.id,
          amount: randomElement([20, 30, 50, 50, 100, 200]),
        },
        { token: user.token, label: `校园卡充值 ${user.name}`, slow: true },
      );
    }
  }
}

// ========================
// Step 4: 发布失物招领（带图片上传）
// ========================
async function seedLostFound() {
  console.log(chalk.cyan.bold("\n▶ 步骤4：发布失物招领（含图片上传）\n"));

  const lostItems = [
    {
      name: "蓝色帆布书包",
      content: "内有高等数学课本和一本笔记本，拉链有破损",
      seed: "blue-backpack-campus",
    },
    {
      name: "华为手机充电器",
      content: "白色Type-C接口，在图书馆捡到",
      seed: "huawei-charger-white",
    },
    {
      name: "校园卡",
      content: "卡号后四位8721，在一食堂捡到",
      seed: "campus-card-found",
    },
    {
      name: "黑色雨伞",
      content: "长柄，牌子是天堂伞，在综合楼门口",
      seed: "black-umbrella",
    },
    {
      name: "蓝牙耳机仓",
      content: "白色AirPods充电仓，没有耳机，在操场捡到",
      seed: "airpods-case",
    },
    {
      name: "保温杯",
      content: "不锈钢材质，容量500ml，上面贴有动漫贴纸",
      seed: "thermos-cup",
    },
    {
      name: "U盘",
      content: "32GB金士顿，挂在钥匙扣上，在机房捡到",
      seed: "usb-flash-drive",
    },
    {
      name: "眼镜",
      content: "黑框近视眼镜，左镜片有轻微划痕",
      seed: "black-glasses",
    },
    {
      name: "学生证",
      content: "计算机学院学生证，在食堂门口捡到",
      seed: "student-id-card",
    },
    {
      name: "钥匙串",
      content: "上面有3把钥匙和一个猫咪挂件，在图书馆三楼",
      seed: "key-chain",
    },
    {
      name: "充电宝",
      content: "小米20000mAh，白色，在教室A201捡到",
      seed: "power-bank-white",
    },
    {
      name: "耳机",
      content: "有线入耳式耳机，品牌SONY，在体育馆捡到",
      seed: "earphones-sony",
    },
  ];

  const locations = [
    "图书馆三楼自习室",
    "第一食堂二楼",
    "学生活动中心",
    "主教学楼 A101",
    "实验楼 B栋入口",
    "体育馆南门",
    "图书馆一楼大厅",
    "第二食堂",
    "8号宿舍楼下",
    "操场跑道旁",
    "大学生创业中心",
    "综合楼一楼",
    "教学楼C301",
    "图书馆四楼阅览室",
    "食堂一楼",
    "校门口保安亭",
  ];

  for (const user of users) {
    console.log(chalk.dim(`  ${user.name} 正在上传图片...`));
    const imageUrls = await uploadImages(user.token, `lost-${user.id}`, 2);

    const item = randomElement(lostItems);
    const isFound = Math.random() > 0.4;
    await api(
      "post",
      "/businesses/lost-found",
      {
        lostType: isFound ? 2 : 1,
        name: item.name,
        location: randomElement(locations),
        lostTime:
          new Date(Date.now() - randomBetween(0, 7) * 86400000)
            .toISOString()
            .slice(0, 10) +
          " " +
          String(randomBetween(8, 21)).padStart(2, "0") +
          ":" +
          String(randomElement([0, 15, 30, 45])).padStart(2, "0") +
          ":00",
        content: item.content,
        remark: randomElement([
          "请联系微信shouji123",
          "有重谢",
          "当面感谢",
          "请尽快联系",
        ]),
        imageList: imageUrls,
      },
      { token: user.token, label: `发布失物 ${user.name}`, slow: true },
    );

    if (Math.random() > 0.4) {
      const imageUrls2 = await uploadImages(user.token, `lost-${user.id}-b`, 1);
      const item2 = randomElement(lostItems);
      await api(
        "post",
        "/businesses/lost-found",
        {
          lostType: randomElement([1, 2]),
          name: item2.name,
          location: randomElement(locations),
          lostTime:
            new Date(Date.now() - randomBetween(0, 3) * 86400000)
              .toISOString()
              .slice(0, 10) + " 14:30:00",
          content: item2.content,
          imageList: imageUrls2,
        },
        { token: user.token, label: `发布失物 ${user.name}#2`, slow: true },
      );
    }

    await sleep(1000);
  }
}

// ========================
// Step 5: 发布跑腿任务（带图片上传）
// ========================
async function seedErrands() {
  console.log(chalk.cyan.bold("\n▶ 步骤5：发布跑腿任务（含图片上传）\n"));

  const errandTypes = [
    "帮取快递",
    "食堂代买饭",
    "帮送文件",
    "超市代购",
    "图书馆占座",
    "帮搬宿舍物品",
    "代打印资料",
    "帮退快递",
    "代取外卖",
    "帮拿药",
    "帮排队",
    "代签到",
  ];

  const locations = [
    "图书馆三楼自习室",
    "第一食堂二楼",
    "学生活动中心",
    "主教学楼 A101",
    "实验楼 B栋入口",
    "体育馆南门",
    "8号宿舍楼下",
    "综合楼一楼",
    "菜鸟驿站",
    "校医院",
    "行政楼",
    "第二食堂",
  ];

  for (const user of users) {
    console.log(chalk.dim(`  ${user.name} 正在上传图片...`));
    const imageUrls = await uploadImages(user.token, `errand-${user.id}`, 2);

    const reward = randomElement([5, 8, 10, 12, 15, 20]);
    await api(
      "post",
      "/businesses/errand",
      {
        runType: randomElement(errandTypes),
        description:
          `需要在${randomBetween(1, 3)}小时内完成，` +
          randomElement([
            "东西比较多，可能需要小推车",
            "轻便物品，不需要什么力气",
            "在二楼，走楼梯即可",
            "需要送到具体宿舍门口",
            "到了打我电话就行",
            "直接放宿舍楼下即可",
          ]),
        fromLocation: randomElement(locations),
        toLocation: randomElement(locations),
        reward,
        deadline: new Date(Date.now() + randomBetween(2, 48) * 3600000)
          .toISOString()
          .slice(0, 19)
          .replace("T", " "),
        remark: randomElement([
          `酬劳${reward}元，微信转账`,
          `完成后当面付款`,
          `先付一半定金`,
        ]),
        imageList: imageUrls,
      },
      { token: user.token, label: `发布跑腿 ${user.name}`, slow: true },
    );

    if (Math.random() > 0.4) {
      const imageUrls2 = await uploadImages(
        user.token,
        `errand-${user.id}-b`,
        1,
      );
      await api(
        "post",
        "/businesses/errand",
        {
          runType: randomElement(errandTypes),
          description: "急需，越快越好！",
          fromLocation: randomElement(locations),
          toLocation: randomElement(locations),
          reward: randomElement([10, 15, 20, 25]),
          deadline: new Date(Date.now() + randomBetween(1, 12) * 3600000)
            .toISOString()
            .slice(0, 19)
            .replace("T", " "),
          imageList: imageUrls2,
        },
        { token: user.token, label: `发布跑腿 ${user.name}#2`, slow: true },
      );
    }

    await sleep(1000);
  }
}

// ========================
// Step 6: 发布二手商品（带图片上传）
// ========================
async function seedSecondHand() {
  console.log(chalk.cyan.bold("\n▶ 步骤6：发布二手商品（含图片上传）\n"));

  const goods = [
    {
      name: "高等数学第七版",
      description: "几乎全新，只有前两章有笔记，附赠习题解答",
      price: 15,
      category: "教材教辅",
      seed: "math-book",
    },
    {
      name: "英语四级真题集",
      description: "2024版，做过3套，其余空白",
      price: 10,
      category: "教材教辅",
      seed: "cet4-book",
    },
    {
      name: "机械键盘 Filco",
      description: "红轴87键，使用半年，包装齐全",
      price: 280,
      category: "电子产品",
      seed: "mechanical-keyboard",
    },
    {
      name: "折叠自行车",
      description: "20寸，骑了一年，车况良好",
      price: 350,
      category: "运动器材",
      seed: "fold-bike",
    },
    {
      name: "台灯 LED护眼",
      description: "三档调光，无频闪，带USB充电口",
      price: 45,
      category: "生活用品",
      seed: "led-lamp",
    },
    {
      name: "iPad 保护壳",
      description: "iPad Air 5适用，磁吸款，深空灰色",
      price: 25,
      category: "数码配件",
      seed: "ipad-case",
    },
    {
      name: "宿舍小风扇",
      description: "USB充电，可夹在床栏上，两档风力",
      price: 30,
      category: "生活用品",
      seed: "mini-fan",
    },
    {
      name: "考研政治背诵手册",
      description: "2025版，全新未使用",
      price: 12,
      category: "教材教辅",
      seed: "politics-book",
    },
    {
      name: "二手显示器 24寸",
      description: "1080P分辨率，HDMI接口，使用1年",
      price: 320,
      category: "电子产品",
      seed: "monitor-24",
    },
    {
      name: "篮球",
      description: "7号球，斯伯丁正品，八成新",
      price: 60,
      category: "运动器材",
      seed: "basketball",
    },
    {
      name: "考研数学全书",
      description: "李永乐复习全书，有笔记但不影响使用",
      price: 18,
      category: "教材教辅",
      seed: "math-review",
    },
    {
      name: "无线鼠标",
      description: "罗技G304，用了3个月，箱说全",
      price: 80,
      category: "电子产品",
      seed: "wireless-mouse",
    },
  ];

  for (const user of users) {
    console.log(chalk.dim(`  ${user.name} 正在上传图片...`));
    const imageUrls = await uploadImages(user.token, `second-${user.id}`, 3);

    const g = randomElement(goods);
    await api(
      "post",
      "/businesses/second-hand",
      {
        name: g.name,
        price: Math.max(5, g.price + randomBetween(-10, 10)),
        location: randomElement([
          "8号宿舍楼下",
          "学生活动中心",
          "图书馆一楼",
          "第一食堂门口",
          "体育馆",
        ]),
        description:
          g.description +
          "，" +
          randomElement(["可小刀", "诚心要可议价", "不包邮", "仅限校内面交"]),
        secondCategory: g.category,
        imageList: imageUrls,
      },
      { token: user.token, label: `发布二手 ${user.name}`, slow: true },
    );

    if (Math.random() > 0.4) {
      const imageUrls2 = await uploadImages(
        user.token,
        `second-${user.id}-b`,
        3,
      );
      const g2 = randomElement(goods);
      await api(
        "post",
        "/businesses/second-hand",
        {
          name: g2.name,
          price: Math.max(5, g2.price + randomBetween(-5, 15)),
          location: randomElement([
            "8号宿舍楼下",
            "学生活动中心",
            "图书馆一楼",
          ]),
          description: g2.description + "，九成新，可来宿舍看货",
          secondCategory: g2.category,
          imageList: imageUrls2,
        },
        { token: user.token, label: `发布二手 ${user.name}#2`, slow: true },
      );
    }

    await sleep(1000);
  }
}

// ========================
// Step 7: 意见反馈
// ========================
async function seedFeedback() {
  console.log(chalk.cyan.bold("\n▶ 步骤7：提交意见反馈\n"));

  const feedbackItems = [
    {
      title: "希望增加快递查询功能",
      content:
        "目前需要到菜鸟驿站才能查快递，希望能在校园服务里直接查询快递物流信息，方便提前安排取件时间。",
      feedbackType: "功能建议",
    },
    {
      title: "图书馆预约系统体验优化",
      content:
        "图书馆预约座位后没有提醒，经常忘记去签到导致被记录违约。建议增加预约成功后的消息推送和签到提醒。",
      feedbackType: "系统体验",
    },
    {
      title: "校园卡充值到账太慢",
      content:
        "微信充值后要等10分钟才能到账，食堂排队时很不方便，希望能优化充值到账速度。",
      feedbackType: "问题反馈",
    },
    {
      title: "成绩查询页面加载较慢",
      content:
        "期末查成绩的时候页面加载很慢，有时候要刷新好几次，建议优化后端查询效率。",
      feedbackType: "性能反馈",
    },
    {
      title: "二手交易增加分类筛选",
      content:
        "逛二手板块的时候希望可以有价格排序和关键字搜索，现在只能往下滑，找东西不太方便。",
      feedbackType: "功能建议",
    },
    {
      title: "跑腿系统优化建议",
      content:
        "希望接单人能看到发布者的信用评分，这样能更放心地接单和下单，减少交易纠纷。",
      feedbackType: "功能建议",
    },
    {
      title: "增加课表导入功能",
      content:
        "目前课表需要手动录入，希望能从教务系统直接导入或者支持拍照识别课程表。",
      feedbackType: "功能建议",
    },
  ];

  for (const user of users) {
    if (Math.random() > 0.3) {
      const fb = randomElement(feedbackItems);
      await api("post", "/feedbacks", fb, {
        token: user.token,
        label: `提交反馈 ${user.name}`,
        slow: true,
      });
    }
  }
}

// ========================
// Step 8: 点赞 + 收藏 + 评论
// ========================
async function seedInteractions() {
  console.log(chalk.cyan.bold("\n▶ 步骤8：点赞/收藏/评论\n"));

  const comments = [
    "请问这个还在吗？",
    "能便宜一点吗？",
    "在哪里交易？",
    "请问成色怎么样？",
    "已经加你微信了，麻烦通过一下",
    "东西我很有兴趣，能详细说说吗？",
    "这个价格合理，我收了",
    "请问可以看一下实物照片吗？",
    "谢谢分享，已经联系了",
    "帮你顶一下",
  ];

  for (const user of users) {
    const likeCount = randomBetween(3, 8);
    for (let i = 0; i < likeCount; i++) {
      const bizId = randomBetween(1, 60);
      const targetType = randomElement([1, 2, 3]);
      await api(
        "post",
        "/businesses/like",
        { targetId: bizId, targetType },
        { token: user.token, label: `点赞 bizId=${bizId}` },
      );

      if (Math.random() > 0.4) {
        await api(
          "post",
          "/businesses/favorite",
          { targetId: bizId, targetType },
          { token: user.token, label: `收藏 bizId=${bizId}` },
        );
      }
    }

    const commentCount = randomBetween(1, 3);
    for (let i = 0; i < commentCount; i++) {
      const bizId = randomBetween(1, 60);
      const targetType = randomElement([1, 2, 3]);
      await api(
        "post",
        "/businesses/comment",
        {
          targetId: bizId,
          targetType,
          content: randomElement(comments),
        },
        { token: user.token, label: `评论 bizId=${bizId}`, slow: true },
      );
    }
  }
}

// ========================
// Step 9: 跑腿接单 + 二手下单
// ========================
async function seedOrders() {
  console.log(chalk.cyan.bold("\n▶ 步骤9：跑腿接单 + 二手下单\n"));

  for (let i = 0; i < users.length; i++) {
    if (Math.random() > 0.4) {
      const errandId = randomBetween(1, 30);
      await api(
        "post",
        `/businesses/errand/${errandId}/accept`,
        {
          remark: randomElement([
            "我来接这个任务",
            "微信联系",
            "现在有空，马上可以开始",
            "请通过微信好友",
          ]),
        },
        { token: users[i].token, label: `接跑腿单 ${users[i].name}` },
      );
    }
  }

  for (const user of users) {
    if (Math.random() > 0.5) {
      const goodsId = randomBetween(1, 20);
      await api(
        "post",
        `/businesses/second-hand/${goodsId}/orders`,
        {
          contactName: user.name,
          contactPhone: `1${String(randomBetween(3000000000, 3999999999)).slice(0, 10)}`,
          address: randomElement([
            "8号宿舍楼下",
            "学生活动中心",
            "图书馆一楼",
            "第一食堂",
          ]),
          remark: randomElement([
            "麻烦送到宿舍楼下",
            "到了打电话",
            "当面验货付款",
          ]),
        },
        { token: user.token, label: `二手下单 ${user.name}`, slow: true },
      );
    }
  }
}

// ========================
// Step 10: 聊天会话 + 消息
// ========================
async function seedChat() {
  console.log(chalk.cyan.bold("\n▶ 步骤10：创建聊天会话 + 发送消息\n"));

  const chatMessages = [
    "同学你好，看到你发布的跑腿任务，可以具体说说什么情况吗？",
    "你好，我对你发布的二手商品很感兴趣，还在吗？",
    "请问你发布的失物招领里面那个东西找到了吗？",
    "关于你发的帖子，我想了解更多细节",
    "在吗？有点事想请教一下",
    "好的没问题，那就这么定了",
    "谢谢啊，东西已经收到了",
    "不好意思刚看到消息，请问还需要吗？",
  ];

  const totalUsers = users.length;
  for (let i = 0; i < totalUsers; i++) {
    const partnerIndices = [];
    while (partnerIndices.length < Math.min(5, totalUsers - 1)) {
      const pi = randomBetween(0, totalUsers - 1);
      if (pi !== i && !partnerIndices.includes(pi)) partnerIndices.push(pi);
    }

    for (const pi of partnerIndices) {
      const target = users[pi];
      const sessionRes = await api(
        "post",
        "/chats/sessions",
        {
          targetUserId: pi + 1,
        },
        {
          token: users[i].token,
          label: `会话 ${users[i].name}↔${target.name}`,
        },
      );

      if (sessionRes) {
        const sessionId =
          sessionRes.data?.sessionId || sessionRes.sessionId || sessionRes.id;
        if (sessionId) {
          const msgCount = randomBetween(2, 6);
          for (let j = 0; j < msgCount; j++) {
            const sender = j % 2 === 0 ? users[i] : target;
            await api(
              "post",
              "/chats/messages",
              {
                sessionId,
                msgType: 1,
                content: randomElement(chatMessages),
              },
              { token: sender.token, label: `消息 ${sessionId}`, quiet: true },
            );
          }
        }
      }
    }
  }
}

// ========================
// Main
// ========================
async function main() {
  console.clear();
  console.log(
    chalk.magenta.bold("╔════════════════════════════════════════════╗"),
  );
  console.log(
    chalk.magenta.bold("║    校园服务平台 - 真实用户数据填充脚本     ║"),
  );
  console.log(
    chalk.magenta.bold("║    学号密码登录 + 图片上传 + 真实业务交互  ║"),
  );
  console.log(
    chalk.magenta.bold("╚════════════════════════════════════════════╝"),
  );
  console.log(chalk.dim(`   后端地址: ${BASE}`));
  console.log(
    chalk.dim(`   预置用户: ${PREDEFINED_USERS.length} 人 (15教师 + 8学生)`),
  );
  console.log(
    chalk.dim(
      `   图片策略: picsum.photos → 上传到 /upload/upload → 存入 file 表`,
    ),
  );
  console.log();

  const startTime = Date.now();

  try {
    await loginUsers();
    await seedAddresses();
    await seedCardRecharges();
    await seedLostFound();
    await seedErrands();
    await seedSecondHand();
    await seedFeedback();
    await seedInteractions();
    await seedOrders();
    await seedChat();

    const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
    console.log(
      chalk.magenta.bold("\n╔════════════════════════════════════════════╗"),
    );
    console.log(chalk.magenta.bold(`║  填充完成！用时 ${elapsed}s`));
    console.log(
      chalk.magenta.bold(
        `║  ${chalk.green(passCount)} 成功  ${chalk.red(failCount)} 失败  共 ${callCount} 次请求`,
      ),
    );
    console.log(
      chalk.magenta.bold("╚════════════════════════════════════════════╝"),
    );
  } catch (e) {
    console.error(chalk.red("脚本异常:"), e.message);
    process.exit(1);
  }
}

main();
