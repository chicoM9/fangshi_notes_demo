import type { User, Folder, Note, Tag, Question, UserProfile, UserInsight } from '../types'

export const mockUser: User = {
  id: 'user-1',
  name: 'Demo用户',
  avatar: '📝',
  tags: ['计算机科学', '数据结构', '算法', '机器学习', '英语'],
  stage: '大学',
}

export const mockFolders: Folder[] = [
  { id: 'folder-1', name: '数据结构笔记', noteCount: 12, updatedAt: '2026-04-29T10:30:00Z' },
  { id: 'folder-2', name: '算法导论', noteCount: 8, updatedAt: '2026-04-28T15:20:00Z' },
  { id: 'folder-3', name: '机器学习基础', noteCount: 6, updatedAt: '2026-04-27T09:00:00Z' },
  { id: 'folder-4', name: '英语词汇积累', noteCount: 20, updatedAt: '2026-04-29T08:00:00Z' },
  { id: 'folder-5', name: '操作系统', noteCount: 4, updatedAt: '2026-04-25T14:00:00Z' },
  { id: 'folder-6', name: '计算机网络', noteCount: 7, updatedAt: '2026-04-20T11:30:00Z' },
  { id: 'folder-7', name: '线性代数', noteCount: 5, updatedAt: '2026-04-18T16:45:00Z' },
]

