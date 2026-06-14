const prompts = [
  { category: '学习', title: '解释陌生概念', text: '请帮我理解“[概念名称]”。\n1. 先用一句话给出最简单的定义\n2. 用一个生活类比解释\n3. 告诉我它在哪些场景重要\n4. 指出初学者最容易误解的地方\n我的背景：[知识背景]' },
  { category: '学习', title: '循序学习数学', text: '我需要学习“[数学知识点]”。\n第一步：用最简单的语言解释概念\n第二步：给一个最简单的例题并逐步解答\n第三步：给我一道练习题，先不要给答案\n等我做完后再帮我检查。\n我的水平：[当前水平]' },
  { category: '学习', title: '检查解题过程', text: '题目：[题目]\n我的解题过程：[步骤]\n我的答案：[答案]\n请告诉我答案是否正确；如果有错，指出从哪一步开始。不要直接给答案，先提示思路问题，让我再试一次。' },
  { category: '文件', title: '总结一份 PDF', text: '我上传了一份文件，请：\n1. 用 3 句话概括核心内容\n2. 列出 5 个最重要的观点\n3. 解释最多 5 个专业词汇\n4. 告诉我如果只有 5 分钟，最应该读哪个部分\n请用中文回答。' },
  { category: '文件', title: '分析一篇长文', text: '请分析这篇长文：\n1. 用一句话找出核心论点\n2. 找出 3 个主要论据\n3. 指出逻辑弱点或争议\n4. 分别给出支持与反对结论的理由各 2 条' },
  { category: '写作', title: '写一篇文章', text: '主题：[主题]\n字数：[字数]\n读者：[读者群]\n目的：[说服/介绍/教学]\n语气：[正式/轻松/克制]\n必须包含：[关键内容]\n不要写：[禁区]\n写完后说明你选择了哪个切入角度，以及为什么。' },
  { category: '写作', title: '修改我的文章', text: '请改进以下文章：[粘贴文章]\n要求：保留我的声音；指出逻辑不清处；改进不流畅的句子；删除重复与废话。每处重要修改请说明“原文 → 修改 → 原因”。' },
  { category: '编程', title: '编写一个程序', text: '请用 [语言] 写一个程序。\n功能：[详细描述]\n输入：[输入形式]\n输出：[预期输出]\n特别要求：[注释/错误处理/依赖限制]\n我的水平：[水平]\n请先解释实现思路，再给完整代码。' },
  { category: '编程', title: '定位代码错误', text: '编程语言：[语言]\n完整报错：[报错信息]\n相关代码：[代码]\n已尝试：[方法]\n请说明错误的根本原因、给出修复方案，并解释下次如何避免。' },
  { category: '编程', title: '生成一个网页', text: '请用 HTML + CSS（不用框架）制作网页。\n功能：[页面功能]\n必须包含：[内容模块]\n设计风格：[风格]\n特别要求：响应式、语义化、可访问。\n请生成完整文件并在 Artifacts 中预览。' },
  { category: '研究', title: '完成研究报告', text: '请做一份关于“[主题]”的研究报告。\n目的：[决策/入门了解]\n深度：[深度]\n重点：[关注方向]\n字数：[字数]\n无法确认的信息请明确说明；关键数据标注来源类型；最后给出 3 个后续研究方向。' },
  { category: '学习', title: '制定学习计划', text: '我想学：[目标]\n当前水平：[基础]\n具体目标：[成果]\n可用时间：[每天/总周期]\n限制：[条件]\n请给出分阶段路线、每阶段任务、验收标准与免费资源。' },
  { category: '研究', title: '规划今日额度', text: '我是 Claude Pro 用户，今天要完成：[任务列表]\n请判断哪些任务用 Opus、哪些用 Sonnet、哪些用 Haiku，并给出任务顺序和减少 Token 消耗的方法。' },
  { category: '写作', title: '先问清楚再回答', text: '我需要你帮助：[任务]\n开始前，请先问我最多 3 个最重要的澄清问题。确认完全理解需求后再回答；如果信息已经充分，可以直接开始。' },
  { category: '写作', title: '用极简风格回答', text: '问题：[问题]\n回答要求：直接给结论；不要介绍背景或重复问题；不要用套话开头；每个要点最多 2 句话；能用短句就不用长句。' }
];

