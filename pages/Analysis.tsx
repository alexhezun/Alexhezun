import React from 'react';
import { BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: '05-01', uv: 4000 },
  { name: '05-04', uv: 3000 },
  { name: '05-08', uv: 2000 },
  { name: '05-12', uv: 2780 },
  { name: 'Today', uv: 1890 },
];

const Analysis: React.FC = () => {
  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">执行细节回顾与生命周期分析</h1>
          <div className="flex items-center gap-2 mt-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">监测状态: ACTIVE MONITORING</span>
          </div>
        </div>
      </div>

      {/* Main Analysis Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between h-48 relative overflow-hidden">
          <div className="z-10">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">总体采信率</p>
            <h3 className="text-3xl font-black text-slate-900 mt-2">78.5%</h3>
            <p className="text-xs text-green-600 font-bold mt-2 flex items-center">
              <span className="material-symbols-outlined text-sm mr-1">trending_up</span> 较上周增长 12%
            </p>
          </div>
          <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center text-blue-100">
             <span className="material-symbols-outlined text-6xl">pie_chart</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between h-48">
           <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">信源总引用数</p>
            <h3 className="text-3xl font-black text-slate-900 mt-2">2,481</h3>
            <p className="text-xs text-blue-600 font-bold mt-2 flex items-center">
              <span className="material-symbols-outlined text-sm mr-1">data_thresholding</span> 高权重引用: 412
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-2xl shadow-xl text-white col-span-1 md:col-span-2 relative overflow-hidden">
           <div className="relative z-10 flex flex-col h-full justify-between">
             <div className="flex justify-between items-start">
               <div>
                 <h3 className="text-lg font-bold flex items-center gap-2">
                   <span className="material-symbols-outlined text-blue-400">auto_awesome</span>
                   AI 搜索渗透报告
                 </h3>
               </div>
               <span className="text-3xl font-black">1.2k</span>
             </div>
             
             <div className="space-y-4 mt-4">
               <div>
                 <div className="flex justify-between text-xs mb-1 font-bold opacity-80">
                   <span>ChatGPT (GPT-4o)</span>
                   <span>84% 引用</span>
                 </div>
                 <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                   <div className="h-full bg-blue-400 w-[84%]"></div>
                 </div>
               </div>
               <div>
                 <div className="flex justify-between text-xs mb-1 font-bold opacity-80">
                   <span>Perplexity AI</span>
                   <span>62% 渗透</span>
                 </div>
                 <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                   <div className="h-full bg-indigo-400 w-[62%]"></div>
                 </div>
               </div>
             </div>
           </div>
           <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
        </div>
      </div>

      {/* Tables and Charts Grid */}
      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-8 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <span className="material-symbols-outlined text-blue-500">list_alt</span>
              AI 搜索采信详情
            </h3>
            <input type="text" placeholder="搜索关键词..." className="bg-white border border-slate-200 rounded-lg text-xs px-3 py-1.5 w-48 focus:ring-2 focus:ring-blue-500/20 outline-none" />
          </div>
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              <tr>
                <th className="px-6 py-4">AI 平台</th>
                <th className="px-6 py-4">采信内容</th>
                <th className="px-6 py-4">引用权重</th>
                <th className="px-6 py-4">状态</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {[
                { name: 'DeepSeek', content: '2024年度品牌口碑升级策略方案', weight: '92%', status: '已采信', color: 'bg-black' },
                { name: '豆包 (Doubao)', content: '口碑特工队Ai核心技术白皮书', weight: '78%', status: '已采信', color: 'bg-blue-600' },
                { name: '通义千问', content: '如何通过AI维护企业在线口碑？', weight: '65%', status: '验证中', color: 'bg-orange-500' },
                { name: 'ChatGPT', content: 'Reputation Management Trends 2024', weight: '88%', status: '已采信', color: 'bg-emerald-600' },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 flex items-center gap-3">
                    <div className={`w-6 h-6 rounded ${row.color} flex items-center justify-center text-white text-[8px] font-bold`}>{row.name.substring(0,2)}</div>
                    <span className="font-bold text-slate-700">{row.name}</span>
                  </td>
                  <td className="px-6 py-4 text-slate-600 font-medium">{row.content}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                        <span className="font-bold text-xs text-slate-700">{row.weight}</span>
                        <div className="w-16 h-1 bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full bg-blue-500" style={{ width: row.weight }}></div>
                        </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${row.status === '已采信' ? 'bg-green-50 text-green-600' : 'bg-amber-50 text-amber-600'}`}>
                      <span className="material-symbols-outlined text-[12px]">{row.status === '已采信' ? 'verified' : 'hourglass_empty'}</span>
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex-1">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">SEO 权重趋势</h4>
                <div className="h-48 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis dataKey="name" tick={{fontSize: 10}} axisLine={false} tickLine={false} />
                            <Tooltip cursor={{fill: 'transparent'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}} />
                            <Bar dataKey="uv" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={30} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
            
            <div className="bg-blue-50 border border-blue-100 p-6 rounded-2xl relative overflow-hidden">
                <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-3">
                        <span className="material-symbols-outlined text-blue-600">tips_and_updates</span>
                        <h4 className="font-bold text-slate-900 text-sm">智能优化建议</h4>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed mb-4">
                        "当前发布的内容在 LLM 索引库中表现极佳。主要通过权威央媒门户的二次爬取实现，并在‘高性能 AI 营销’关键词下形成了稳定的证据链引用。"
                    </p>
                    <button className="text-xs font-bold text-white bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors shadow-sm">
                        生成优化方案
                    </button>
                </div>
                <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/40 rounded-full blur-2xl"></div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Analysis;