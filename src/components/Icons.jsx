const Svg = ({ size = 22, strokeWidth = 1.6, children, filled = false, ...rest }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor"
    strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>
    {children}
  </svg>
)

export const SearchIcon = props => <Svg {...props}><circle cx="10.5" cy="10.5" r="6.5" /><path d="m20 20-4.6-4.6" /></Svg>
export const UserIcon = props => <Svg {...props}><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5" /></Svg>
export const HeartIcon = ({ filled, ...props }) => (
  <Svg filled={filled} {...props}><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 7.5 2.4C19.5 15.4 12 20 12 20Z" /></Svg>
)
export const BagIcon = props => <Svg {...props}><path d="M5 8h14l-1 13H6L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></Svg>
export const ChevronDown = props => <Svg {...props}><path d="m6 9 6 6 6-6" /></Svg>
export const ChevronLeft = props => <Svg {...props}><path d="m15 6-6 6 6 6" /></Svg>
export const ChevronRight = props => <Svg {...props}><path d="m9 6 6 6-6 6" /></Svg>
export const CloseIcon = props => <Svg {...props}><path d="M6 6l12 12M18 6 6 18" /></Svg>
export const ExpandIcon = props => <Svg {...props}><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5M4 4l6 6M20 4l-6 6M4 20l6-6M20 20l-6-6" /></Svg>
export const TrashIcon = props => <Svg {...props}><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6" /></Svg>
export const ShareIcon = props => <Svg {...props}><circle cx="18" cy="5" r="2.5" /><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="19" r="2.5" /><path d="m8.2 10.8 7.6-4.4M8.2 13.2l7.6 4.4" /></Svg>
export const PlayIcon = props => <Svg filled {...props}><path d="M8 5v14l11-7L8 5Z" /></Svg>
export const PlayCircleIcon = props => <Svg {...props}><circle cx="12" cy="12" r="9.5" /><path d="M10 8.5v7l5.5-3.5L10 8.5Z" fill="currentColor" /></Svg>
export const PauseIcon = props => <Svg filled {...props}><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /></Svg>
export const ArrowUpIcon = props => <Svg {...props}><path d="M12 19V5M5 12l7-7 7 7" /></Svg>
export const MenuIcon = props => <Svg {...props}><path d="M4 7h16M4 12h16M4 17h16" /></Svg>
export const FilterIcon = props => <Svg {...props}><path d="M4 6h16M7 12h10M10 18h4" /></Svg>
export const StarIcon = props => <Svg filled strokeWidth={0} {...props}><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z" /></Svg>
export const VolumeIcon = props => <Svg {...props}><path d="M4 10v4h4l5 4V6L8 10H4ZM16.5 8.5a5 5 0 0 1 0 7" /></Svg>

export const InstagramIcon = props => <Svg {...props}><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r=".8" fill="currentColor" /></Svg>
export const FacebookIcon = props => <Svg {...props}><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8Z" /></Svg>
export const XLogoIcon = props => <Svg {...props}><path d="M4 4l16 16M20 4 4 20" /></Svg>
export const YoutubeIcon = props => <Svg {...props}><rect x="2.5" y="6" width="19" height="12" rx="3.5" /><path d="m10.5 9.5 4 2.5-4 2.5v-5Z" /></Svg>
export const SnapchatIcon = props => <Svg {...props}><path d="M12 3.5c3 0 4.8 2.3 4.8 5v2.3l1.8.4-.9 1.6c.6 1.6 2 2.6 3.3 3-1 .8-2.3.8-3 1.5-.3.8-.4 1.4-1.4 1.2-1.3-.2-2.3.5-3.4 1.4-.8.6-1.6.6-2.4 0-1.1-.9-2.1-1.6-3.4-1.4-1 .2-1.1-.4-1.4-1.2-.7-.7-2-.7-3-1.5 1.3-.4 2.7-1.4 3.3-3l-.9-1.6 1.8-.4V8.5c0-2.7 1.8-5 4.8-5Z" /></Svg>
