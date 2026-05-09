import React, { useState, createContext, useContext } from 'react';
import { usePDF } from 'react-to-pdf';
import { motion } from 'motion/react';
import { 
  Bot, 
  TrendingUp, 
  ShieldCheck, 
  Users, 
  CheckCircle2, 
  ArrowRight,
  Layers,
  Zap,
  BarChart3,
  Rocket,
  Map,
  BadgeCent
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  ComposedChart, 
  Line, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { cn } from './lib/utils';

// --- Shared Components ---

const PrintContext = createContext(false);

const FadeIn = ({ children, delay = 0, className, key }: { children: React.ReactNode, delay?: number, className?: string, key?: React.Key }) => {
  const isPrinting = useContext(PrintContext);
  if (isPrinting) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const SectionHeader = ({ title, subtitle }: { title: string, subtitle: string }) => {
  const isPrinting = useContext(PrintContext);
  if (isPrinting) {
    return (
      <div className="mb-16">
        <h2 className="text-[#8a8a82] font-sans font-bold tracking-widest uppercase text-[10px] mb-3">
          {subtitle}
        </h2>
        <h3 className="text-4xl md:text-5xl font-display italic font-light text-[#1a1a1a] tracking-tight">
          {title}
        </h3>
      </div>
    );
  }
  return (
    <div className="mb-16">
      <motion.h2 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="text-[#8a8a82] font-sans font-bold tracking-widest uppercase text-[10px] mb-3"
      >
        {subtitle}
      </motion.h2>
      <motion.h3 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-4xl md:text-5xl font-display italic font-light text-[#1a1a1a] tracking-tight"
      >
        {title}
      </motion.h3>
    </div>
  );
};

// --- Data --- //
const financialData = [
  { quarter: '26Q2', GMV: 64, Revenue: 19, Profit: -43 },
  { quarter: '26Q3', GMV: 103, Revenue: 30, Profit: -39 },
  { quarter: '26Q4', GMV: 145, Revenue: 43, Profit: -35 },
  { quarter: '27Q1', GMV: 204, Revenue: 60, Profit: -30 },
  { quarter: '27Q2', GMV: 286, Revenue: 84, Profit: -22 },
  { quarter: '27Q3', GMV: 402, Revenue: 118, Profit: -10 },
  { quarter: '27Q4', GMV: 564, Revenue: 165, Profit: 4 },
  { quarter: '28Q1', GMV: 793, Revenue: 232, Profit: 22 },
  { quarter: '28Q2', GMV: 1114, Revenue: 326, Profit: 47 },
  { quarter: '28Q3', GMV: 1565, Revenue: 457, Profit: 83 },
  { quarter: '28Q4', GMV: 2199, Revenue: 643, Profit: 133 },
  { quarter: '29Q1', GMV: 3089, Revenue: 903, Profit: 204 },
];

const fundingData = [
  { name: '研发投入 (Talent)', value: 57.2, color: '#3b82f6' },
  { name: '市场营销 (Marketing)', value: 20.4, color: '#0ea5e9' },
  { name: '流动资金 (Working Capital)', value: 9.1, color: '#2dd4bf' },
  { name: '综合管理 (Ops & Admin)', value: 8.2, color: '#8b5cf6' },
  { name: '云服务 (Cloud Infrastructure)', value: 2.8, color: '#ec4899' },
  { name: 'AI成本 (AI API Models)', value: 2.4, color: '#f59e0b' },
];

const features = [
  {
    icon: <Bot className="w-6 h-6 text-primary-400" />,
    title: "第一家以AI能力为商品的平台",
    desc: "中国升级版 Fiverr，专注将 AI capabilities 转化为可交付的标准化任务成果。"
  },
  {
    icon: <Zap className="w-6 h-6 text-accent-400" />,
    title: "快车-优享-专车 交付模式",
    desc: "创新商品交付分层：平台内置标准化Agent一键跑通，无需沟通，到手即用。"
  },
  {
    icon: <Users className="w-6 h-6 text-purple-400" />,
    title: "金融+技术 双擎核心团队",
    desc: "拥有顶尖资本机构视野与顶尖AI技术研发能力的自我驱动型团队。"
  },
  {
    icon: <TrendingUp className="w-6 h-6 text-green-400" />,
    title: "资本高本效，次年Q4盈利",
    desc: "只需300万种子轮，预计 2027-Q4 实现正向盈利，3年累计净利润超300万。"
  }
];

export default function App() {
  const { toPDF, targetRef } = usePDF({filename: 'Shengsuan-AI-Business-Plan.pdf'});
  const [isPrinting, setIsPrinting] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  const handleDownloadPDF = () => {
    setToastMsg('正在处理 PDF 流，请稍候...');
    setIsPrinting(true);
    
    // 滚动到顶部以避免 html2canvas 截断或白屏
    window.scrollTo(0, 0);

    setTimeout(async () => {
      try {
        setToastMsg('正在导出高质量 PDF (3-5秒)...');
        await toPDF();
        setToastMsg('PDF 导出成功！如未自动下载，请点击右上角[在新标签页打开]重试。');
      } catch (err) {
        console.error('PDF generation error:', err);
        setToastMsg('导出异常，正在启动浏览器原生另存为PDF...');
        // 遇到如图片跨域、空文件导致 html2canvas 崩溃等问题，走浏览器原生打印即可保存 PDF
        setTimeout(() => window.print(), 1000);
      } finally {
        setTimeout(() => {
          setIsPrinting(false);
          setToastMsg('');
        }, 3000);
      }
    }, 400); // Give React enough time to turn off motion animations
  };

  return (
    <PrintContext.Provider value={isPrinting}>
      {toastMsg && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] bg-[#1a1a1a] text-white px-6 py-3 shadow-2xl text-sm font-medium tracking-wide flex items-center gap-3 animate-in fade-in slide-in-from-top-4">
          <div className="w-2 h-2 bg-[#8a8a82] rounded-full animate-pulse"></div>
          {toastMsg}
        </div>
      )}
      <div ref={targetRef} className="min-h-screen bg-[#f9f9f8] text-[#1a1a1a] selection:bg-primary-500/30 font-sans">
        
        {/* Navigation */}
        <nav className={`fixed top-0 w-full z-50 glass-panel border-x-0 border-t-0 bg-[#f9f9f8]/90 backdrop-blur pb-6 pt-6 px-12 mb-12 justify-between items-baseline transition-all duration-300 ${isPrinting ? 'hidden' : 'flex'}`}>
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#8a8a82]">ALPHA-2026</span>
            <h1 className="text-2xl font-display italic text-[#1a1a1a] mt-1 sm:block flex items-center">
              胜算智能科技 <span className="font-sans not-italic text-sm font-medium ml-2">Shengsvan AI</span>
            </h1>
          </div>
          <div className="hidden md:flex gap-8 text-[10px] uppercase tracking-widest font-bold text-[#8a8a82] items-end">
            <a href="#vision" className="hover:text-[#1a1a1a] transition-colors">核心愿景</a>
            <a href="#market" className="hover:text-[#1a1a1a] transition-colors">市场洞察</a>
            <a href="#platform" className="hover:text-[#1a1a1a] transition-colors">平台架构</a>
            <a href="#showcase" className="hover:text-[#1a1a1a] transition-colors">平台展示</a>
            <a href="#financials" className="hover:text-[#1a1a1a] transition-colors">财务预测</a>
          </div>
          <button onClick={handleDownloadPDF} className="bg-[#1a1a1a] text-white px-5 py-3 rounded-none text-xs uppercase tracking-widest hover:bg-[#333] transition-colors flex items-center gap-4 cursor-pointer">
            获取BP完整版
          </button>
        </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 md:pt-52 md:pb-32 px-12 flex flex-col justify-center text-left overflow-hidden">
        {/* Decorative Element */}
        <div className="absolute top-0 right-0 w-1/3 h-full pointer-events-none opacity-[0.03]">
          <svg viewBox="0 0 400 800" xmlns="http://www.w3.org/2000/svg">
            <circle cx="400" cy="400" r="300" stroke="black" strokeWidth="1" fill="none" />
            <circle cx="400" cy="400" r="200" stroke="black" strokeWidth="1" fill="none" />
            <circle cx="400" cy="400" r="100" stroke="black" strokeWidth="1" fill="none" />
            <line x1="400" y1="100" x2="400" y2="700" stroke="black" />
            <line x1="100" y1="400" x2="700" y2="400" stroke="black" />
          </svg>
        </div>
        
        <FadeIn>
          <div className="inline-flex items-center gap-2 text-[#8a8a82] text-[10px] uppercase tracking-widest font-bold mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1a1a1a] animate-pulse" />
            Seed Round: 3,000,000 RMB
          </div>
        </FadeIn>
        
        <div className="max-w-3xl">
          <FadeIn delay={0.1}>
            <h1 className="text-[64px] md:text-[84px] leading-[0.9] font-display font-light text-[#1a1a1a] tracking-tight mb-8">
              每个人都有技能，<br className="hidden md:block"/>
              <span className="italic">快速打造成AI Agent</span> 平台上接单。
            </h1>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <p className="text-xl text-[#4a4a44] max-w-2xl font-light mb-10 leading-relaxed">
              胜算智能科技立足于“AI Agent 能力交易”，重塑技能服务标准。平台从Day1起就建立在 AI 给人交付确定性成果的基础上。
            </p>
          </FadeIn>
          
          <FadeIn delay={0.3} className="flex gap-6 mt-4">
            <a href="#highlights" className="bg-[#1a1a1a] text-white px-8 py-4 rounded-none text-xs uppercase tracking-widest hover:bg-[#333] transition-colors flex items-center gap-4">
              探索商业模式 <ArrowRight className="w-4 h-4" />
            </a>
            <a href="#financials" className="border border-[#d1d1ca] text-[#1a1a1a] px-8 py-4 rounded-none text-xs uppercase tracking-widest hover:bg-[#e5e5e0] transition-colors">
              查看财务预测
            </a>
          </FadeIn>
        </div>
      </section>

      {/* Highlights / Investment Summary */}
      <section id="highlights" className="py-24 px-12 max-w-7xl mx-auto relative z-10 border-t border-[#e5e5e0]">
        <SectionHeader title="为什么投资胜算？" subtitle="Investment Highlights" />
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="border-l border-[#d1d1ca] pl-6 h-full transition-colors group cursor-default">
                <div className="w-10 h-10 flex items-center justify-center mb-4 text-[#1a1a1a] grayscale group-hover:grayscale-0 transition-all">
                  {feature.icon}
                </div>
                <h4 className="text-lg font-display text-[#1a1a1a] mb-2">{feature.title}</h4>
                <p className="text-[#6a6a62] text-[13px] leading-relaxed">{feature.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Market Insight (Problem & Solution) */}
      <section id="market" className="py-24 border-t border-[#e5e5e0] bg-white">
        <div className="max-w-7xl mx-auto px-12">
          <SectionHeader title="真正稀缺的是交付结果的机制" subtitle="Industry Insight" />
          
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <h3 className="text-3xl font-display font-medium text-[#1a1a1a] mb-6">
                当 AI 成为任务的执行角色后，我们需要构建
                <span className="italic text-[#8a8a82] font-light"> 工作流的标准化</span>
              </h3>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="mt-2 w-1.5 h-1.5 rounded-full bg-[#1a1a1a] flex-shrink-0" />
                  <div>
                    <h5 className="font-medium text-[#1a1a1a] text-lg">AI 工具泛滥，但成果稀缺</h5>
                    <p className="text-[#6a6a62] text-[13px] mt-1 leading-relaxed">普通用户不想学习发音、Prompt 和配置，她们更愿意直接为一份优质的设计图、分析报告等「生成成果」买单。</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="mt-2 w-1.5 h-1.5 rounded-full bg-[#1a1a1a] flex-shrink-0" />
                  <div>
                    <h5 className="font-medium text-[#1a1a1a] text-lg">大厂平台做组件，我们做任务</h5>
                    <p className="text-[#6a6a62] text-[13px] mt-1 leading-relaxed">Coze 等平台解决“教人搭Agent”，我们与大厂共生共存，解决真实场景的“怎么完成这件事”。站在巨人的推流上，服务只看重结果的用户。</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="mt-2 w-1.5 h-1.5 rounded-full bg-[#1a1a1a] flex-shrink-0" />
                  <div>
                    <h5 className="font-medium text-[#1a1a1a] text-lg">重构传统威客平台</h5>
                    <p className="text-[#6a6a62] text-[13px] mt-1 leading-relaxed">将繁冗的沟通抛弃，基于大模型和输入输出协议，实现所见即所得的自动交付，平台承载履约的信任闭环。</p>
                  </div>
                </div>
              </div>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              {/* Abstract Representation of Market Growth */}
              <div className="border border-[#e5e5e0] p-8 bg-[#f9f9f8]">
                <h4 className="text-[11px] uppercase tracking-widest text-[#8a8a82] mb-6 flex items-center gap-2 font-bold">
                  SOM · 可获得市场 (CAGR &gt; 200%)
                </h4>
                <div className="space-y-6">
                  <div className="border-l border-[#d1d1ca] pl-4">
                    <div className="text-[11px] uppercase tracking-widest text-[#8a8a82]">Year 1 验证期</div>
                    <div className="text-2xl font-light font-sans text-[#1a1a1a] mt-1 tabular-nums">¥ 100 万</div>
                    <div className="text-xs text-[#6a6a62] mt-1 font-sans">5k 买家 × 2单 × ¥100</div>
                  </div>
                  <div className="border-l border-[#d1d1ca] pl-4 ml-4">
                    <div className="text-[11px] uppercase tracking-widest text-[#8a8a82]">Year 3 平台期</div>
                    <div className="text-3xl font-light font-sans text-[#1a1a1a] mt-1 tabular-nums">¥ 3,000 万</div>
                    <div className="text-xs text-[#6a6a62] mt-1 font-sans">50k 买家 × 4单 × ¥150</div>
                  </div>
                  <div className="border-l border-[#1a1a1a] pl-4 ml-8">
                    <div className="text-[11px] uppercase tracking-widest text-[#1a1a1a] font-bold">Year 5 生态期</div>
                    <div className="text-4xl font-light font-sans text-[#1a1a1a] mt-1 tabular-nums">¥ 3.6 亿</div>
                    <div className="text-xs text-[#4a4a44] mt-1 font-sans">300k 买家 × 6单 × ¥200</div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Platform Architecture */}
      <section id="platform" className="py-24 px-12 max-w-7xl mx-auto relative border-t border-[#e5e5e0]">
        <SectionHeader title="三层交易闭环引擎" subtitle="Platform Architecture" />
        
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          <div className="w-full lg:w-2/3 space-y-6">
            <FadeIn>
              <div className="p-6 border border-[#e5e5e0] border-l-4 border-l-[#1a1a1a] bg-white relative">
                <div className="text-[10px] uppercase font-bold text-[#8a8a82] mb-1 tracking-widest">第一层：商品层 (SKU Layer)</div>
                <h4 className="text-lg text-[#1a1a1a] font-medium mb-3">AI 成果与能力的超级封装</h4>
                <p className="text-[#6a6a62] text-[13px] leading-relaxed">将不确定的 Agent 能力固化为明确的“输入-输出协议”。提供：一次性交付商品、持续执行型 Agent、工具调用套餐与人工兜底型服务配置。</p>
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <div className="p-6 border border-[#e5e5e0] border-l-4 border-l-[#8a8a82] bg-white relative">
                <div className="text-[10px] uppercase font-bold text-[#8a8a82] mb-1 tracking-widest">第二层：交易与保障层 (Transaction Layer)</div>
                <h4 className="text-lg text-[#1a1a1a] font-medium mb-3">杜绝拉扯的信任系统</h4>
                <p className="text-[#6a6a62] text-[13px] leading-relaxed">提供免费试跑预览机制，辅以资金平台托管、机器+人工自动验收评分机制，打造“不满意平台可申诉退款”的金刚盾，降低交易摩擦。</p>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="p-6 border border-[#e5e5e0] border-l-4 border-l-[#d1d1ca] bg-white relative">
                <div className="text-[10px] uppercase font-bold text-[#8a8a82] mb-1 tracking-widest">第三层：供给与运营层 (Operation Layer)</div>
                <h4 className="text-lg text-[#1a1a1a] font-medium mb-3">培育优质“商品设计师”</h4>
                <p className="text-[#6a6a62] text-[13px] leading-relaxed">通过销量、评分与复购率建立供给侧的成长与优胜劣汰机制。同时提供平台级别的风控、合规与模型内容留痕审计功能。</p>
              </div>
            </FadeIn>
          </div>
          
          <div className="w-full lg:w-1/3">
            <FadeIn delay={0.3} className="h-full">
              <div className="p-8 h-full bg-[#1a1a1a] text-white flex flex-col justify-between">
                <div>
                  <h4 className="text-xl font-display font-light italic mb-6">Day 0 核心底线</h4>
                  <ul className="space-y-4">
                    {['商品风险严苛分级分发','涉敏场景全局禁售','底层模型大厂合法来源公示','生成输出内容强制标识水印','全链路留痕防审计脱管'].map((item, i) => (
                      <li key={i} className="flex items-start gap-4">
                        <span className="text-[#8a8a82] text-xs font-mono mr-1">0{i+1}.</span>
                        <span className="text-[#d1d1ca] text-sm leading-tight">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-12 bg-white/5 p-5 border border-white/10 text-center">
                  <div className="text-[10px] uppercase tracking-widest text-[#8a8a82] mb-2 font-bold">目标 SKU 结构占比</div>
                  <div className="text-2xl font-light text-white font-sans tabular-nums">Pure Agent &gt; 50%</div>
                  <div className="text-xs text-[#8a8a82] mt-2 font-sans">Agent+配置 ~35% | 定制 ~15%</div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Platform Interface Showcase */}
      <section id="showcase" className="py-24 px-12 max-w-7xl mx-auto relative border-t border-[#e5e5e0] bg-[#f9f9f8]">
        <SectionHeader title="标准化结果交付体验" subtitle="Platform Showcase" />

        <div className="flex flex-col gap-24">
          {/* Screen 1 */}
          <FadeIn>
            <div className="grid md:grid-cols-4 gap-12 items-center">
              <div className="md:col-span-1">
                <div className="text-[10px] uppercase tracking-widest text-[#8a8a82] font-bold mb-2">Interface 01</div>
                <h4 className="text-2xl font-display font-light text-[#1a1a1a] mb-4">AI 成果发现大厅</h4>
                <p className="text-[13px] text-[#4a4a44] leading-relaxed">
                  不再是杂乱的接单板。所有非标服务被抽象为清晰的“输入-输出”协议，明码标价。用户像在电商平台购物一样，浏览服务、试跑、下单。
                </p>
              </div>
              <div className="md:col-span-3">
                <div className="border border-[#e5e5e0] bg-white p-3 shadow-sm">
                  <div className="bg-[#f9f9f8] p-6 border border-[#e5e5e0]">
                    <div className="flex justify-between items-center pb-6 border-b border-[#e5e5e0] mb-6">
                      <div className="flex items-center gap-4">
                        <div className="w-8 h-8 bg-[#1a1a1a] flex items-center justify-center">
                          <span className="text-white font-display italic text-xs font-bold">S</span>
                        </div>
                        <div className="w-56 h-8 border border-[#e5e5e0] bg-white flex items-center px-4 text-[#8a8a82] text-xs font-mono">Search AI agents...</div>
                      </div>
                      <div className="flex gap-2">
                        <div className="w-20 h-2 bg-[#e5e5e0]"></div>
                        <div className="w-12 h-2 bg-[#e5e5e0]"></div>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      {[
                        { title: "商业计划书精研 (VC版)", price: "¥ 199.00", tag: "Pure Agent" },
                        { title: "跨平台爆款推文生成矩阵", price: "¥ 89.00", tag: "Pure Agent" },
                        { title: "SaaS竞品分析与功能拆解", price: "¥ 399.00", tag: "Agent+专家" }
                      ].map((sku, idx) => (
                        <div key={idx} className="border border-[#e5e5e0] bg-white p-5 hover:border-[#1a1a1a] transition-colors cursor-default">
                          <div className="flex justify-between items-start mb-8">
                            <div className="w-10 h-10 border border-[#e5e5e0] bg-[#f9f9f8] flex items-center justify-center"><Bot className="w-5 h-5 text-[#1a1a1a]" /></div>
                            <span className="text-[9px] uppercase font-bold tracking-widest border border-[#e5e5e0] bg-[#f9f9f8] px-2 py-1 text-[#4a4a44]">{sku.tag}</span>
                          </div>
                          <div className="text-sm font-medium text-[#1a1a1a] mb-2">{sku.title}</div>
                          <div className="text-[#8a8a82] text-[10px] uppercase tracking-widest font-bold mb-6">Output: PDF/Word</div>
                          <div className="flex justify-between items-end border-t border-[#e5e5e0] pt-4">
                            <div className="text-lg font-light font-sans text-[#1a1a1a] tabular-nums">{sku.price}</div>
                            <div className="text-[10px] uppercase font-bold text-[#1a1a1a] hover:underline cursor-pointer">去试跑</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Screen 2 */}
          <FadeIn delay={0.2}>
            <div className="grid md:grid-cols-4 gap-12 items-center">
              <div className="md:col-span-3 order-2 md:order-1">
                <div className="border border-[#1a1a1a] bg-[#1a1a1a] p-3 shadow-xl">
                  <div className="bg-[#111] p-6 border border-[#333]">
                    <div className="flex justify-between items-center pb-4 border-b border-[#333] mb-6">
                      <div className="text-[#a3a39e] text-[10px] uppercase tracking-widest font-bold">Workspace / ORD-88902</div>
                      <div className="flex items-center gap-2 text-[#fff] text-[10px] uppercase tracking-widest font-bold bg-white/10 px-3 py-1">
                        <span className="w-1.5 h-1.5 bg-[#fff] animate-pulse"></span>
                        Agent Running
                      </div>
                    </div>
                    <div className="grid grid-cols-5 gap-6">
                      <div className="col-span-2 border-r border-[#333] pr-6">
                        <div className="text-[10px] uppercase tracking-widest font-bold flex items-center gap-2 text-[#a3a39e] mb-4">
                          <Layers className="w-3 h-3" /> Input Parameters
                        </div>
                        <div className="space-y-4">
                          <div className="border border-[#333] bg-[#1a1a1a] p-3 pl-4 text-xs text-[#a3a39e] font-mono leading-relaxed border-l-2 border-l-white">
                            行业: 人工智能 / SaaS<br/>领域: B2B<br/>融资轮次: 种子轮
                          </div>
                          <div className="border border-[#333] bg-[#1a1a1a] p-3 text-xs text-[#a3a39e] font-mono h-[8.5rem] opacity-50">
                            商业模式明细: 平台通过...
                          </div>
                        </div>
                      </div>
                      <div className="col-span-3">
                        <div className="flex justify-between items-center mb-4">
                          <div className="text-[10px] uppercase tracking-widest font-bold flex items-center gap-2 text-white">
                            <Zap className="w-3 h-3 text-white" /> Auto-Generated Output
                          </div>
                          <div className="text-[10px] uppercase tracking-widest font-bold border border-[#333] px-3 py-1.5 text-white hover:bg-white hover:text-black cursor-pointer bg-[#1a1a1a]">
                            验收成果
                          </div>
                        </div>
                        <div className="border border-[#333] bg-[#1a1a1a] p-5 h-48 flex flex-col justify-between relative overflow-hidden">
                          <div className="space-y-3 relative z-10 w-full mt-2">
                            <div className="h-1.5 w-full bg-[#333]"></div>
                            <div className="h-1.5 w-full bg-[#333]"></div>
                            <div className="h-1.5 w-5/6 bg-[#333]"></div>
                            <div className="h-1.5 w-3/4 bg-[#333]"></div>
                            <div className="h-1.5 w-1/3 bg-[#333] mt-6"></div>
                          </div>
                          <div className="relative z-10 mt-auto flex items-center gap-3 border-t border-[#333] pt-4">
                            <CheckCircle2 className="w-4 h-4 text-[#4a4a44]" />
                            <span className="text-[10px] text-[#8a8a82] font-mono tracking-wider">市场分析模块生成完毕...</span>
                          </div>
                          {/* Ambient UI Glow */}
                          <div className="absolute -top-12 -right-12 w-40 h-40 bg-white opacity-5 rounded-full blur-[40px] pointer-events-none"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="md:col-span-1 order-1 md:order-2">
                <div className="text-[10px] uppercase tracking-widest text-[#8a8a82] font-bold mb-2">Interface 02</div>
                <h4 className="text-2xl font-display font-light text-[#1a1a1a] mb-4">履约工作台</h4>
                <p className="text-[13px] text-[#4a4a44] leading-relaxed">
                  买家告别拉扯沟通。提供参数后，平台接管一切。实时展示Agent生成进度与状态。买家只需在确认无误后点击“验收成果”。
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Financials / Revenue Projections */}
      <section id="financials" className="py-24 border-t border-[#e5e5e0] bg-white">
        <div className="max-w-7xl mx-auto px-12">
          <SectionHeader title="坚实的商业化护城河" subtitle="Financial Projections" />

          {/* Revenue Model grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <FadeIn>
              <div className="border border-[#e5e5e0] p-6 bg-[#f9f9f8]">
                <div className="text-[#8a8a82] font-serif text-sm italic mb-4 border-b border-[#e5e5e0] pb-2 inline-block">Model 01</div>
                <h4 className="text-lg text-[#1a1a1a] font-medium mb-1">交易佣金收入</h4>
                <div className="text-[10px] uppercase font-bold tracking-widest text-[#8a8a82] mb-4">Core Revenue</div>
                <div className="text-sm text-[#4a4a44]">纯AI商品分佣 15%~30%</div>
                <div className="text-sm text-[#4a4a44] mt-1">含人工服务 10%~20%</div>
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <div className="border border-[#e5e5e0] p-6 bg-[#f9f9f8]">
                <div className="text-[#8a8a82] font-serif text-sm italic mb-4 border-b border-[#e5e5e0] pb-2 inline-block">Model 02</div>
                <h4 className="text-lg text-[#1a1a1a] font-medium mb-1">买家订阅增值</h4>
                <div className="text-[10px] uppercase font-bold tracking-widest text-[#8a8a82] mb-4">Recurring</div>
                <div className="text-sm text-[#4a4a44]">月度大规模调用资源包</div>
                <div className="text-sm text-[#4a4a44] mt-1">高级模型权限与团队空间</div>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="border border-[#e5e5e0] p-6 bg-[#f9f9f8]">
                <div className="text-[#8a8a82] font-serif text-sm italic mb-4 border-b border-[#e5e5e0] pb-2 inline-block">Model 03</div>
                <h4 className="text-lg text-[#1a1a1a] font-medium mb-1">卖家服务赋能</h4>
                <div className="text-[10px] uppercase font-bold tracking-widest text-[#8a8a82] mb-4">Ecosystem Add-on</div>
                <div className="text-sm text-[#4a4a44]">店铺数据智能分析、推广</div>
                <div className="text-sm text-[#4a4a44] mt-1">API 托管池防超载与企业认证</div>
              </div>
            </FadeIn>
          </div>

          <div className="grid lg:grid-cols-4 gap-8 mb-16">
            {[
              { label: '36个月累计 GMV', val: '1.05 亿', color: 'text-[#1a1a1a]' },
              { label: '36个月累计净营收', val: '¥3,078 万', color: 'text-[#1a1a1a]' },
              { label: '综合毛利率', val: '50.9%', color: 'text-[#1a1a1a]' },
              { label: '盈亏平衡点 (Break-even)', val: '第 19 个月', color: 'text-[#1a1a1a]' },
            ].map((stat, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="border-t border-[#1a1a1a] pt-4">
                  <div className="text-[11px] uppercase tracking-widest text-[#8a8a82] font-bold mb-2">{stat.label}</div>
                  <div className={cn("text-3xl font-light font-sans tabular-nums", stat.color)}>{stat.val}</div>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* Chart */}
          <FadeIn delay={0.4} className="border border-[#e5e5e0] p-8 h-[400px] bg-[#f9f9f8]">
            <div className="flex justify-between items-center mb-8 border-b border-[#e5e5e0] pb-4">
              <h4 className="text-sm uppercase tracking-widest font-bold text-[#1a1a1a]">季度核心经营指标预测 (万元)</h4>
              <div className="text-[10px] uppercase font-bold px-3 py-1 bg-[#1a1a1a] text-white">
                预期建组底盘：2027 Q4 单季回正
              </div>
            </div>
            <ResponsiveContainer width="100%" height="80%">
              <ComposedChart data={financialData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e0" vertical={false} />
                <XAxis dataKey="quarter" stroke="#8a8a82" tick={{ fontSize: 11, fontFamily: 'Inter' }} tickLine={false} axisLine={false} />
                <YAxis yAxisId="left" stroke="#8a8a82" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
                <YAxis yAxisId="right" orientation="right" stroke="#8a8a82" tick={false} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e5e0', borderRadius: '0', color: '#1a1a1a', boxShadow: 'none' }}
                  itemStyle={{ fontSize: 12, fontFamily: 'Inter' }}
                  labelStyle={{ color: '#8a8a82', marginBottom: '4px', textTransform: 'uppercase', fontSize: '10px', fontWeight: 'bold' }}
                />
                <Legend iconType="square" wrapperStyle={{ fontSize: '11px', textTransform: 'uppercase', color: '#6a6a62' }}/>
                <Bar isAnimationActive={!isPrinting} yAxisId="left" dataKey="GMV" fill="#d1d1ca" name="GMV" barSize={16} />
                <Bar isAnimationActive={!isPrinting} yAxisId="left" dataKey="Profit" fill="#1a1a1a" name="Net Profit" barSize={16} />
                <Line isAnimationActive={!isPrinting} yAxisId="right" type="monotone" dataKey="Revenue" stroke="#8a8a82" strokeWidth={2} dot={false} name="Revenue" />
              </ComposedChart>
            </ResponsiveContainer>
          </FadeIn>
        </div>
      </section>

      {/* Roadmap & Funding Needs */}
      <section id="invest" className="py-24 px-12 max-w-7xl mx-auto">
        <SectionHeader title="我们正在寻找同行者" subtitle="Fundraising & Roadmap" />
        
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <FadeIn>
              <div className="flex items-baseline gap-4 mb-8">
                <h3 className="text-5xl font-display font-light text-[#1a1a1a] tabular-nums">¥ 3,000,000</h3>
                <span className="text-[#8a8a82] font-semibold text-sm uppercase tracking-widest">种子轮 (Seed Round)</span>
              </div>
              <p className="text-[#4a4a44] leading-relaxed max-w-lg mb-8 font-light">
                资金将主要用于产品研发、首个MVP迭代、早期高潜商家的招募培育，以及支撑第一年的市场冷启动。我们在第18个月末的累计资金峰值缺口为 ¥626万，本轮将覆盖跑通 PMF 与模式验证阶段。
              </p>
            </FadeIn>
            
            <div className="space-y-4">
              {[
                { time: 'Month 0-6', tag: '验证期', desc: '上线 MVP，重点跑通 2-3 个刚需高频场景，打磨商品协议库。' },
                { time: 'Month 6-18', tag: '爆款期', desc: '横向扩展 5-10 个核心 SKU 集群，上线基础月度订阅系统。' },
                { time: 'Month 18-36', tag: '平台期', desc: '引入卖家竞争排行机制，构建智能分发与争议裁决反作弊模型。' },
                { time: 'Month 36+', tag: '生态期', desc: '开放平台连接全网能力，成为 AI 时代原生任务履约基础设施。' },
              ].map((phase, i) => (
                <FadeIn key={i} delay={i * 0.1}>
                  <div className="flex border-l border-[#d1d1ca] pl-6 pb-6 relative">
                    <div className="absolute top-0 -left-[4.5px] w-2 h-2 rounded-full bg-[#1a1a1a]" />
                    <div className="flex-1 mt-[-4px]">
                      <div className="flex items-baseline gap-4 mb-2">
                        <h5 className="font-semibold text-[#1a1a1a]">{phase.tag}</h5>
                        <span className="text-[10px] uppercase tracking-widest text-[#8a8a82] font-bold">{phase.time}</span>
                      </div>
                      <p className="text-[13px] text-[#6a6a62] leading-relaxed">{phase.desc}</p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
          
          <FadeIn delay={0.3}>
            <div className="border border-[#e5e5e0] p-8 bg-white">
              <h4 className="text-[11px] uppercase tracking-widest text-[#8a8a82] font-bold mb-4 text-center">首期资金使用分布</h4>
              <div className="h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      isAnimationActive={!isPrinting}
                      data={fundingData}
                      cx="50%"
                      cy="50%"
                      innerRadius={80}
                      outerRadius={120}
                      stroke="#fff"
                      strokeWidth={2}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {fundingData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={['#1a1a1a', '#4a4a44', '#6a6a62', '#8a8a82', '#a3a39e', '#d1d1ca'][index % 6]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value: number) => [`${value}%`, '占比']}
                      contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e5e0', borderRadius: '0', color: '#1a1a1a', boxShadow: 'none' }}
                      itemStyle={{ color: '#1a1a1a', fontSize: '13px' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              
              <div className="grid grid-cols-2 gap-3 text-left max-w-sm mx-auto mt-4">
                {fundingData.map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-[#4a4a44]">
                    <div className="w-2.5 h-2.5 rounded-none shrink-0" style={{ backgroundColor: ['#1a1a1a', '#4a4a44', '#6a6a62', '#8a8a82', '#a3a39e', '#d1d1ca'][i % 6] }} />
                    <span className="truncate">{item.name} ({item.value}%)</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Team & Vision */}
      <section className="py-24 border-t border-[#e5e5e0] bg-[#f9f9f8] relative overflow-hidden">
        
        <div className="max-w-7xl mx-auto px-12 text-center">
          <SectionHeader title="赋能人类智慧" subtitle="Team & Vision" />
          
          <FadeIn className="max-w-3xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-display font-light italic text-[#1a1a1a] mb-12">
              "让每个人的需求在 AI 时代都可以被定制化满足。"
            </h3>
            
            <div className="border border-[#e5e5e0] bg-white p-8 md:p-12 text-left flex flex-col md:flex-row items-center md:items-start gap-8 transition-colors">
              <div className="w-32 h-32 shrink-0 border border-[#1a1a1a] p-1 rounded-none">
                <div className="w-full h-full bg-[#f9f9f8] flex items-center justify-center text-4xl overflow-hidden relative">
                  <span className="text-[#8a8a82] font-display font-light italic">Leo</span>
                </div>
              </div>
              <div>
                <div className="flex items-baseline gap-4 mb-2">
                  <h4 className="text-2xl font-display font-light text-[#1a1a1a]">廖胜</h4>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#8a8a82]">Founder & CEO</span>
                </div>
                <div className="text-[13px] text-[#6a6a62] font-sans mb-6 pb-6 border-b border-[#e5e5e0]">
                  南开大学本科 / 中科院深圳先进技术研究院 (SIAT) 研究生 Offer
                </div>
                <ul className="space-y-4 text-[#4a4a44] text-[13px] mb-8 font-light">
                  <li className="flex items-start gap-4"><span className="text-[#1a1a1a] font-bold">—</span> 洪泰基金（投资经理），深谙VC筛选标准与资本市场逻辑。</li>
                  <li className="flex items-start gap-4"><span className="text-[#1a1a1a] font-bold">—</span> 香港 WeLab（战略发展），主导过重大战略项目框架制定。</li>
                  <li className="flex items-start gap-4"><span className="text-[#1a1a1a] font-bold">—</span> WeLab Bank（渠道负责人），带兵打仗的实操增长经验。</li>
                </ul>
                <div className="bg-[#f9f9f8] p-6 text-[13px] text-[#4a4a44] italic border-l-2 border-[#1a1a1a]">
                  "我们不仅要做一个供需撮合平台，我们的长期愿景是有能力的人可以轻松靠AI赚钱，有需求的人可以直接享受AI成果。" 
                </div>
              </div>
            </div>
            
            <div className="mt-16 inline-flex flex-col sm:flex-row items-center gap-8 border border-[#e5e5e0] bg-white p-8">
              <div className="flex flex-col items-center sm:items-start text-left">
                <h5 className="text-[10px] uppercase font-bold tracking-widest text-[#8a8a82] mb-4">Get in Touch</h5>
                <div className="space-y-3 text-[13px] text-[#1a1a1a]">
                  <p className="flex items-center gap-3">
                    <span className="text-[#8a8a82] font-mono text-[11px]">CN</span>
                    <span className="font-mono tracking-wide">+86 19520898026</span>
                  </p>
                  <p className="flex items-center gap-3">
                    <span className="text-[#8a8a82] font-mono text-[11px]">HK</span>
                    <span className="font-mono tracking-wide">+852 70181786</span>
                  </p>
                </div>
              </div>
              <div className="hidden sm:block w-px h-16 bg-[#e5e5e0]"></div>
              <div className="flex flex-col items-center">
                <div className="p-1 border border-[#e5e5e0]">
                  {/* 请将您上传的二维码重命名为 wechat-qr.png 并上传至公共目录 public/ 中，或修改此处的 src */}
                  <img src="/wechat-qr.png" alt="WeChat QR" className="w-20 h-20 object-contain" />
                </div>
                <span className="text-[10px] text-[#8a8a82] mt-2 tracking-widest">微信扫码添加</span>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Footer */}
      <footer className="pt-8 pb-12 px-12 border-t border-[#e5e5e0] flex flex-col md:flex-row justify-between items-end bg-[#f9f9f8]">
        <div className="flex gap-16">
          <div>
            <span className="text-[10px] uppercase tracking-widest text-[#8a8a82] block font-bold">Core Team</span>
            <p className="text-xs text-[#4a4a44] mt-1 font-medium">南开大学 / 洪泰基金 / WeLab</p>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-widest text-[#8a8a82] block font-bold">Funding Status</span>
            <p className="text-xs text-[#4a4a44] mt-1 font-medium">Seeking ¥3M Seed for R&D and MPV</p>
          </div>
        </div>
        <p className="text-[10px] uppercase tracking-widest text-[#8a8a82] mt-6 md:mt-0">© 2026 胜算智能科技 | CONFIDENTIAL</p>
      </footer>
    </div>
    </PrintContext.Provider>
  );
}

