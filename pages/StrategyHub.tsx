import React from 'react';

const StrategyHub: React.FC = () => {
  return (
    <div className="flex h-[calc(100vh-8rem)] gap-6">
      {/* Strategy Library */}
      <div className="w-72 flex-shrink-0 flex flex-col gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">策略库模块</h3>
          <div className="space-y-3">
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl cursor-pointer">
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs font-bold text-blue-700">3.1 竞品对标</span>
                <span className="material-symbols-outlined text-blue-500 text-sm">target</span>
              </div>
              <p className="text-[10px] text-slate-500 leading-tight">智能学习领先竞品策略，形成二创建议。</p>
            </div>
            <div className="p-3 bg-white border border-slate-200 rounded-xl hover:border-blue-300 cursor-pointer transition-colors">
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs font-bold text-slate-700">3.2 定位驱动</span>
                <span className="material-symbols-outlined text-slate-400 text-sm">psychology</span>
              </div>
              <p className="text-[10px] text-slate-500 leading-tight">基于品牌知识库生成长线与短线内容。</p>
            </div>
            <div className="p-3 bg-white border border-slate-200 rounded-xl hover:border-blue-300 cursor-pointer transition-colors">
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs font-bold text-slate-700">3.3 热点借势</span>
                <span className="material-symbols-outlined text-slate-400 text-sm">trending_up</span>
              </div>
              <p className="text-[10px] text-slate-500 leading-tight">结合目标人群关注热点引导。</p>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 bg-white rounded-3xl border border-slate-200 shadow-sm flex flex-col overflow-hidden relative">
        <div className="flex-1 overflow-y-auto p-8 space-y-8">
          {/* AI Message */}
          <div className="flex gap-4 max-w-3xl">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-200 shrink-0">
              <span className="material-symbols-outlined">smart_toy</span>
            </div>
            <div className="space-y-2">
              <div className="bg-white border border-slate-200 p-5 rounded-2xl rounded-tl-none shadow-sm text-slate-700 text-sm leading-relaxed">
                你好，我是你的AI品牌策略官。目前我们的内容策略分为以下几个核心方向，请问需要针对哪个方向进行深化？
              </div>
            </div>
          </div>

          {/* User Message */}
          <div className="flex gap-4 max-w-3xl ml-auto flex-row-reverse">
            <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center border-2 border-white shadow-sm shrink-0 overflow-hidden">
               <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuB8Vn2nzONI1saC0D_PWl0V80Mi6j9jGIreWd-nO3L0U8LaGXx87pK5XUAr8ncSCmf-Wyn4gn6rmFQQm_kT0_JBtt8bl27k_CHS1fFhMVUmxSN-oF2oxItLcyqHfZpYfbbRVz6RccowKVfs71iqTew1kei21g2G6Aby5vLBM52lq5t7D7ZOD2Xk-AdZBULOM-GyC-_UMiiHO8UcT43e7H7lQxcx_S5fPXBhtBLDMsrRkUld290o2u7s2bqlNiEeet6ruVHv67U4CD0h" className="w-full h-full object-cover" />
            </div>
            <div className="space-y-2">
              <div className="bg-blue-600 text-white p-5 rounded-2xl rounded-tr-none shadow-md shadow-blue-200 text-sm leading-relaxed">
                我针对最近的“隐私政策”舆论风波，生成一套短线策略。包括一个官方发帖文案和一个评论区回复模板，语气要真诚，并引入专属客服。
              </div>
            </div>
          </div>

          {/* AI Response */}
          <div className="flex gap-4 max-w-3xl">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-200 shrink-0">
              <span className="material-symbols-outlined">smart_toy</span>
            </div>
            <div className="space-y-4 w-full">
              <div className="bg-white border border-slate-200 p-6 rounded-2xl rounded-tl-none shadow-sm text-slate-700 text-sm leading-relaxed relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-amber-400"></div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2 py-0.5 bg-amber-100 text-amber-700 rounded text-[10px] font-bold uppercase">策略规划中</span>
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-ping"></span>
                </div>
                <p className="mb-4">根据您的品牌特点与3.2短线策略模型，我建议采用“诚恳沟通 + 实时对谈”的组合。正在为您生成发帖文案和评论区回复模板...</p>
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-slate-100 rounded-full text-xs text-slate-500">#诚恳沟通</span>
                  <span className="px-3 py-1 bg-slate-100 rounded-full text-xs text-slate-500">#引入专属客服</span>
                  <span className="px-3 py-1 bg-slate-100 rounded-full text-xs text-slate-500">#短线回应</span>
                </div>
              </div>

              {/* Generated Content Card */}
              <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                <div className="bg-slate-50 px-4 py-3 border-b border-slate-100 flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold">T</span>
                    <span className="text-xs font-bold text-slate-700">TechNova 官方</span>
                  </div>
                  <span className="text-[10px] text-slate-400">AI 生成预览</span>
                </div>
                <div className="p-5">
                  <h4 className="font-bold text-slate-900 mb-2">【致每一位关心我们的用户：关于近期隐私政策调整的说明】</h4>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    大家好，我们注意到了近期社区中关于《隐私政策》更新的讨论。首先，我们要向因为这次沟通不充分而感到困惑的朋友们致以最诚挚的歉意。🙏
                    <br/><br/>
                    我们的初衷是为了配合即将到来的<span className="bg-blue-100 text-blue-800 px-1 rounded">系统安全升级</span>...
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                     <div className="flex gap-2">
                       <button className="text-xs font-bold text-blue-600 hover:underline">一键分发</button>
                       <button className="text-xs font-bold text-slate-500 hover:underline">存草稿</button>
                     </div>
                     <span className="text-[10px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded font-bold">AI 评分: 92</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Input Area */}
        <div className="p-6 bg-white border-t border-slate-200">
          <div className="relative">
            <textarea 
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 pr-16 text-sm focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 outline-none resize-none h-24 transition-all"
              placeholder="输入您的策略需求，例如：'结合3.1策略，分析某品牌最近的营销事件并给我建议'..."
            ></textarea>
            <div className="absolute bottom-3 right-3 flex gap-2">
                <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-200 rounded-xl transition-colors">
                    <span className="material-symbols-outlined text-xl">magic_button</span>
                </button>
                <button className="w-10 h-10 bg-blue-600 text-white rounded-xl flex items-center justify-center shadow-lg hover:bg-blue-700 transition-all hover:scale-105 active:scale-95">
                <span className="material-symbols-outlined text-xl">send</span>
                </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StrategyHub;