export const mockNotes: Note[] = [
  {
    id: 'note-1',
    folderId: 'folder-1',
    title: '链表的基本操作',
    summary: '单向链表、双向链表的增删改查实现',
    content: `# 链表的基本操作

## 单向链表

单向链表是数据结构中最基础的链式结构。每个节点包含数据和指向下一个节点的指针。

### 节点定义

节点是链表的基本单元，包含数据域和指针域。

### 基本操作

1. **插入**：在指定位置插入新节点
2. **删除**：删除指定位置的节点
3. **查找**：遍历链表查找目标值
4. **反转**：将链表方向反转

### 时间复杂度分析

- 查找：O(n)
- 插入/删除：O(1)（已知位置）

## 双向链表

双向链表每个节点有两个指针，分别指向前驱和后继节点。

### 优势

- 可以双向遍历
- 删除节点时不需要找到前驱

## 循环链表

尾节点指向头节点形成环。`,
    tags: ['数据结构', '链表'],
    updatedAt: '2026-04-29T09:00:00Z',
    createdAt: '2026-04-20T10:00:00Z',
    isParsed: true,
  },
  {
    id: 'note-2',
    folderId: 'folder-1',
    title: '栈与队列',
    summary: '栈的LIFO特性与队列的FIFO特性对比',
    content: `# 栈与队列

## 栈 Stack

栈是一种后进先出（LIFO）的数据结构。

### 基本操作

- push：入栈
- pop：出栈
- peek：查看栈顶
- isEmpty：判空

### 应用场景

1. 函数调用栈
2. 括号匹配
3. 表达式求值
4. 撤销操作

## 队列 Queue

队列是一种先进先出（FIFO）的数据结构。

### 基本操作

- enqueue：入队
- dequeue：出队
- front：查看队首
- isEmpty：判空

### 应用场景

1. 任务调度
2. BFS 广度优先搜索
3. 消息队列
4. 打印队列

## 双端队列 Deque

两端都可以进行插入和删除操作。`,
    tags: ['数据结构', '栈', '队列'],
    updatedAt: '2026-04-28T14:00:00Z',
    createdAt: '2026-04-19T08:00:00Z',
    isParsed: true,
  },
  {
    id: 'note-3',
    folderId: 'folder-2',
    title: '排序算法总结',
    summary: '快速排序、归并排序、堆排序的原理与对比',
    content: `# 排序算法总结

## 快速排序 Quick Sort

分治思想：选取基准值，将数组分为两部分。

- 时间复杂度：平均 O(n log n)，最坏 O(n²)
- 空间复杂度：O(log n)
- 不稳定排序

## 归并排序 Merge Sort

将数组递归二分，然后合并有序子数组。

- 时间复杂度：O(n log n)
- 空间复杂度：O(n)
- 稳定排序

## 堆排序 Heap Sort

利用最大堆/最小堆进行排序。

- 时间复杂度：O(n log n)
- 空间复杂度：O(1)
- 不稳定排序

## 对比总结

| 算法 | 平均时间 | 最坏时间 | 空间 | 稳定 |
|------|---------|---------|------|------|
| 快速 | n log n | n² | log n | 否 |
| 归并 | n log n | n log n | n | 是 |
| 堆   | n log n | n log n | 1 | 否 |`,
    tags: ['算法', '排序'],
    updatedAt: '2026-04-27T11:00:00Z',
    createdAt: '2026-04-15T09:00:00Z',
    isParsed: false,
  },
  {
    id: 'note-4',
    folderId: 'folder-3',
    title: '线性回归推导',
    summary: '从最小二乘法到梯度下降的完整推导过程',
    content: `# 线性回归推导

## 问题定义

给定训练数据 $\\{(x_i, y_i)\\}_{i=1}^n$，寻找线性函数 $f(x) = wx + b$ 使得预测值与真实值的误差最小。

## 最小二乘法

目标函数：最小化残差平方和

$$J(w,b) = \\frac{1}{2n}\\sum_{i=1}^n (wx_i + b - y_i)^2$$

## 梯度下降

通过迭代更新参数来最小化损失函数：

$$w := w - \\alpha \\frac{\\partial J}{\\partial w}$$

$$b := b - \\alpha \\frac{\\partial J}{\\partial b}$$

其中 $\\alpha$ 是学习率。

## 正则化

- L1 正则化（Lasso）：特征选择
- L2 正则化（Ridge）：防止过拟合`,
    tags: ['机器学习', '回归'],
    updatedAt: '2026-04-26T16:30:00Z',
    createdAt: '2026-04-14T10:00:00Z',
    isParsed: true,
  },
  {
    id: 'note-5',
    folderId: 'folder-3',
    title: '决策树与随机森林',
    summary: '信息增益、基尼指数、集成学习基础',
    content: `# 决策树与随机森林

## 决策树

决策树是一种树形结构的分类/回归模型。

### 划分准则

- **信息增益**：基于熵的减少量
- **增益率**：对信息增益进行归一化
- **基尼指数**：衡量数据集的纯度

### 剪枝策略

- 预剪枝：提前停止树的生长
- 后剪枝：先生成完整树再剪枝

## 随机森林

集成多个决策树的 Bagging 方法。

### 随机性来源

1. 样本随机：Bootstrap 采样
2. 特征随机：随机选取特征子集

### 优点

- 抗过拟合能力强
- 可以处理高维数据
- 能评估特征重要性`,
    tags: ['机器学习', '决策树'],
    updatedAt: '2026-04-25T09:00:00Z',
    createdAt: '2026-04-13T14:00:00Z',
    isParsed: false,
  },
  {
    id: 'note-6',
    folderId: 'folder-4',
    title: '学术写作常用句式',
    summary: '论文写作中常用的表达方式和过渡词',
    content: `# 学术写作常用句式

## 引言部分

- This paper aims to investigate...
- Recent studies have shown that...
- There is a growing interest in...

## 方法部分

- The experiment was conducted using...
- Data were collected from...
- Participants were randomly assigned to...

## 结果部分

- The results indicate that...
- A significant difference was observed between...
- As shown in Figure 1...

## 讨论部分

- These findings suggest that...
- One possible explanation is...
- Further research is needed to...

## 过渡词

- Furthermore / Moreover / In addition
- However / Nevertheless / On the other hand
- Therefore / Consequently / As a result`,
    tags: ['英语', '写作'],
    updatedAt: '2026-04-28T08:00:00Z',
    createdAt: '2026-04-10T09:00:00Z',
    isParsed: false,
  },
  {
    id: 'note-7',
    folderId: 'folder-1',
    title: '二叉树遍历',
    summary: '前序、中序、后序、层序遍历的递归与非递归实现',
    content: `# 二叉树遍历

## 前序遍历

根 -> 左 -> 右

### 递归实现
访问根节点，递归遍历左子树，递归遍历右子树。

### 非递归实现
使用栈模拟递归过程。

## 中序遍历

左 -> 根 -> 右

## 后序遍历

左 -> 右 -> 根

## 层序遍历

使用队列，逐层访问节点。`,
    tags: ['数据结构', '二叉树'],
    updatedAt: '2026-04-27T10:00:00Z',
    createdAt: '2026-04-18T11:00:00Z',
    isParsed: true,
  },
]

