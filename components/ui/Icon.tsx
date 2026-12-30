import {
  Accessibility, ArrowLeftRight, Blocks, BookOpen, Bot, Box, Brain, Bug, CircleCheck, Code, Coffee, Database,
  Fingerprint, Flame, GitBranch, GraduationCap, Hammer, HardDrive, Layers, MapPin, Network, NotebookPen, RefreshCw, SquareKanban, MessageSquare, Monitor, Package, PenTool, Play, Plug,
  Rocket, ScanSearch, Search, Send, Server, Share2, ShieldCheck, Smartphone, Sparkles, Store, Terminal, Users,
  WandSparkles, Waves, Webhook, WifiOff, Workflow, Zap, type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  accessibility: Accessibility, blueprint: Network, board: SquareKanban, cycle: RefreshCw, drive: HardDrive, map: MapPin, notebook: NotebookPen, arrows: ArrowLeftRight, blocks: Blocks, book: BookOpen, bot: Bot, box: Box,
  brain: Brain, bug: Bug, check: CircleCheck, code: Code, coffee: Coffee, database: Database,
  fingerprint: Fingerprint, flame: Flame, git: GitBranch, graduation: GraduationCap, hammer: Hammer, layers: Layers,
  message: MessageSquare, monitor: Monitor, package: Package, pen: PenTool, play: Play, plug: Plug, rocket: Rocket,
  scan: ScanSearch, search: Search, send: Send, server: Server, share: Share2, shield: ShieldCheck,
  smartphone: Smartphone, sparkles: Sparkles, store: Store, terminal: Terminal, users: Users, wand: WandSparkles,
  waves: Waves, webhook: Webhook, wifiOff: WifiOff, workflow: Workflow, zap: Zap,
};

/** Looks up a Lucide icon by the short name used in the data files. */
export function Icon({ name, size = 18 }: { name: string; size?: number }) {
  const Glyph = icons[name] ?? Code;
  return <Glyph size={size} strokeWidth={1.8} aria-hidden="true" />;
}
