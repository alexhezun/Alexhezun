import React from 'react';

const ExecutionCenter: React.FC = () => {
  return (
    <div className="flex h-[calc(100vh-8rem)]">
      {/* Sidebar List */}
      <div className="w-96 bg-white border border-slate-200 rounded-3xl overflow-hidden flex flex-col shadow-sm mr-6">
        <div className="p-6 border-b border-slate-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-slate-900">执行与 RPA</h2>
            <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full flex items-center">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-1.5 animate-pulse"></span> Running
            </span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
              <span className="text-[10px] text-slate-400 font-bold uppercase">Active Nodes</span>
              <p className="text-xl font-black text-blue-600">1,248</p>
            </div>
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
              <span className="text-[10px] text-slate-400 font-bold uppercase">Daily Tasks</span>
              <p className="text-xl font-black text-slate-800">342</p>
            </div>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-2xl cursor-pointer">
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center text-blue-600 shadow-sm">
                  <span className="material-symbols-outlined">smart_toy</span>
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-sm">自动评论交互</h4>
                  <p className="text-xs text-slate-500">RPA Cluster A</p>
                </div>
              </div>
              <span className="text-xs font-bold text-green-600 bg-green-100 px-2 py-0.5 rounded">8,902 次</span>
            </div>
            <div className="w-full bg-blue-200 h-1 rounded-full mt-2 overflow-hidden">
              <div className="bg-blue-600 h-full w-3/4"></div>
            </div>
          </div>

          <div className="p-4 bg-white border border-slate-200 rounded-2xl cursor-pointer hover:border-blue-300 hover:shadow-md transition-all group">
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                  <span className="material-symbols-outlined">campaign</span>
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-sm">内容分发矩阵</h4>
                  <p className="text-xs text-slate-500">Scheduled Posting</p>
                </div>
              </div>
              <span className="text-xs font-bold text-slate-400">128 渠道</span>
            </div>
          </div>

          <div className="p-4 bg-white border border-slate-200 rounded-2xl cursor-pointer hover:border-blue-300 hover:shadow-md transition-all group">
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 group-hover:bg-orange-50 group-hover:text-orange-600 transition-colors">
                  <span className="material-symbols-outlined">warning</span>
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-sm">账号异常告警</h4>
                  <p className="text-xs text-slate-500">需要人工介入</p>
                </div>
              </div>
              <span className="text-xs font-bold text-red-500 bg-red-50 px-2 py-0.5 rounded">3 Alert</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Panel */}
      <div className="flex-1 bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden flex flex-col">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <div>
            <h3 className="font-bold text-lg text-slate-900">AI 实时交互日志</h3>
            <p className="text-xs text-slate-500">Live Execution Log</p>
          </div>
          <div className="flex items-center gap-2">
             <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
            <span className="text-xs font-bold text-slate-600">LIVE</span>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-0">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500 font-bold sticky top-0">
              <tr>
                <th className="px-6 py-4">时间</th>
                <th className="px-6 py-4">平台 / 账号</th>
                <th className="px-6 py-4">操作类型</th>
                <th className="px-6 py-4">内容摘要</th>
                <th className="px-6 py-4 text-right">状态</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              <tr className="hover:bg-blue-50/50 transition-colors">
                <td className="px-6 py-4 font-mono text-slate-500 text-xs">10:42:05</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded bg-red-100 text-red-600 flex items-center justify-center text-[10px] font-bold">微</span>
                    <span className="font-medium text-slate-700">每日财经快报</span>
                  </div>
                </td>
                <td className="px-6 py-4"><span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs font-bold">智能回复</span></td>
                <td className="px-6 py-4 text-slate-600 max-w-xs truncate">"确实，现在的市场趋势就是这样，期待后续发展..."</td>
                <td className="px-6 py-4 text-right text-green-600 font-bold text-xs"><span className="material-symbols-outlined align-middle text-sm">check_circle</span> 成功</td>
              </tr>
              <tr className="hover:bg-blue-50/50 transition-colors">
                <td className="px-6 py-4 font-mono text-slate-500 text-xs">10:41:58</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded bg-green-100 text-green-600 flex items-center justify-center text-[10px] font-bold">公</span>
                    <span className="font-medium text-slate-700">科技前沿观察</span>
                  </div>
                </td>
                <td className="px-6 py-4"><span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-bold">文章发布</span></td>
                <td className="px-6 py-4 text-slate-600 max-w-xs truncate">发布《AI 重塑数字营销新格局》</td>
                <td className="px-6 py-4 text-right text-green-600 font-bold text-xs"><span className="material-symbols-outlined align-middle text-sm">check_circle</span> 成功</td>
              </tr>
              <tr className="hover:bg-blue-50/50 transition-colors">
                <td className="px-6 py-4 font-mono text-slate-500 text-xs">10:40:12</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded bg-blue-100 text-blue-600 flex items-center justify-center text-[10px] font-bold">知</span>
                    <span className="font-medium text-slate-700">深度视点</span>
                  </div>
                </td>
                <td className="px-6 py-4"><span className="px-2 py-1 bg-slate-100 text-slate-700 rounded text-xs font-bold">点赞操作</span></td>
                <td className="px-6 py-4 text-slate-600 max-w-xs truncate">对热门回答 "如何看待..." 执行点赞</td>
                <td className="px-6 py-4 text-right text-green-600 font-bold text-xs"><span className="material-symbols-outlined align-middle text-sm">check_circle</span> 成功</td>
              </tr>
              <tr className="bg-red-50/30 hover:bg-red-50/50 transition-colors">
                <td className="px-6 py-4 font-mono text-slate-500 text-xs">10:38:45</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded bg-red-100 text-red-600 flex items-center justify-center text-[10px] font-bold">书</span>
                    <span className="font-medium text-slate-700">生活家小美</span>
                  </div>
                </td>
                <td className="px-6 py-4"><span className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-bold">登录验证</span></td>
                <td className="px-6 py-4 text-slate-600 max-w-xs truncate">自动登录 Cookie 失效，尝试重试...</td>
                <td className="px-6 py-4 text-right text-red-600 font-bold text-xs"><span className="material-symbols-outlined align-middle text-sm">error</span> 失败</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ExecutionCenter;