// Icons.jsx
// Re-export commonly used icons from react-icons
// All icon exports are available for use across components

import {
  HiEnvelope,
  HiChatBubbleLeftRight,
  HiSun,
  HiMoon,
  HiCheckBadge,
  HiChevronUp,
  HiChevronDown,
  HiChevronLeft,
  HiChevronRight,
  HiBriefcase,
  HiCalendar,
  HiMicrophone,
  HiComputerDesktop,
  HiCodeBracket,
  HiCircleStack,
  HiWrenchScrewdriver,
  HiCog6Tooth,
  HiUser,
  HiEye,
  HiHeart,
  HiOutlineHeart,
  HiMapPin,
  HiHandThumbUp,
  HiDevicePhoneMobile,
  HiSquares2X2,
  HiTableCells,
  HiViewColumns,
  HiServerStack
} from 'react-icons/hi2'

import { 
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaRocket,
  FaTrophy,
  FaGlobe,
  FaMicrosoft,
  FaStar,
  FaArrowUpRightFromSquare,
  FaFolder,
  FaJava
} from 'react-icons/fa6'

import { 
  SiJavascript,
  SiTypescript,
  SiHtml5,
  SiCss,
  SiPhp,
  SiPython,
  SiC,
  SiCplusplus,
  SiDotnet,
  SiNodedotjs,
  SiLaravel,
  SiComposer,
  SiReact,
  SiMysql,
  SiPostgresql,
  SiFirebase,
  SiGithub,
  SiMapbox,
  SiDiscord,
  SiPostman,
  SiPycharm,
  SiAndroidstudio,
  SiShopify,
  SiKotlin,
  SiDart,
  SiFlutter,
  SiSqlite,
  SiWordpress,
  SiNextdotjs,
  SiRust,
  SiVuedotjs,
  SiTailwindcss,
  SiLivewire,
  SiAlpinedotjs,
  SiDocker,
  SiNginx,
  SiUbuntu,
  SiGithubactions,
  SiCloudflare,
  SiFortinet,
  SiSupabase
} from 'react-icons/si'

import { VscAzure } from 'react-icons/vsc'

// ---------------------
// General Icons
// ---------------------
export const EmailIcon = HiEnvelope
export const MessageIcon = HiChatBubbleLeftRight
export const PhoneIcon = HiDevicePhoneMobile
export const SunIcon = HiSun
export const MoonIcon = HiMoon
export const VerifiedIcon = HiCheckBadge
export const ChevronUpIcon = HiChevronUp
export const ChevronDownIcon = HiChevronDown
export const ChevronLeftIcon = HiChevronLeft
export const ChevronRightIcon = HiChevronRight
export const BriefcaseIcon = HiBriefcase
export const CalendarIcon = HiCalendar
export const MicrophoneIcon = HiMicrophone
export const MonitorIcon = HiComputerDesktop
export const CodeIcon = HiCodeBracket
export const DatabaseIcon = HiCircleStack
export const ToolIcon = HiWrenchScrewdriver
export const SettingsIcon = HiCog6Tooth
export const ServerIcon = HiServerStack
export const UserIcon = HiUser
export const EyeIcon = HiEye
export const HeartIcon = HiHeart
export const HeartOutlineIcon = HiOutlineHeart
export const LocationIcon = HiMapPin
export const ThumbsUpIcon = HiHandThumbUp
export const RocketIcon = FaRocket
export const TrophyIcon = FaTrophy
export const GlobeIcon = FaGlobe
export const StarIcon = FaStar
export const ExternalLinkIcon = FaArrowUpRightFromSquare
export const FolderIcon = FaFolder
export const JavaIcon = FaJava
export const GridIcon = HiSquares2X2
export const TableIcon = HiTableCells
export const CarouselIcon = HiViewColumns

// ---------------------
// Social Icons
// ---------------------
export const GithubIcon = FaGithub
export const LinkedInIcon = FaLinkedin
export const FacebookIcon = FaFacebook

// ---------------------
// Technology icon mapper
// ---------------------
export const getTechIcon = (tech) => {
  const iconMap = {
    // Languages
    'C': SiC,
    'C++': SiCplusplus,
    'C#': SiDotnet,
    'Asp.Net': SiDotnet,
    'PHP': SiPhp,
    'JS': SiJavascript,
    'HTML': SiHtml5,
    'CSS': SiCss,
    'Python': SiPython,
    'Kotlin': SiKotlin,
    'Dart': SiDart,
    'Java': FaJava,
    'TypeScript': SiTypescript,
    'Rust': SiRust,

    // Frameworks
    'Node': SiNodedotjs,
    'Laravel': SiLaravel,
    'Composer': SiComposer,
    'React native': SiReact,
    'Liquid (Shopify)': SiShopify,
    'Flutter': SiFlutter,
    'Wordpress': SiWordpress,
    'React': SiReact,
    'Next.js': SiNextdotjs,
    'Vue.js': SiVuedotjs,
    'Tailwind CSS': SiTailwindcss,
    'Livewire': SiLivewire,
    'Alpine.js': SiAlpinedotjs,

    // Servers & DevOps
    'Ubuntu Linux': SiUbuntu,
    'Nginx': SiNginx,
    'Docker': SiDocker,
    'GitHub Actions': SiGithubactions,
    'Microsoft Azure': VscAzure,
    'Fortinet Firewall': SiFortinet,
    'Cloudflare': SiCloudflare,

    // Databases
    'Mysql': SiMysql,
    'Postgres': SiPostgresql,
    'Firebase': SiFirebase,
    'SQLite': SiSqlite,
    'Supabase': SiSupabase,

    // Tools
    'Github': SiGithub,
    'Git': SiGithub,
    'VsCode': HiComputerDesktop,           // fallback
    'Visual Studio 2019': HiComputerDesktop, // fallback
    'Mapbox': SiMapbox,
    'Discord': SiDiscord,
    'Postman': SiPostman,
    'Ms Teams': FaMicrosoft,
    'Pycharm': SiPycharm,
    'Android Studio': SiAndroidstudio,
    'Oracle Virtual Box': HiComputerDesktop,
  }

  return iconMap[tech] || HiCodeBracket
}