export const mockTags: Tag[] = [
  { id: 'tag-1', name: '数据结构', count: 8 },
  { id: 'tag-2', name: '算法', count: 6 },
  { id: 'tag-3', name: '机器学习', count: 5 },
  { id: 'tag-4', name: '链表', count: 3 },
  { id: 'tag-5', name: '栈', count: 2 },
  { id: 'tag-6', name: '队列', count: 2 },
  { id: 'tag-7', name: '排序', count: 4 },
  { id: 'tag-8', name: '二叉树', count: 3 },
  { id: 'tag-9', name: '回归', count: 2 },
  { id: 'tag-10', name: '决策树', count: 2 },
  { id: 'tag-11', name: '英语', count: 3 },
  { id: 'tag-12', name: '写作', count: 2 },
]

export const mockQuestions: Question[] = [
  {
    id: 'q-1',
    title: '单链表反转',
    stem: '给定一个单链表，请设计一个算法将其反转。要求：\n1. 分别用迭代法和递归法实现\n2. 分析两种方法的时间和空间复杂度\n3. 给出测试用例',
    tags: ['数据结构', '链表', '算法'],
    difficulty: '基础',
    source: '数据结构-链表',
    answer: '迭代法：使用三个指针 prev, curr, next 遍历链表，逐个反转节点的 next 指向。\n递归法：先反转后续节点，再将当前节点的 next 指向反转。',
    analysis: '核心思路：\n\n**迭代法**：\n- 初始化 prev = null, curr = head\n- 每次循环记录 next = curr.next，然后将 curr.next 指向 prev\n- 移动 prev = curr, curr = next\n- 时间复杂度 O(n)，空间复杂度 O(1)\n\n**递归法**：\n- 递归到链表末尾，从后往前反转\n- 时间复杂度 O(n)，空间复杂度 O(n)（递归栈）\n\n**易错点**：\n1. 处理空链表和单节点链表\n2. 递归时注意栈溢出风险',
    createdAt: '2026-04-20T10:00:00Z',
      type: '简答题',


  },
  {
    id: 'q-2',
    title: '括号匹配检查',
    stem: '给定一个只包含 "(", ")", "{", "}", "[", "]" 的字符串，判断字符串是否有效。\n\n有效条件：\n1. 左括号必须用相同类型的右括号闭合\n2. 左括号必须以正确的顺序闭合\n3. 每个右括号都有一个对应的相同类型的左括号',
    tags: ['数据结构', '栈', '算法'],
    difficulty: '基础',
    source: '数据结构-栈与队列',
    answer: '使用栈：遍历字符串，遇到左括号入栈，遇到右括号检查栈顶是否匹配。',
    analysis: '**解题思路**：\n\n利用栈的 LIFO 特性。遍历字符串：\n- 遇到左括号 ( { [ → 入栈\n- 遇到右括号 ) } ] → 检查栈顶是否为对应的左括号\n  - 匹配：栈顶弹出\n  - 不匹配或栈空：返回 false\n- 遍历结束后检查栈是否为空\n\n**时间复杂度**：O(n)\n**空间复杂度**：O(n)',
    createdAt: '2026-04-21T14:00:00Z',
      type: '填空题',


  },
  {
    id: 'q-3',
    title: '快速排序实现',
    stem: '实现快速排序算法，对整数数组进行升序排序。\n\n要求：\n1. 使用分治思想\n2. 实现原地排序（in-place）\n3. 分析平均和最坏时间复杂度',
    tags: ['算法', '排序'],
    difficulty: '中等',
    source: '算法导论',
    answer: '选取基准值（pivot），将数组分为小于和大于基准值的两部分，递归排序。',
    analysis: '**快速排序原理**：\n\n1. 选择基准值（通常选第一个或最后一个元素）\n2. 分区操作：将小于基准的放左边，大于的放右边\n3. 递归对左右子数组排序\n\n**时间复杂度**：\n- 平均：O(n log n)\n- 最坏：O(n²)（已排序数组且选择首尾为基准）\n\n**优化**：随机选择基准、三数取中法',
    createdAt: '2026-04-22T09:00:00Z',
      type: '简答题',


  },
  {
    id: 'q-4',
    title: '二叉树的层序遍历',
    stem: '给定一个二叉树，返回其节点值的层序遍历结果。\n\n例如：\n    3\n   / \\\n  9  20\n     /  \\\n    15   7\n\n返回：[[3], [9,20], [15,7]]',
    tags: ['数据结构', '二叉树', '算法'],
    difficulty: '中等',
    source: '数据结构笔记',
    answer: '使用队列进行广度优先搜索（BFS），按层处理节点。',
    analysis: '**解题思路**：\n\n1. 使用队列存储每层节点\n2. 每次处理一层，记录当前层的节点值\n3. 将下一层的子节点加入队列\n4. 重复直到队列为空\n\n**时间复杂度**：O(n)\n**空间复杂度**：O(n)',
    createdAt: '2026-04-23T11:00:00Z',
      type: '简答题',


  },
  {
    id: 'q-5',
    title: '线性回归梯度下降',
    stem: '使用梯度下降法实现一元线性回归。\n\n给定数据点 (x_i, y_i)，请：\n1. 推导损失函数对参数 w 和 b 的梯度\n2. 写出参数更新公式\n3. 说明学习率对训练的影响',
    tags: ['机器学习', '回归'],
    difficulty: '中等',
    source: '机器学习基础',
    answer: '损失函数 MSE，梯度为 ∂J/∂w = (1/n)Σ(wx_i+b-y_i)x_i，∂J/∂b = (1/n)Σ(wx_i+b-y_i)',
    analysis: '**梯度下降推导**：\n\n损失函数：J(w,b) = (1/2n) Σ(wx_i + b - y_i)²\n\n梯度：\n- ∂J/∂w = (1/n) Σ(wx_i + b - y_i) · x_i\n- ∂J/∂b = (1/n) Σ(wx_i + b - y_i)\n\n**更新公式**：\n- w := w - α · ∂J/∂w\n- b := b - α · ∂J/∂b\n\n**学习率 α 的影响**：\n- 过大：可能震荡不收敛\n- 过小：收敛速度慢\n- 建议使用学习率衰减或自适应方法',
    createdAt: '2026-04-24T16:00:00Z',
      type: '单选题',


  },
  {
    id: 'q-6',
    title: '决策树信息增益',
    stem: '解释决策树中信息增益的概念和计算方法。\n\n给定一个二分类数据集，请：\n1. 写出信息熵的计算公式\n2. 解释信息增益的定义\n3. 说明为什么要使用信息增益选择划分属性',
    tags: ['机器学习', '决策树'],
    difficulty: '提高',
    source: '机器学习基础',
    answer: '信息增益 = 父节点熵 - 子节点加权平均熵。选择信息增益最大的属性划分。',
    analysis: '**信息熵**：\nH(X) = -Σ p(x) · log₂p(x)\n熵越大，不确定性越大\n\n**信息增益**：\nGain(D, A) = H(D) - Σᵥ (|Dᵥ|/|D|) · H(Dᵥ)\n\n**为什么用信息增益**：\n- 选择能最大程度降低不确定性的属性\n- 偏向选择取值较多的属性（可用增益率改进 → C4.5）',
    createdAt: '2026-04-25T09:00:00Z',
      type: '填空题',


  },
  {
    id: 'q-7',
    title: '操作系统死锁条件',
    stem: '简述死锁的四个必要条件，并说明如何预防死锁。\n\n要求：\n1. 列出四个必要条件\n2. 针对每个条件说明预防方法\n3. 简述银行家算法的基本原理',
    tags: ['操作系统'],
    difficulty: '中等',
    source: '操作系统笔记',
    answer: '四个必要条件：互斥、占有并等待、不可剥夺、循环等待。',
    analysis: '**四个必要条件**：\n1. 互斥：资源只能被一个进程占用\n2. 占有并等待：进程占有资源的同时等待其他资源\n3. 不可剥夺：已分配的资源不能被强制剥夺\n4. 循环等待：多个进程形成循环等待链\n\n**预防方法**：\n- 破坏互斥：使用共享资源（并非都可行）\n- 破坏占有并等待：一次性分配所有资源\n- 破坏不可剥夺：允许资源剥夺\n- 破坏循环等待：资源有序分配\n\n**银行家算法**：通过安全性检查避免进入不安全状态',
    createdAt: '2026-04-26T14:00:00Z',
      type: '简答题',


  },
  {
    id: 'q-8',
    title: 'TCP三次握手',
    stem: '解释 TCP 三次握手的过程，以及为什么是三次而不是两次或四次。\n\n要求：\n1. 详细描述每一步发送的报文段\n2. 说明 SYN、ACK、seq 等字段的变化\n3. 分析为什么两次握手不可靠',
    tags: ['计算机网络'],
    difficulty: '基础',
    source: '计算机网络笔记',
    answer: '1. 客户端发送 SYN=1, seq=x\n2. 服务端回复 SYN=1, ACK=1, seq=y, ack=x+1\n3. 客户端发送 ACK=1, seq=x+1, ack=y+1',
    analysis: '**三次握手过程**：\n\n1. 客户端 → 服务端：SYN (seq=x)\n2. 服务端 → 客户端：SYN+ACK (seq=y, ack=x+1)\n3. 客户端 → 服务端：ACK (seq=x+1, ack=y+1)\n\n**为什么是三次**：\n- 防止已失效的连接请求到达服务器\n- 两次握手无法防止客户端发送的已失效 SYN 报文建立连接\n- 第三次握手告知服务端客户端已收到确认',
    createdAt: '2026-04-27T10:00:00Z',
      type: '单选题',


  },
]

