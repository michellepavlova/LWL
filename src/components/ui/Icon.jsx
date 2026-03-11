import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  BookOpen,
  Calendar,
  CheckCircle,
  ChevronRight,
  Edit3,
  FileText,
  Globe,
  History,
  Home,
  Inbox,
  Lock,
  PlusCircle,
  Settings,
  User,
  Users,
  Wallet,
} from "lucide-react";
import { N } from "../../constants/theme";

export const ICON_MAP = {
  wallet: Wallet, topup: PlusCircle, history: History, person: User,
  classes: Users, book: BookOpen, chevron: ChevronRight, back: ArrowLeft,
  check: CheckCircle, up: ArrowUp, down: ArrowDown, note: FileText,
  calendar: Calendar, lock: Lock, globe: Globe, compose: Edit3,
  home: Home, inbox: Inbox, settings: Settings,
};

export const Ico = ({ name, size = 16, color = N[600] }) => {
  const C = ICON_MAP[name];
  if (!C) return null;
  return <C size={size} color={color} strokeWidth={1.5} style={{ display: "block", flexShrink: 0 }} />;
};
