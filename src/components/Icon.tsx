import {
  ArrowRight, ArrowRightLeft, BadgeCheck, BarChart3, BookOpen, Boxes, Building2, Calculator, Calendar, Check,
  Clapperboard, Clock, Cloud, Code2, CreditCard, Cpu, Database, FileBarChart, FileText, Gauge, Globe, Handshake,
  Image as ImageIcon, Landmark, Layers, LineChart, Lock, Megaphone, MessageCircle, Package, PiggyBank, QrCode,
  Receipt, Rocket, Search, Server, ShieldCheck, ShoppingBag, Sparkles, Store, Target, TrendingUp, Truck, Users,
  Utensils, Wallet, Workflow, Wrench, Zap, Compass, Heart, Layout, Smartphone, Plug, Briefcase, Scale, MapPin,
  Bot, BrainCircuit, WandSparkles, DatabaseZap, ServerCog, CloudCog, Blocks, GitBranch, ScanSearch,
  PlugZap, UsersRound, ChartNoAxesCombined, PanelsTopLeft, UserRoundCheck, SearchCheck, Percent, WifiOff, Tag, Eye,
  IndianRupee, Infinity as InfinityIcon, Camera, Coffee, Palette, Repeat, Magnet, Trophy, Map, Lightbulb,
  FolderCheck, Sprout, Monitor, Headphones, Settings2, Star, TriangleAlert,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  "arrow-right": ArrowRight, "arrow-right-left": ArrowRightLeft, badge: BadgeCheck, "bar-chart": BarChart3,
  "book-open": BookOpen, boxes: Boxes, building: Building2, calculator: Calculator, calendar: Calendar, check: Check,
  clapperboard: Clapperboard, clock: Clock, cloud: Cloud, code: Code2, "credit-card": CreditCard, cpu: Cpu,
  database: Database, "file-bar-chart": FileBarChart, file: FileText, gauge: Gauge, globe: Globe, handshake: Handshake,
  image: ImageIcon, landmark: Landmark, layers: Layers, "line-chart": LineChart, lock: Lock, megaphone: Megaphone,
  message: MessageCircle, package: Package, "piggy-bank": PiggyBank, "qr-code": QrCode, receipt: Receipt,
  rocket: Rocket, search: Search, server: Server, shield: ShieldCheck, "shopping-bag": ShoppingBag, sparkles: Sparkles,
  store: Store, target: Target, "trending-up": TrendingUp, truck: Truck, users: Users, utensils: Utensils,
  wallet: Wallet, workflow: Workflow, wrench: Wrench, zap: Zap, compass: Compass, heart: Heart, layout: Layout,
  phone: Smartphone, plug: Plug, briefcase: Briefcase, scale: Scale, pin: MapPin,
  bot: Bot, "brain-circuit": BrainCircuit, "wand-sparkles": WandSparkles, "database-zap": DatabaseZap,
  "server-cog": ServerCog, "cloud-cog": CloudCog, blocks: Blocks, "git-branch": GitBranch,
  "scan-search": ScanSearch, "plug-zap": PlugZap, "users-round": UsersRound, "chart-combined": ChartNoAxesCombined,
  panels: PanelsTopLeft, "user-check": UserRoundCheck, "search-check": SearchCheck,
  percent: Percent, "wifi-off": WifiOff, tag: Tag, eye: Eye, "indian-rupee": IndianRupee, infinity: InfinityIcon,
  camera: Camera, coffee: Coffee, palette: Palette, repeat: Repeat, magnet: Magnet, trophy: Trophy, map: Map,
  lightbulb: Lightbulb, "folder-check": FolderCheck, sprout: Sprout, monitor: Monitor, headphones: Headphones,
  settings: Settings2, star: Star, alert: TriangleAlert,
};

export function Icon({ name, className = "size-[18px]", strokeWidth = 1.75 }: { name: string; className?: string; strokeWidth?: number }) {
  const C = ICONS[name] ?? Sparkles;
  return <C className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}

export function IconTile({ name, bg = "var(--color-ice)", color = "var(--color-night)" }: { name: string; bg?: string; color?: string }) {
  return (
    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg" style={{ background: bg, color }}>
      <Icon name={name} className="size-[22px]" />
    </span>
  );
}
