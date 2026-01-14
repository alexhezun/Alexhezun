import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar: React.FC = () => {
  const navItems = [
    { name: '总览仪表盘', icon: 'dashboard', path: '/dashboard' },
    { name: '全网舆情监控', icon: 'radar', path: '/dashboard#monitoring' }, // Linked to dashboard for demo
    { name: '执行与 RPA', icon: 'rocket_launch', path: '/execution' },
    { name: '内容策略生成', icon: 'psychology', path: '/strategy' },
    { name: 'SEO生效追踪', icon: 'analytics', path: '/analysis' },
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex-col z-30 hidden md:flex">
      <div className="h-16 flex items-center px-6 border-b border-slate-100 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-lg shadow-md">
            Ai
          </div>
          <span className="font-bold text-lg tracking-tight text-slate-800">口碑特工队</span>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center px-4 py-3 rounded-xl transition-all duration-200 group ${
                isActive
                  ? 'bg-blue-50 text-blue-600 font-bold shadow-sm'
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
              }`
            }
          >
            <span className="material-symbols-outlined text-[22px] mr-3 group-hover:scale-110 transition-transform">
              {item.icon}
            </span>
            <span className="text-sm">{item.name}</span>
          </NavLink>
        ))}
        
        <div className="pt-6 pb-2 px-4">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">System</span>
        </div>
        <a href="#" className="flex items-center px-4 py-3 text-slate-500 hover:bg-slate-50 hover:text-slate-900 rounded-xl transition-all group">
           <span className="material-symbols-outlined text-[22px] mr-3">settings</span>
           <span className="text-sm">系统设置</span>
        </a>
      </nav>

      <div className="p-4 mt-auto">
        <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
          <div className="flex items-center gap-3 mb-3">
            <img 
              alt="User" 
              className="w-10 h-10 rounded-full border-2 border-white shadow-sm" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB8Vn2nzONI1saC0D_PWl0V80Mi6j9jGIreWd-nO3L0U8LaGXx87pK5XUAr8ncSCmf-Wyn4gn6rmFQQm_kT0_JBtt8bl27k_CHS1fFhMVUmxSN-oF2oxItLcyqHfZpYfbbRVz6RccowKVfs71iqTew1kei21g2G6Aby5vLBM52lq5t7D7ZOD2Xk-AdZBULOM-GyC-_UMiiHO8UcT43e7H7lQxcx_S5fPXBhtBLDMsrRkUld290o2u7s2bqlNiEeet6ruVHv67U4CD0h" 
            />
            <div>
              <p className="text-sm font-bold text-slate-900">特工 007</p>
              <p className="text-[10px] text-slate-500">高级分析师</p>
            </div>
          </div>
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
            <span>Token 剩余</span>
            <span className="font-mono text-blue-600 font-bold">84%</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
            <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: '84%' }}></div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;