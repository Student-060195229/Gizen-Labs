import React from 'react';
import {
  Cpu,
  TrendingUp,
  BrainCircuit,
  Workflow,
  Layers,
  BookOpenCheck,
  Activity,
  BarChart3,
  Sparkles,
  Building2,
  Building,
  Landmark,
  Scale,
  Stethoscope,
  Factory,
  Sprout,
  GraduationCap,
  ShoppingBag,
  Rocket,
  Target,
  Users,
  Hourglass,
  Maximize2,
  Lock,
  Award,
  Shuffle,
  RefreshCw,
  ShieldCheck,
  Compass,
  HeartHandshake,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  ChevronUp,
  ArrowUpRight,
  Menu,
  X,
  Globe,
  Network,
  CheckCircle2,
  CheckCircle,
  FileText,
  Send,
  Linkedin,
  Instagram,
  Twitter,
  Github,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  ArrowRight,
  Code2,
  Code,
  Layout,
  DollarSign,
  Search,
  UserCheck,
  Shield,
  Clock,
  Star,
  Plus,
  Minus,
  Play,
  Check,
  Copy,
  MessageSquare,
  LineChart,
  Palette,
  HelpCircle,
  Database,
  Zap,
  Monitor,
  Smartphone,
  Settings,
  Server
} from 'lucide-react';

interface IconProps {
  name: string;
  className?: string;
}

export const IconRenderer: React.FC<IconProps> = ({ name, className = "w-6 h-6" }) => {
  switch (name) {
    case 'Cpu': return <Cpu className={className} />;
    case 'TrendingUp': return <TrendingUp className={className} />;
    case 'BrainCircuit': return <BrainCircuit className={className} />;
    case 'Workflow': return <Workflow className={className} />;
    case 'Layers': return <Layers className={className} />;
    case 'BookOpenCheck': return <BookOpenCheck className={className} />;
    case 'Activity': return <Activity className={className} />;
    case 'BarChart3': return <BarChart3 className={className} />;
    case 'Sparkles': return <Sparkles className={className} />;
    case 'Building2': return <Building2 className={className} />;
    case 'Building': return <Building className={className} />;
    case 'Landmark': return <Landmark className={className} />;
    case 'Scale': return <Scale className={className} />;
    case 'Stethoscope': return <Stethoscope className={className} />;
    case 'Factory': return <Factory className={className} />;
    case 'Sprout': return <Sprout className={className} />;
    case 'GraduationCap': return <GraduationCap className={className} />;
    case 'ShoppingBag': return <ShoppingBag className={className} />;
    case 'Rocket': return <Rocket className={className} />;
    case 'Target': return <Target className={className} />;
    case 'Users': return <Users className={className} />;
    case 'Hourglass': return <Hourglass className={className} />;
    case 'Maximize2': return <Maximize2 className={className} />;
    case 'Lock': return <Lock className={className} />;
    case 'Award': return <Award className={className} />;
    case 'Shuffle': return <Shuffle className={className} />;
    case 'RefreshCw': return <RefreshCw className={className} />;
    case 'ShieldCheck': return <ShieldCheck className={className} />;
    case 'Compass': return <Compass className={className} />;
    case 'HeartHandshake': return <HeartHandshake className={className} />;
    case 'ChevronRight': return <ChevronRight className={className} />;
    case 'ChevronLeft': return <ChevronLeft className={className} />;
    case 'ChevronDown': return <ChevronDown className={className} />;
    case 'ChevronUp': return <ChevronUp className={className} />;
    case 'ArrowUpRight': return <ArrowUpRight className={className} />;
    case 'Menu': return <Menu className={className} />;
    case 'X': return <X className={className} />;
    case 'Globe': return <Globe className={className} />;
    case 'Network': return <Network className={className} />;
    case 'CheckCircle2': return <CheckCircle2 className={className} />;
    case 'CheckCircle': return <CheckCircle className={className} />;
    case 'FileText': return <FileText className={className} />;
    case 'Send': return <Send className={className} />;
    case 'Linkedin': return <Linkedin className={className} />;
    case 'Instagram': return <Instagram className={className} />;
    case 'Twitter': return <Twitter className={className} />;
    case 'Github': return <Github className={className} />;
    case 'Mail': return <Mail className={className} />;
    case 'Phone': return <Phone className={className} />;
    case 'MapPin': return <MapPin className={className} />;
    case 'ExternalLink': return <ExternalLink className={className} />;
    case 'ArrowRight': return <ArrowRight className={className} />;
    case 'Code2': return <Code2 className={className} />;
    case 'Code': return <Code className={className} />;
    case 'Layout': return <Layout className={className} />;
    case 'DollarSign': return <DollarSign className={className} />;
    case 'Search': return <Search className={className} />;
    case 'UserCheck': return <UserCheck className={className} />;
    case 'Shield': return <Shield className={className} />;
    case 'Clock': return <Clock className={className} />;
    case 'Star': return <Star className={className} />;
    case 'Plus': return <Plus className={className} />;
    case 'Minus': return <Minus className={className} />;
    case 'Play': return <Play className={className} />;
    case 'Check': return <Check className={className} />;
    case 'Copy': return <Copy className={className} />;
    case 'MessageSquare': return <MessageSquare className={className} />;
    case 'LineChart': return <LineChart className={className} />;
    case 'Palette': return <Palette className={className} />;
    case 'HelpCircle': return <HelpCircle className={className} />;
    case 'Database': return <Database className={className} />;
    case 'Zap': return <Zap className={className} />;
    case 'Monitor': return <Monitor className={className} />;
    case 'Smartphone': return <Smartphone className={className} />;
    case 'Settings': return <Settings className={className} />;
    case 'Server': return <Server className={className} />;
    default: return <Sparkles className={className} />;
  }
};
