import {
  Globe, Hand, Sparkles, Lightbulb, Target, Bot, Telescope, Glasses, FlaskConical, Trees, Baby, Music, Trophy,
  MonitorPlay, Tablet, Languages, CodeXml, ClipboardList, Cpu, Scale, Wrench, BadgeCheck, FileText, Truck, Radar,
  ShieldCheck, GraduationCap, BookOpen, Landmark, Building2, School, Handshake, type LucideIcon,
} from 'lucide-react'

const map: Record<string, LucideIcon> = {
  Globe, Hand, Sparkles, Lightbulb, Target, Bot, Telescope, Glasses, FlaskConical, Trees, Baby, Music, Trophy,
  MonitorPlay, Tablet, Languages, CodeXml, ClipboardList, Cpu, Scale, Wrench, BadgeCheck, FileText, Truck, Radar,
  ShieldCheck, GraduationCap, BookOpen, Landmark, Building2, School, Handshake,
}

export function Icon({ name, className }: { name: string; className?: string }) {
  const C = map[name] ?? Sparkles
  return <C className={className} aria-hidden="true" strokeWidth={1.75} />
}
