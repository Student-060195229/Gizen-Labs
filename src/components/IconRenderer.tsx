import React from 'react';
import {
  Cpu,
  TrendingUp,
  BrainCircuit,
  Workflow,
  Layers,
  Activity,
  BarChart3,
  Sparkles,
  Building2,
  Building,
  Store,
  Briefcase,
  ShoppingBag,
  GraduationCap,
  Rocket,
  Target,
  Users,
  Shuffle,
  RefreshCw,
  ShieldCheck,
  Compass,
  HeartHandshake,
  ChevronRight,
  ChevronDown,
  ArrowUpRight,
  Globe,
  CheckCircle2,
  CheckCircle,
  FileText,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  Code2,
  Layout,
  Search,
  UserCheck,
  Clock,
  Check,
  Copy,
  MessageSquare,
  Database,
  Zap,
  Server,
  BookOpen,
  HelpCircle,
  Palette,
} from 'lucide-react';

interface IconProps {
  name: string;
  className?: string;
}

export const IconRenderer: React.FC<IconProps> = ({ name, className = 'w-5 h-5' }) => {
  switch (name) {
    case 'Cpu':
      return <Cpu className={className} />;
    case 'TrendingUp':
      return <TrendingUp className={className} />;
    case 'BrainCircuit':
      return <BrainCircuit className={className} />;
    case 'Workflow':
      return <Workflow className={className} />;
    case 'Layers':
      return <Layers className={className} />;
    case 'Activity':
      return <Activity className={className} />;
    case 'BarChart3':
      return <BarChart3 className={className} />;
    case 'Sparkles':
      return <Sparkles className={className} />;
    case 'Building2':
      return <Building2 className={className} />;
    case 'Building':
      return <Building className={className} />;
    case 'Store':
      return <Store className={className} />;
    case 'Briefcase':
      return <Briefcase className={className} />;
    case 'ShoppingBag':
      return <ShoppingBag className={className} />;
    case 'GraduationCap':
      return <GraduationCap className={className} />;
    case 'Rocket':
      return <Rocket className={className} />;
    case 'Target':
      return <Target className={className} />;
    case 'Users':
      return <Users className={className} />;
    case 'Shuffle':
      return <Shuffle className={className} />;
    case 'RefreshCw':
      return <RefreshCw className={className} />;
    case 'ShieldCheck':
      return <ShieldCheck className={className} />;
    case 'Compass':
      return <Compass className={className} />;
    case 'HeartHandshake':
      return <HeartHandshake className={className} />;
    case 'ChevronRight':
      return <ChevronRight className={className} />;
    case 'ChevronDown':
      return <ChevronDown className={className} />;
    case 'ArrowUpRight':
      return <ArrowUpRight className={className} />;
    case 'Globe':
      return <Globe className={className} />;
    case 'CheckCircle2':
      return <CheckCircle2 className={className} />;
    case 'CheckCircle':
      return <CheckCircle className={className} />;
    case 'FileText':
      return <FileText className={className} />;
    case 'Mail':
      return <Mail className={className} />;
    case 'Phone':
      return <Phone className={className} />;
    case 'MapPin':
      return <MapPin className={className} />;
    case 'ArrowRight':
      return <ArrowRight className={className} />;
    case 'Code2':
      return <Code2 className={className} />;
    case 'Layout':
      return <Layout className={className} />;
    case 'Search':
      return <Search className={className} />;
    case 'UserCheck':
      return <UserCheck className={className} />;
    case 'Clock':
      return <Clock className={className} />;
    case 'Check':
      return <Check className={className} />;
    case 'Copy':
      return <Copy className={className} />;
    case 'MessageSquare':
      return <MessageSquare className={className} />;
    case 'Database':
      return <Database className={className} />;
    case 'Zap':
      return <Zap className={className} />;
    case 'Server':
      return <Server className={className} />;
    case 'BookOpen':
      return <BookOpen className={className} />;
    case 'HelpCircle':
      return <HelpCircle className={className} />;
    case 'Palette':
      return <Palette className={className} />;
    default:
      return <Compass className={className} />;
  }
};