export const mockProfiles: UserProfile[] = [
  {
    id: 'profile-course',
    name: '课程学习',
    stage: '大学 · 计算机科学',
    description: '数据结构、算法、操作系统',
    tags: ['数据结构', '算法', '操作系统'],
    focus: '本周重点：二叉树遍历与动态规划',
    stats: { mastery: 72, activity: 64, reviewCount: 6 },
    studyPreference: '先看总结，再做题巩固',
  },
  {
    id: 'profile-exam',
    name: '考试冲刺',
    stage: '考研 / 升学备考',
    description: '线性代数、英语、政治',
    tags: ['线性代数', '英语', '考研数学'],
    focus: '距离考试还有 45 天',
    stats: { mastery: 58, activity: 82, reviewCount: 12 },
    studyPreference: '通过题目巩固，AI 提炼重点',
  },
  {
    id: 'profile-english',
    name: '英语提升',
    stage: '自主学习',
    description: '词汇、阅读、写作',
    tags: ['英语', '写作', '词汇'],
    focus: '本周计划：完成 3 篇学术写作练习',
    stats: { mastery: 45, activity: 70, reviewCount: 8 },
    studyPreference: '按章节学习，AI 辅助解析',
  },
  {
    id: 'profile-algo',
    name: '算法训练',
    stage: '职业考试 · 面试准备',
    description: 'LeetCode 刷题、系统设计',
    tags: ['算法', '数据结构', '面试'],
    focus: '已刷 120 题，目标 200 题',
    stats: { mastery: 68, activity: 90, reviewCount: 15 },
    studyPreference: '通过题目巩固，按标签检索',
  },
  {
    id: 'profile-project',
    name: '项目资料',
    stage: '自主学习',
    description: '论文、项目文档、技术方案',
    tags: ['论文', '系统设计', '代码'],
    focus: '正在整理机器学习项目文档',
    stats: { mastery: 60, activity: 45, reviewCount: 3 },
    studyPreference: '自己整理为主，AI 辅助总结',
  },
]