const myths = [
  ['会员越贵，模型越聪明', 'Max 与 Pro 使用同一批模型。更高价格主要换来更多额度，不是更高智力。'],
  ['Max 就是无限使用', 'Max 仍有额度限制，只是大约是 Pro 的 5 倍或 20 倍。'],
  ['Sonnet 是一个独立 App', 'Sonnet 是 Claude 模型家族里的一个档位，在 claude.ai 内切换。'],
  ['Projects 就等于完整记忆', 'Projects 保存指令与文件，但不同对话不会自动共享所有聊天内容。'],
  ['一个聊天可以无限聊下去', '对话越长，成本越高，也可能超出上下文。任务结束后应新建聊天。'],
  ['上传一次文件就会永久记住', '普通对话中的文件只在该对话有效。长期资料应该放进 Project。'],
  ['AI 搜索的结果一定准确', '搜索仍可能被误读或遗漏。重要信息必须回到原始来源核实。'],
  ['Claude 可以替代所有搜索引擎', 'Claude 擅长解释和整合，检索最新事实仍应配合专业搜索工具。'],
  ['最新模型适合所有任务', '简单任务用 Haiku 往往更快；模型应按任务难度选择。'],
  ['回答越长，质量越高', '价值来自准确与清楚，不来自篇幅。可以明确要求简洁与直接。'],
  ['Free 版足够完成重度工作', 'Free 更适合尝鲜。高频文件、写作和研究通常需要 Pro 的额度。'],
  ['Claude 能自动理解言外之意', '它只拥有你写下的背景。目的、读者和格式越明确，结果越好。'],
  ['Artifacts 网页可以直接上线', 'Artifacts 是预览环境，正式发布仍需 GitHub Pages、Netlify 等托管。'],
  ['Claude 默认会记住你', '跨对话记忆有限。重要背景应写进 Project Instructions。'],
  ['生成的代码可以不测试直接用', '代码是高质量起点，不是完成验收的产品；必须在真实环境运行测试。'],
  ['中文提问一定不如英文', '提问质量比语言选择更重要。清楚的中文同样能获得高质量回答。'],
  ['Claude 不会犯事实错误', '它会产生看似合理的错误。时间、人名与数据都应核实。'],
  ['对话里说过的话会一直记得', '早期内容可能随上下文增长而离开窗口。关键约定要重新提供。'],
  ['Deep Research 等于学术论文', '它适合快速建立全貌，但不能替代同行评审论文与原始证据。'],
  ['Claude 同意我，就代表我是对的', '模型可能顺着错误前提回答。主动要求它反驳与检查你的假设。']
];

const days = {
  1: ['先感受 Claude 的边界', '新建一段对话，让它用最简单的方式解释：它擅长什么、不擅长什么，以及你怎样提问能得到更好的回答。', '你能用自己的话，向别人解释 Claude 能做什么。'],
  2: ['把模糊需求写清楚', '比较“帮我写文章”和一段包含主题、读者、字数、语气与目标的提示词，观察输出差异。', '你能明显感受到，具体提问带来的质量提升。'],
  3: ['让复杂文件变得可读', '上传一份 PDF，让 Claude 用三句话总结、解释术语，并告诉你五分钟内最值得读的部分。', '你能把一份难懂的文件转化成可理解的笔记。'],
  4: ['建立第一个长期空间', '创建 Project，写入你的身份、目标、回答偏好，再放入一份需要长期使用的资料。', '新对话开始时，你不再需要重复介绍背景。'],
  5: ['让回答成为成品', '请 Claude 制作一张可以预览的 HTML 个人介绍卡片，并通过对话继续修改颜色与内容。', '你理解聊天回复和可迭代 Artifact 的区别。'],
  6: ['听见模型之间的差异', '让 Haiku 与 Sonnet 回答同一个问题，比较速度、层次与额度消耗。', '你知道什么时候该快，什么时候值得更深。'],
  7: ['把零散动作连成流程', '根据你的主要用途，请 Claude 设计每日顺序、Project 分工与三个长期提示词模板。', '你已经拥有一套属于自己的使用习惯。']
};

const promptGrid = document.querySelector('#prompt-grid');
const searchInput = document.querySelector('#prompt-search');
const emptyState = document.querySelector('#empty-state');
let activeFilter = 'all';

