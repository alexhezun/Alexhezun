import React from 'react';
import { useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex bg-white">
      {/* Left Side - Visual */}
      <div className="hidden lg:flex w-1/2 bg-[#F0F9FF] relative overflow-hidden items-center justify-center">
        <div className="absolute inset-0 bg-[radial-gradient(#e0f2fe_1px,transparent_1px)] [background-size:20px_20px] opacity-50"></div>
        
        <div className="relative z-10 text-center px-12">
          <div className="w-32 h-32 bg-white rounded-[2rem] shadow-xl flex items-center justify-center mx-auto mb-8 animate-bounce">
             <span className="material-symbols-outlined text-6xl text-blue-500">smart_toy</span>
          </div>
          <h2 className="text-4xl font-black text-slate-900 mb-6">三系统协同演进</h2>
          <p className="text-lg text-slate-500 leading-relaxed">
            AI 原生口碑管理平台，通过全自动化研究、监控、规划与优化，为您构建全息品牌护城河。
          </p>
          
          <div className="mt-12 flex justify-center gap-4">
             <div className="bg-white px-4 py-2 rounded-xl shadow-sm border border-blue-50 flex items-center gap-2">
                <span className="material-symbols-outlined text-blue-500">verified_user</span>
                <span className="text-xs font-bold text-slate-600">口碑特工队Ai</span>
             </div>
             <div className="bg-white px-4 py-2 rounded-xl shadow-sm border border-blue-50 flex items-center gap-2">
                <span className="material-symbols-outlined text-purple-500">auto_stories</span>
                <span className="text-xs font-bold text-slate-600">内容特工队Ai</span>
             </div>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-3 mb-2">
                <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-sm">Ai</div>
                <h1 className="text-2xl font-bold text-slate-900">口碑特工队Ai</h1>
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mt-6">欢迎回来</h2>
            <p className="mt-2 text-slate-500">请登录以访问您的智能控制台</p>
          </div>

          <form className="space-y-6" onSubmit={handleLogin}>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">账号 / 邮箱</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all"
                  placeholder="admin@repsquad.ai"
                />
              </div>
              <div>
                <div className="flex justify-between items-center mb-1">
                    <label className="block text-sm font-medium text-slate-700">密码</label>
                    <a href="#" className="text-xs font-bold text-blue-600 hover:underline">忘记密码？</a>
                </div>
                <input 
                  type="password" 
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button 
              type="submit" 
              className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl font-bold text-lg shadow-lg shadow-blue-500/20 transition-all transform active:scale-95"
            >
              立即登录
            </button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200"></div></div>
            <div className="relative flex justify-center text-sm"><span className="px-2 bg-white text-slate-400">或者</span></div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center px-4 py-2 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
                <span className="text-sm font-bold text-slate-600">企业微信登录</span>
            </button>
            <button className="flex items-center justify-center px-4 py-2 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
                <span className="text-sm font-bold text-slate-600">钉钉登录</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;