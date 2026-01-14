import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: '00:00', value: 30 },
  { name: '04:00', value: 45 },
  { name: '08:00', value: 75 },
  { name: '12:00', value: 50 },
  { name: '16:00', value: 90 },
  { name: '20:00', value: 65 },
  { name: '24:00', value: 80 },
];

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">策略与内容生成工作台</h1>
          <p className="text-slate-500 text-sm mt-1">AI 驱动的声誉管理与竞品分析引擎</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-all flex items-center gap-2">
            <span className="material-symbols-outlined text-lg">upload_file</span>
            导入简报
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 flex items-center gap-2">
            <span className="material-symbols-outlined text-lg">auto_awesome</span>
            生成新策略
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">今日生成内容</p>
              <h3 className="text-3xl font-black text-slate-900 mt-1">128 <span className="text-sm font-normal text-slate-400">条</span></h3>
            </div>
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
              <span className="material-symbols-outlined">article</span>
            </div>
          </div>
          <div className="flex items-center text-emerald-600 text-xs font-bold bg-emerald-50 w-fit px-2 py-1 rounded">
            <span className="material-symbols-outlined text-sm mr-1">trending_up</span>
            +12% 较昨日
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">主要竞品动态</p>
              <h3 className="text-3xl font-black text-slate-900 mt-1">14 <span className="text-sm font-normal text-slate-400">个新话题</span></h3>
            </div>
            <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-500">
              <span className="material-symbols-outlined">visibility</span>
            </div>
          </div>
          <div className="flex items-center text-amber-600 text-xs font-bold bg-amber-50 w-fit px-2 py-1 rounded">
            <span className="material-symbols-outlined text-sm mr-1">priority_high</span>
            需重点关注
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">策略采纳率</p>
              <h3 className="text-3xl font-black text-slate-900 mt-1">92.5%</h3>
            </div>
            <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
              <span className="material-symbols-outlined">check_circle</span>
            </div>
          </div>
          <p className="text-slate-400 text-xs font-medium">上周平均值保持稳定</p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-12 gap-8">
        {/* Left: Chart & Strategy */}
        <div className="col-span-12 lg:col-span-8 space-y-8">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h3 className="font-bold text-lg text-slate-800 flex items-center gap-2">
                <span className="material-symbols-outlined text-indigo-500">compare_arrows</span>
                声量趋势 vs 竞品
              </h3>
              <div className="flex bg-slate-200 p-1 rounded-lg">
                <button className="px-3 py-1 bg-white rounded-md text-xs font-bold text-slate-700 shadow-sm">对比视图</button>
                <button className="px-3 py-1 text-xs font-bold text-slate-500 hover:text-slate-700">趋势视图</button>
              </div>
            </div>
            <div className="p-6 h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
              <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-500"></span>
                竞品A：新品发布攻势
              </h4>
              <div className="space-y-4">
                <div className="bg-red-50 p-4 rounded-xl border border-red-100">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-red-700">核心卖点攻击</span>
                    <span className="text-[10px] bg-red-200 text-red-800 px-2 py-0.5 rounded font-bold">高危</span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    竞品正在强调其"极致性价比"，暗指我方产品溢价过高。社交媒体KOL已发布15+篇评测对比文。
                  </p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-slate-700">用户痛点挖掘</span>
                    <span className="text-[10px] bg-slate-200 text-slate-600 px-2 py-0.5 rounded font-bold">中等</span>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    针对我方APP启动速度慢的问题，竞品推出了"秒开"功能作为主要宣传点。
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-white to-blue-50/50 rounded-3xl border border-blue-100 shadow-sm p-6">
              <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                Ai建议：差异化防御反击
              </h4>
              <div className="space-y-4">
                <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-blue-700">策略1：强调品质与服务</span>
                    <button className="text-[10px] bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 rounded transition-colors">生成文案</button>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    避开价格战，着重宣传"5年质保"与"24小时专属客服"，突显长期价值。建议生成3篇用户真实故事软文。
                  </p>
                </div>
                <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-indigo-700">策略2：技术领先性回击</span>
                    <button className="text-[10px] bg-indigo-500 hover:bg-indigo-600 text-white px-2 py-1 rounded transition-colors">生成文案</button>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    针对APP速度问题，预告下周的2.0版本更新（包含性能优化），并发布技术白皮书片段。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Agent Generator */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm flex flex-col h-full overflow-hidden">
            <div className="p-6 bg-slate-50/50 border-b border-slate-100">
              <h3 className="font-bold text-lg text-slate-800 flex items-center gap-2">
                <span className="material-symbols-outlined text-blue-500">smart_toy</span>
                特工生成器
              </h3>
              <p className="text-xs text-slate-500 mt-1">选择场景，AI将为您即时生成回复或文章。</p>
            </div>
            
            <div className="p-6 flex-1 space-y-6">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">应用场景</label>
                <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all">
                  <option>官方正式回应（针对质疑）</option>
                  <option>社交媒体种草文案</option>
                  <option>评论区幽默神回复</option>
                  <option>CEO内部信</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">语气风格</label>
                <div className="flex flex-wrap gap-2">
                  <label className="cursor-pointer">
                    <input type="radio" name="tone" className="peer sr-only" defaultChecked />
                    <span className="px-4 py-2 rounded-full text-xs border border-slate-200 text-slate-600 peer-checked:bg-blue-600 peer-checked:text-white peer-checked:border-blue-600 transition-all inline-block">诚恳专业</span>
                  </label>
                  <label className="cursor-pointer">
                    <input type="radio" name="tone" className="peer sr-only" />
                    <span className="px-4 py-2 rounded-full text-xs border border-slate-200 text-slate-600 peer-checked:bg-blue-600 peer-checked:text-white peer-checked:border-blue-600 transition-all inline-block">幽默风趣</span>
                  </label>
                  <label className="cursor-pointer">
                    <input type="radio" name="tone" className="peer sr-only" />
                    <span className="px-4 py-2 rounded-full text-xs border border-slate-200 text-slate-600 peer-checked:bg-blue-600 peer-checked:text-white peer-checked:border-blue-600 transition-all inline-block">犀利反击</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">关键信息输入</label>
                <textarea 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none h-32"
                  placeholder="输入需要包含的关键点，例如：承认错误、补偿方案、改进措施..."
                ></textarea>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 relative group">
                  <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-1 hover:bg-white rounded text-slate-500"><span className="material-symbols-outlined text-sm">content_copy</span></button>
                    <button className="p-1 hover:bg-white rounded text-slate-500"><span className="material-symbols-outlined text-sm">refresh</span></button>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed font-mono text-xs">
                    尊敬的用户您好，非常抱歉给您带来了不好的体验。关于您提到的物流问题，我们已紧急成立专项小组跟进...
                    <span className="inline-block w-2 h-4 bg-blue-500 ml-1 animate-pulse align-middle"></span>
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-slate-100 bg-slate-50/30">
              <button className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-90 text-white rounded-2xl shadow-lg shadow-blue-500/30 transition-all font-bold text-sm flex items-center justify-center gap-2">
                <span className="material-symbols-outlined">auto_fix_high</span>
                开始生成
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;