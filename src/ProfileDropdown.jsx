import { useEffect, useRef } from 'react';
import avatarSrc from './assets/avatar.svg';

function ProfileDropdown({ isOpen, onToggle, onClose, user, onLogout, onNavigate }) {
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        onClose();
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen, onClose]);

  const menuItems = [
    { label: 'Profile', icon: '👤', action: () => console.log('Profile clicked') },
    { label: 'Academic Calendar', icon: '📅', action: () => onNavigate('/academic-calendar') },
    { label: 'App Lock', icon: '🔒', action: () => console.log('App Lock clicked') },
    { label: 'Complaints', icon: '📋', action: () => onNavigate('/complaints') },
  ];

  return (
    <div ref={dropdownRef} className="relative">
      <button
        type="button"
        onClick={onToggle}
        className="inline-flex h-20 w-20 items-center justify-center rounded-full border-4 border-slate-950/90 bg-gradient-to-br from-cyan-400 to-blue-500 shadow-lg shadow-cyan-500/20 transition-transform hover:scale-110 cursor-pointer"
      >
        <img src={avatarSrc} alt="Profile" className="h-12 w-12" />
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-30 lg:hidden" onClick={onClose} />

          <div
            className={`absolute right-0 top-full mt-2 w-56 rounded-2xl border border-white/10 bg-slate-800/95 shadow-2xl backdrop-blur z-50 transform transition-all duration-200 origin-top-right scale-100 opacity-100`}
          >
            <div className="border-b border-white/10 px-4 py-4">
              <p className="text-xs uppercase tracking-widest text-slate-400">Signed in as</p>
              <p className="mt-2 text-sm font-semibold text-white truncate">{user.email}</p>
              <p className="mt-1 inline-flex rounded-full bg-emerald-500/10 px-2 py-1 text-xs text-emerald-300">
                {user.role}
              </p>
            </div>

            <div className="py-2">
              {menuItems.map((item, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => {
                    item.action();
                    onClose();
                  }}
                  className="flex w-full items-center gap-3 px-4 py-3 text-sm text-slate-200 transition-all hover:bg-white/10 hover:text-white"
                >
                  <span className="text-lg">{item.icon}</span>
                  <span className="font-medium">{item.label}</span>
                </button>
              ))}
            </div>

            <div className="border-t border-white/10 p-2">
              <button
                type="button"
                onClick={() => {
                  onLogout();
                  onClose();
                }}
                className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold text-red-300 transition-all hover:bg-red-500/10"
              >
                <span className="text-lg">🚪</span>
                <span>Logout</span>
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default ProfileDropdown;
