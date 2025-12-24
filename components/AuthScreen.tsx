
import React, { useState } from 'react';
import { Mail, Lock, ShieldCheck, ArrowRight, Github, Chrome } from 'lucide-react';

interface Props {
  onLoginSuccess: (user: { email: string }) => void;
}

export const AuthScreen: React.FC<Props> = ({ onLoginSuccess }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Mô phỏng độ trễ mạng
    setTimeout(() => {
      const users = JSON.parse(localStorage.getItem('hero_users') || '[]');

      if (isRegister) {
        // Xử lý Đăng ký
        if (!email.endsWith('@gmail.com')) {
          setError('Vui lòng sử dụng địa chỉ @gmail.com hợp lệ.');
          setLoading(false);
          return;
        }
        if (password.length < 6) {
          setError('Mật khẩu phải có ít nhất 6 ký tự.');
          setLoading(false);
          return;
        }
        if (users.find((u: any) => u.email === email)) {
          setError('Email này đã được đăng ký.');
          setLoading(false);
          return;
        }

        const newUser = { email, password };
        localStorage.setItem('hero_users', JSON.stringify([...users, newUser]));
        setIsRegister(false);
        setError('');
        alert('Đăng ký thành công! Bây giờ bạn có thể đăng nhập.');
      } else {
        // Xử lý Đăng nhập
        const user = users.find((u: any) => u.email === email && u.password === password);
        if (user) {
          onLoginSuccess({ email: user.email });
        } else {
          setError('Email hoặc mật khẩu không chính xác.');
        }
      }
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8fafc] p-4">
      <div className="max-w-md w-full">
        {/* Google Style Card */}
        <div className="bg-white rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-slate-100 overflow-hidden">
          <div className="p-8 md:p-12">
            {/* Logo Section */}
            <div className="flex flex-col items-center mb-10">
              <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-blue-100 mb-6">
                <ShieldCheck size={32} />
              </div>
              <h2 className="text-2xl font-black text-slate-800 tracking-tight">
                {isRegister ? 'Tạo tài khoản Hero' : 'Chào mừng quay trở lại'}
              </h2>
              <p className="text-slate-400 text-sm mt-2 font-medium">
                Sử dụng tài khoản Gmail của bạn
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-500 transition-colors">
                  <Mail size={18} />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="example@gmail.com"
                  className="block w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
                />
              </div>

              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-500 transition-colors">
                  <Lock size={18} />
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Mật khẩu"
                  className="block w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
                />
              </div>

              {error && (
                <div className="bg-red-50 text-red-600 text-xs font-bold p-4 rounded-xl border border-red-100 animate-pulse">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-blue-200 transition-all active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    {isRegister ? 'Đăng ký ngay' : 'Đăng nhập'}
                    <ArrowRight size={18} />
                  </>
                )}
              </button>
            </form>

            <div className="mt-8 pt-8 border-t border-slate-50">
              <p className="text-center text-slate-500 text-sm font-medium">
                {isRegister ? 'Đã có tài khoản?' : 'Chưa có tài khoản?'}
                <button
                  onClick={() => { setIsRegister(!isRegister); setError(''); }}
                  className="ml-2 text-blue-600 font-bold hover:underline"
                >
                  {isRegister ? 'Đăng nhập' : 'Tạo tài khoản mới'}
                </button>
              </p>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <p className="text-center mt-10 text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em]">
          Bảo mật bởi Google Identity Simulation
        </p>
      </div>
    </div>
  );
};
