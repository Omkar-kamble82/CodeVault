import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Button } from '../ui/button';

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const getInitials = () => {
    if (!user) return '?';
    if (user.displayName) {
      return user.displayName
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase();
    }
    return user.email ? user.email[0].toUpperCase() : 'U';
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-accent/30 bg-background/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
        
        {/* Left Side Logo */}
        <Link to="/" className="flex items-center space-x-1.5 group select-none">
          <span className="text-accent font-mono font-bold transition-transform group-hover:-translate-x-1">&lt;</span>
          <span className="font-mono font-extrabold text-lg tracking-wider text-white">
            Code<span className="text-accent transition-all group-hover:drop-shadow-[0_0_6px_rgba(0,229,255,0.4)]">Vault</span>
          </span>
          <span className="text-accent font-mono font-bold transition-transform group-hover:translate-x-1">/&gt;</span>
        </Link>

        {/* Right Side Auth Profile */}
        {user && (
          <div className="flex items-center space-x-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-9 w-9 rounded-full border border-accent/30 hover:border-accent/60 p-0 focus-visible:ring-0">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user.photoURL || undefined} alt={user.displayName || 'User'} />
                    <AvatarFallback className="bg-surface-raised text-white font-mono text-xs">
                      {getInitials()}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56 bg-surface border border-accent/40 text-white" align="end" forceMount>
                <DropdownMenuLabel className="font-sans font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-semibold leading-none">{user.displayName || 'User'}</p>
                    <p className="text-xs leading-none text-muted truncate">{user.email}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-accent/20" />
                <DropdownMenuItem 
                  onClick={() => navigate('/')} 
                  className="font-mono text-xs focus:bg-surface-raised focus:text-accent cursor-pointer"
                >
                  DASHBOARD
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-accent/20" />
                <DropdownMenuItem
                  onClick={handleLogout}
                  className="font-mono text-xs text-hard focus:bg-hard/10 focus:text-hard cursor-pointer"
                >
                  LOGOUT
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        )}
      </div>
    </header>
  );
};