export const mockInsight: UserInsight = {
  weaknessItems: [
    { id: 'w1', name: '链表指针操作', level: 35, category: '数据结构', description: '反转链表、环检测等操作不够熟练' },
    { id: 'w2', name: '二叉树递归', level: 42, category: '数据结构', description: '递归遍历与分治思路需要加强' },
    { id: 'w3', name: '英语长难句', level: 30, category: '英语', description: '复合从句理解能力偏弱' },
    { id: 'w4', name: '线性代数证明', level: 28, category: '数学', description: '矩阵变换与特征值推导' },
  ],
  metrics: [
    { id: 'm1', name: '掌握度', value: 62, maxValue: 100, color: 'mint' },
    { id: 'm2', name: '复习频率', value: 58, maxValue: 100, color: 'blue' },
    { id: 'm3', name: '做题活跃度', value: 76, maxValue: 100, color: 'coral' },
    { id: 'm4', name: '笔记完整度', value: 70, maxValue: 100, color: 'yellow' },
    { id: 'm5', name: '标签管理质量', value: 55, maxValue: 100, color: 'pink' },
    { id: 'm6', name: 'AI 辅助依赖度', value: 43, maxValue: 100, color: 'mint' },
  ],
  aiHabits: [
    { id: 'h1', name: 'AI 总结', usage: 80, description: '常用 AI 生成笔记摘要' },
    { id: 'h2', name: 'AI 解析', usage: 65, description: '常使用 AI 分析笔记内容' },
    { id: 'h3', name: '搜题', usage: 45, description: '偶尔通过标签搜索题目' },
    { id: 'h4', name: '标签生成', usage: 30, description: '较少使用自动标签功能' },
  ],
  recommendations: [
    '建议本周优先补链表反转和二叉树遍历',
    '你更适合先看结构化总结，再做 3-5 道题巩固',
    '尝试使用 AI 解析功能来深化对复杂概念的理解',
    '每周整理一次笔记标签，提升检索效率',
  ],
}
