export type HotelProjectLink = {
  label: string
  href: string
  note: string
}

export type HotelProductScreen = {
  id: string
  index: string
  title: string
  tag: string
  description: string
  bullets: string[]
  image: string
  alt: string
  theme: string
}

export type HotelDeepDive = {
  id: string
  eyebrow: string
  title: string
  status: string
  description: string
  points: string[]
  codeTitle: string
  codeLines: string[]
  accent: string
}

export const hotelCaseStudy = {
  eyebrow: "携程训练营 / AI 全栈",
  subtitle:
    "从 OTA 风格的用户预订体验到商户、管理员审核后台，完成查询、详情、房型、订单、权限、内容审核和实时同步的全栈业务闭环。",
  metrics: [
    { value: "2 端", label: "用户端 + 管理端" },
    { value: "4 场景", label: "国内 / 海外 / 民宿 / 钟点房" },
    { value: "3 级权限", label: "超级管理员 / 管理员 / 商户" },
    { value: "6 集合", label: "MongoDB 文档模型" },
  ],
  links: [
    {
      label: "体验用户端",
      href: "https://hotel-booking-platform-two.vercel.app",
      note: "移动端打开",
    },
    {
      label: "体验管理端",
      href: "https://hotel-management-system-topaz-tau.vercel.app",
      note: "商户 / 管理员视角",
    },
    {
      label: "用户端源码",
      href: "https://github.com/gavin30333/Hotel_Booking_Platform",
      note: "Taro + React + Express",
    },
    {
      label: "管理端源码",
      href: "https://github.com/gavin30333/Hotel_Management_System",
      note: "Umi + Express + MongoDB",
    },
  ] satisfies HotelProjectLink[],
  overview: [
    "用户端围绕酒店查询、筛选、详情决策、房型选择、预订支付、收藏和订单管理展开，使用配置化 QueryCard 承载国内、海外、民宿和钟点房四种业务场景。",
    "管理端面向商户和管理员建立酒店信息全生命周期：商户录入、编辑、提交审核，管理员审核、驳回、上下线，并通过三级角色隔离数据范围与操作权限。",
    "后端采用 Express + TypeScript + MongoDB，围绕统一响应、JWT 鉴权、状态机校验、订单快照、嵌入式文档和多维索引组织核心业务。",
  ],
  responsibilities: [
    "负责整体技术选型、三层架构、构建打包、性能优化与业务架构梳理。",
    "负责用户端与管理端的数据库设计、RESTful API、前后端联调和主要页面开发。",
    "负责管理端酒店列表、CRUD、三级权限体系、状态机与审核流程。",
    "负责异常捕获、弱网重试、骨架屏、降级兜底与实时推送链路。",
  ],
  productScreens: [
    {
      id: "search",
      index: "01",
      title: "搜索与场景切换",
      tag: "C 端 · 查询入口",
      description:
        "以配置化 QueryCard 承载多业务场景，城市、日期、人数和快捷标签在同一查询入口内联动。",
      bullets: [
        "四种场景独立配置字段、标签与校验规则",
        "Zustand 保存跨页面查询条件并隔离场景状态",
        "城市、日历、房客选择器复用统一交互组件",
      ],
      image: "/images/projects/hotel/user-home.png",
      alt: "易宿酒店用户端首页与查询卡片",
      theme: "bg-[#0d277c]",
    },
    {
      id: "list",
      index: "02",
      title: "酒店列表与筛选",
      tag: "C 端 · 决策效率",
      description:
        "复用查询条件并叠加价格、星级、设施、排序和快捷标签，酒店卡片还原 OTA 平台的信息密度。",
      bullets: [
        "搜索条件与筛选状态跨页面保留",
        "虚拟列表降低长列表渲染与内存压力",
        "图片懒加载、分页查询和路由分包优化首屏",
      ],
      image: "/images/projects/hotel/user-list.png",
      alt: "易宿酒店列表页与筛选条件",
      theme: "bg-[#00a0e2]",
    },
    {
      id: "detail",
      index: "03",
      title: "酒店详情与房型决策",
      tag: "C 端 · 核心详情",
      description:
        "把图片、评分、设施、政策、日期价格、房型与周边信息组织成高密度但清晰的预订决策页。",
      bullets: [
        "图片轮播、设施标签和政策弹窗组成详情头部",
        "房型卡片支持展开早餐、价格和预订选项",
        "日期价格、房型条件与登录状态联动",
      ],
      image: "/images/projects/hotel/user-detail.png",
      alt: "易宿酒店详情页与酒店信息",
      theme: "bg-[#ad4422]",
    },
    {
      id: "booking",
      index: "04",
      title: "预订支付与订单闭环",
      tag: "C 端 · 转化链路",
      description:
        "补充业务闭环所需的预订页、特殊要求、优惠明细、模拟支付和成功反馈，订单保存关键信息快照。",
      bullets: [
        "住客信息、特殊要求与价格明细集中确认",
        "订单快照隔离酒店后续改价与房型变更",
        "支付成功后继续查看酒店或返回首页",
      ],
      image: "/images/projects/hotel/user-payment.png",
      alt: "易宿酒店预订与支付页面",
      theme: "bg-[#c65a34]",
    },
  ] satisfies HotelProductScreen[],
  citySelector: {
    title: "城市选择器：一套组件，三种浏览视图",
    description:
      "国内城市按字母索引，海外按地区分类，热搜页承接目的地与酒店榜单；顶部 Tab 支持吸顶切换，搜索支持和历史记录快速复用。",
    image: "/images/projects/hotel/user-city.png",
    alt: "易宿城市选择器国内、海外和热搜视图",
  },
  adminShowcase: {
    title: "B 端酒店运营与审核后台",
    description:
      "酒店信息被建模为可流转的业务对象：商户维护草稿并提交审核，管理员审核、驳回、上下线，超级管理员管理普通管理员账号。",
    image: "/images/projects/hotel/admin-dashboard.png",
    alt: "易宿酒店管理后台与酒店详情面板",
    editImage: "/images/projects/hotel/admin-edit.png",
    editAlt: "易宿酒店管理后台的多 Tab 编辑弹窗",
    roles: [
      ["超级管理员", "管理普通管理员、挂起或激活账号，拥有全平台权限"],
      ["管理员", "审核酒店、驳回原因、强制上下线和维护全量酒店"],
      ["商户", "仅维护自己创建的酒店，可编辑、下线、提交审核"],
    ],
    states: ["草稿", "待审核", "已上线", "已下线", "审核驳回"],
    features: [
      "酒店列表、搜索、状态筛选、星级筛选与详情查看",
      "基本信息、房型、周边、优惠、入住政策五大 Tab 编辑",
      "审核通过 / 驳回、驳回原因、二次确认与危险操作拦截",
      "酒店状态机同时约束后端流转和前端动态操作栏",
    ],
  },
  architecture: {
    layers: [
      {
        title: "客户端层",
        subtitle: "Taro + Umi",
        description: "用户端与管理端分离开发，Taro 支持 H5 与小程序端编译。",
      },
      {
        title: "服务层",
        subtitle: "Express + TypeScript",
        description: "CORS、JWT、参数解析、全局错误处理和公开 / 用户 / 酒店服务接口。",
      },
      {
        title: "数据层",
        subtitle: "MongoDB Cloud + Mongoose",
        description: "酒店、房型、优惠、周边、订单、用户等核心集合与嵌入式文档。",
      },
    ],
    apiGroups: [
      ["公开接口", "城市、热搜、酒店列表与详情"],
      ["用户接口", "登录注册、收藏、订单、评价与个人资料"],
      ["酒店服务接口", "酒店 CRUD、审核、上下线和管理员管理"],
    ],
    dataHighlights: [
      "酒店 / 房型 / 优惠采用嵌入式文档，减少多集合关联查询",
      "订单保存酒店名、房型名、原价、优惠和实付金额快照",
      "文本索引、状态索引、星级索引、2dsphere 与订单复合索引组合",
    ],
  },
  deepDives: [
    {
      id: "map",
      eyebrow: "MAP COMPONENT",
      title: "地图组件设计",
      status: "高德地图 · 逆地理编码 · POI",
      description:
        "MapContainer 封装地图脚本加载、实例创建、点击选点和卸载销毁；定位服务串联 IP 定位、GPS、逆地理编码与 POI 搜索，统一向查询卡片输出城市和坐标。",
      points: [
        "地图点击后通过 AMap.Geocoder 获取格式化地址",
        "中心点、缩放级别和回调由上层业务传入，组件保持可复用",
        "加载、错误和销毁生命周期显式处理，避免重复初始化",
        "酒店文档预留 GeoJSON Point，坐标可直接进入空间检索",
      ],
      codeTitle: "hotel.location",
      codeLines: ['type: "Point"', "coordinates: [lng, lat]"],
      accent: "bg-[#0d277c]",
    },
    {
      id: "geo-index",
      eyebrow: "MONGODB GEO",
      title: "MongoDB 2dsphere 空间索引",
      status: "数据模型已落地 · 查询可演进",
      description:
        "酒店位置使用 GeoJSON Point 存储并建立 2dsphere 索引，为“附近酒店”、地图视野内检索和距离排序提供数据基础；查询层可由当前地址正则检索继续演进为 $near / $geoWithin。",
      points: [
        "2dsphere 支持球面距离与地理范围查询",
        "地理位置与状态、星级、设施等过滤条件组合",
        "分页 + 距离排序避免一次性返回大量酒店",
        "经纬度统一由地图选点与逆地理编码写入，减少多来源偏差",
      ],
      codeTitle: "index strategy",
      codeLines: ['hotelSchema.index({ location: "2dsphere" })', "location: { type: \"Point\", coordinates: [lng, lat] }"],
      accent: "bg-[#00a0e2]",
    },
    {
      id: "realtime",
      eyebrow: "REALTIME PUSH",
      title: "Pusher WebSocket 长连接",
      status: "频道订阅 · 事件分发 · 断线重连",
      description:
        "双端通过 Pusher WebSocket 长连接接收价格、库存、订单状态和系统通知；SDK 管理连接生命周期与断线重连，业务侧按酒店、用户和系统频道拆分事件。",
      points: [
        "价格与库存变更推送到酒店相关频道",
        "订单状态按用户频道隔离，避免跨用户串消息",
        "连接异常时保留低频查询兜底与缓存失效策略",
        "状态变更优先于普通信息更新，保证下线酒店及时停止预订",
      ],
      codeTitle: "channel / event",
      codeLines: ['channel: "hotel-prices"', 'event: "price-update"'],
      accent: "bg-[#ad4422]",
    },
  ] satisfies HotelDeepDive[],
  outcomes: [
    ["4 种场景", "配置化查询卡片复用同一套表单与状态结构"],
    ["5 种状态", "酒店状态机约束审核与上下线流转"],
    ["3 级角色", "路由级、接口级、数据级三层权限隔离"],
    ["实时同步", "Pusher WebSocket 频道 + 缓存失效策略"],
  ],
  lessons: [
    "复杂业务页面先拆数据契约和状态归属，再决定组件边界，避免场景切换时状态污染。",
    "状态机不只属于前端按钮，后端必须拒绝非法流转，前端操作栏只负责表达合法动作。",
    "地图、空间索引和实时推送都应该围绕同一个酒店数据契约设计，而不是各自维护一套地址与状态。",
  ],
} as const
