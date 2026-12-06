// One icon registry. Add an icon here once; use it everywhere as <Icon name="…" />.
import Calendar from '@lucide/svelte/icons/calendar';
import MapPin from '@lucide/svelte/icons/map-pin';
import Route from '@lucide/svelte/icons/route';
import Trophy from '@lucide/svelte/icons/trophy';
import Clock from '@lucide/svelte/icons/clock';
import Mail from '@lucide/svelte/icons/mail';
import Phone from '@lucide/svelte/icons/phone';
import User from '@lucide/svelte/icons/user';
import Users from '@lucide/svelte/icons/users';
import Menu from '@lucide/svelte/icons/menu';
import X from '@lucide/svelte/icons/x';
import ChevronDown from '@lucide/svelte/icons/chevron-down';
import ChevronLeft from '@lucide/svelte/icons/chevron-left';
import ChevronRight from '@lucide/svelte/icons/chevron-right';
import Sun from '@lucide/svelte/icons/sun';
import Moon from '@lucide/svelte/icons/moon';
import Monitor from '@lucide/svelte/icons/monitor';
import Languages from '@lucide/svelte/icons/languages';
import Check from '@lucide/svelte/icons/check';
import CircleCheck from '@lucide/svelte/icons/circle-check';
import CircleAlert from '@lucide/svelte/icons/circle-alert';
import Info from '@lucide/svelte/icons/info';
import Play from '@lucide/svelte/icons/play';
import Camera from '@lucide/svelte/icons/camera';
import Shirt from '@lucide/svelte/icons/shirt';
import Ticket from '@lucide/svelte/icons/ticket';
import Flag from '@lucide/svelte/icons/flag';
import Gift from '@lucide/svelte/icons/gift';
import Loader from '@lucide/svelte/icons/loader-circle';
import Medal from '@lucide/svelte/icons/medal';
import Droplet from '@lucide/svelte/icons/droplet';
import ArrowLeft from '@lucide/svelte/icons/arrow-left';
import Images from '@lucide/svelte/icons/images';
import Map from '@lucide/svelte/icons/map';
import Lock from '@lucide/svelte/icons/lock';
import IdCard from '@lucide/svelte/icons/id-card';
import HeartPulse from '@lucide/svelte/icons/heart-pulse';
import House from '@lucide/svelte/icons/house';

export const ICONS = {
	calendar: Calendar,
	pin: MapPin,
	route: Route,
	trophy: Trophy,
	clock: Clock,
	mail: Mail,
	phone: Phone,
	user: User,
	users: Users,
	menu: Menu,
	close: X,
	'chevron-down': ChevronDown,
	'chevron-left': ChevronLeft,
	'chevron-right': ChevronRight,
	sun: Sun,
	moon: Moon,
	system: Monitor,
	language: Languages,
	check: Check,
	success: CircleCheck,
	alert: CircleAlert,
	info: Info,
	play: Play,
	instagram: Camera,
	shirt: Shirt,
	ticket: Ticket,
	flag: Flag,
	gift: Gift,
	loader: Loader,
	medal: Medal,
	water: Droplet,
	back: ArrowLeft,
	images: Images,
	map: Map,
	lock: Lock,
	'id-card': IdCard,
	emergency: HeartPulse,
	home: House
} as const;

export type IconName = keyof typeof ICONS;
