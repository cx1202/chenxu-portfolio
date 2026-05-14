export const profile = {
  name: "陈旭",
  title: "Java 后端研发 / 数据平台研发",
  subtitle: "北京邮电大学 26 届硕士 · 通信工程 · 视频行为识别方向",
  location: "内蒙古包头",
  email: "1473388255@qq.com",
  phone: "14747251202",
  summary:
    "我关注高并发、分布式系统和数据平台工程落地，具备从业务问题拆解、服务端实现、性能对比到监控看板建设的完整实践经验。实习中参与腾讯 PCG 大数据平台查询链路和提效工作，也独立完成过 PHP 到 Java 的接口重构与复杂业务模块开发。",
  highlights: [
    { value: "95%", label: "异步队列系统可用性" },
    { value: "20%", label: "查询响应速度提升" },
    { value: "50%", label: "重构接口响应提升" },
  ],
};

export const experiences = [
  {
    company: "腾讯 · PCG 大数据平台部",
    role: "分析平台中心 查询研发组实习生",
    period: "2025.06 - 至今",
    tags: ["DataTalk", "Tomorrow", "Redis", "StarRocks"],
    points: [
      "设计并实现基于 Redis ZSET + Streams 的分布式归因分析异步队列系统，采用 CompletableFuture + 线程池支持优先级调度和智能 Fallback，将系统可用性从 85% 提升至 95%。",
      "测试对比分布式计算框架 Ray 与 Pandas 的性能差异，为 Tomorrow 性能提升提供理论支持。",
      "协助查询引擎从 Presto 迁移至 StarRocks，对比查询结果、梳理 SQL 语法差异并修正，在查询响应速度提升 20% 的前提下保证正确率达到 90%。",
      "设计基于 SQL 的 StarRocks 集群监控数据看板和 Tomorrow 查询超时详情看板，实现多集群统一管理、一键监控跳转和超时信息多维展示。",
    ],
  },
  {
    company: "罗高仕科技",
    role: "技术研发部 Java 实习生",
    period: "2024.11 - 2025.04",
    tags: ["DDD", "COLA", "Dubbo", "MyBatis-Plus"],
    points: [
      "参与基于 DDD 架构和 COLA 框架的招聘软件项目开发，完成多个关键模块的开发与优化。",
      "使用正则表达式预处理大模型生成长文本，结合 Dubbo 远程接口和枚举匹配完成关键信息解析与结构化输出。",
      "使用 EasyExcel 和 Java Stream API 实现发票订单数据导出，通过哈希映射设计订单 - 发票类目关联结构。",
      "独立承担结算单列表查询接口从 PHP 到 Java 的重构，使用 MyBatis-Plus LambdaQueryWrapper 优化查询逻辑，接口响应速度提升 50%。",
    ],
  },
];

export const projects = [
  {
    name: "家乐帮",
    period: "2024.08 - 2024.10",
    role: "项目负责人",
    stack: ["SpringCloud", "Redis", "RabbitMQ", "Elasticsearch", "xxl-job", "Redisson"],
    description:
      "面向家政服务场景的 O2O 平台，覆盖运营端服务上架、用户抢券下单支付、服务人员与家政公司抢单、服务过程跟踪管理等完整业务链路。",
    points: [
      "通过 OpenFeign 跨模块调用微信 API 实现小程序认证登录，并调用高德 API 完成定位获取。",
      "使用 Spring Cache 治理首页缓存，处理缓存穿透、击穿、雪崩问题；通过 Canal + MQ 将数据同步至 ES 支持首页搜索。",
      "使用 Redis 缓存活动数据，结合 Redis + Lua 脚本解决超卖问题，并通过线程池 + Redisson 分布式锁将抢券结果同步至 MySQL。",
    ],
  },
];

export const skills = [
  {
    group: "Java 基础",
    items: ["JVM 内存管理", "垃圾回收", "并发编程", "线程池", "ThreadLocal"],
  },
  {
    group: "后端框架",
    items: ["Spring", "SpringBoot", "SpringMVC", "MyBatis-Plus", "COLA"],
  },
  {
    group: "数据库 / 缓存",
    items: ["MySQL 索引", "Redis", "分布式锁", "缓存击穿", "缓存穿透", "缓存雪崩"],
  },
  {
    group: "分布式 / 中间件",
    items: ["SpringCloud", "RabbitMQ", "OpenFeign", "Dubbo", "StarRocks"],
  },
  {
    group: "工程工具",
    items: ["Maven", "Git", "IDEA", "Docker", "EasyExcel", "Nacos"],
  },
  {
    group: "英语",
    items: ["CET-4 517", "CET-6 429", "英文读写"],
  },
];

export const education = [
  {
    school: "北京邮电大学",
    degree: "通信工程 · 硕士",
    period: "2023.09 - 至今",
    detail: "研究方向：视频行为识别",
  },
  {
    school: "西安邮电大学",
    degree: "通信工程 · 学士",
    period: "2019.09 - 2023.07",
    detail: "GPA 3.8/4.0，两次国家奖学金，多次获评“三好学生”",
  },
];