function renderPrompts() {
  const keyword = searchInput.value.trim().toLowerCase();
  const visible = prompts.filter(item => {
    const matchesFilter = activeFilter === 'all' || item.category === activeFilter;
    const matchesSearch = `${item.title} ${item.text} ${item.category}`.toLowerCase().includes(keyword);
    return matchesFilter && matchesSearch;
  });

  promptGrid.innerHTML = visible.map(item => {
    const index = prompts.indexOf(item) + 1;
    return `<article class="prompt-card">
      <div class="prompt-top"><span class="prompt-no">${String(index).padStart(2, '0')}</span><span class="prompt-cat">${item.category}</span></div>
      <h3>${item.title}</h3><p>${item.text}</p>
      <button class="copy-prompt" type="button" data-index="${index - 1}">复制提示词 ↗</button>
    </article>`;
  }).join('');
  emptyState.hidden = visible.length > 0;
}

renderPrompts();

document.querySelector('#prompt-filters').addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  activeFilter = button.dataset.filter;
  document.querySelectorAll('#prompt-filters button').forEach(item => item.classList.toggle('active', item === button));
  renderPrompts();
});

searchInput.addEventListener('input', renderPrompts);
document.addEventListener('keydown', event => {
  if (event.key === '/' && document.activeElement.tagName !== 'INPUT') {
    event.preventDefault();
    searchInput.focus();
  }
});

promptGrid.addEventListener('click', async event => {
  const button = event.target.closest('.copy-prompt');
  if (!button) return;
  const text = prompts[Number(button.dataset.index)].text;
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const area = document.createElement('textarea');
    area.value = text;
    document.body.append(area);
    area.select();
    document.execCommand('copy');
    area.remove();
  }
  const toast = document.querySelector('#toast');
  toast.classList.add('show');
  window.setTimeout(() => toast.classList.remove('show'), 1800);
});

const mythList = document.querySelector('#myth-list');
mythList.innerHTML = myths.map((item, index) => `<article class="myth-item">
  <button class="myth-question" type="button" aria-expanded="false">
    <span>${String(index + 1).padStart(2, '0')}</span><strong>${item[0]}</strong><i aria-hidden="true"></i>
  </button>
  <div class="myth-answer"><p><strong>更准确的理解：</strong>${item[1]}</p></div>
</article>`).join('');

mythList.addEventListener('click', event => {
  const question = event.target.closest('.myth-question');
  if (!question) return;
  const item = question.parentElement;
  const answer = item.querySelector('.myth-answer');
  const willOpen = !item.classList.contains('open');
  item.classList.toggle('open', willOpen);
  question.setAttribute('aria-expanded', String(willOpen));
  answer.style.maxHeight = willOpen ? `${answer.scrollHeight}px` : '0px';
});

document.querySelector('#task-chips').addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  document.querySelectorAll('#task-chips button').forEach(item => item.classList.toggle('active', item === button));
  const modelName = button.dataset.model[0].toUpperCase() + button.dataset.model.slice(1);
  document.querySelector('#model-result').textContent = modelName;
  document.querySelector('#model-reason').textContent = button.dataset.reason;
});

document.querySelector('#day-list').addEventListener('click', event => {
  const button = event.target.closest('.day');
  if (!button) return;
  document.querySelectorAll('.day').forEach(item => item.classList.toggle('active', item === button));
  const number = Number(button.dataset.day);
  const content = days[number];
  document.querySelector('#day-detail').innerHTML = `<div class="day-index">${String(number).padStart(2, '0')}</div>
    <div><p class="micro-label">TODAY'S PRACTICE</p><h3>${content[0]}</h3><p>${content[1]}</p></div>
    <div class="day-check"><span>完成标志</span><p>${content[2]}</p></div>`;
});

const menuButton = document.querySelector('#mobile-menu');
const sidebar = document.querySelector('#sidebar');
menuButton.addEventListener('click', () => {
  const open = !sidebar.classList.contains('open');
  sidebar.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  document.body.classList.toggle('menu-open', open);
});
document.querySelectorAll('.chapter-nav a').forEach(link => link.addEventListener('click', () => {
  sidebar.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('menu-open');
}));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(item => revealObserver.observe(item));

const navLinks = [...document.querySelectorAll('.chapter-nav a')];
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
  });
}, { rootMargin: '-25% 0px -65% 0px' });
document.querySelectorAll('[data-section]').forEach(section => sectionObserver.observe(section));

function updateProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const progress = max > 0 ? (window.scrollY / max) * 100 : 0;
  document.querySelector('#reading-progress-bar').style.width = `${progress}%`;
}
window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();
