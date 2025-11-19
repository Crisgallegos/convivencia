import React from 'react';
// Wrapper de iconos: usar solamente lucide-react (ya instalado) para evitar dependencias extra.
import {
  LayoutDashboard,
  FileText,
  Book,
  Bot,
  BarChart3,
  Settings as LucideSettings,
  Search as LucideSearch,
  User as LucideUser,
  Eye as LucideEye,
  BookOpen as LucideBookOpen,
  Plus as LucidePlus,
  LogOut as LucideLogOut,
} from 'lucide-react';

type IconName =
  | 'dashboard'
  | 'file'
  | 'book'
  | 'bot'
  | 'chart'
  | 'settings'
  | 'logout'
  | 'search'
  | 'user'
  | 'eye'
  | 'edit'
  | 'plus';

interface IconProps {
  name: IconName;
  className?: string;
  size?: number;
  'aria-hidden'?: boolean;
}

export default function Icon({ name, className = '', size = 20, ...rest }: IconProps) {
  const map: Record<IconName, React.ReactNode> = {
    dashboard: <LayoutDashboard size={size} className={className} aria-hidden />,
    file: <FileText size={size} className={className} aria-hidden />,
    book: <Book size={size} className={className} aria-hidden />,
    bot: <Bot size={size} className={className} aria-hidden />,
    chart: <BarChart3 size={size} className={className} aria-hidden />,
    settings: <LucideSettings size={size} className={className} aria-hidden />,
  logout: <LucideLogOut size={size} className={className} aria-hidden />,
    search: <LucideSearch size={size} className={className} aria-hidden />,
    user: <LucideUser size={size} className={className} aria-hidden />,
    eye: <LucideEye size={size} className={className} aria-hidden />,
    edit: <LucideBookOpen size={size} className={className} aria-hidden />,
    plus: <LucidePlus size={size} className={className} aria-hidden />,
  };

  return <span {...rest}>{map[name] ?? null}</span>;
}
