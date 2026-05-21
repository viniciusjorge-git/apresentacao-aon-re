// FL Portal — Icon set (custom, simple line icons)
// 24x24 viewBox, stroke-based, currentColor.

const Icon = ({ d, size = 18, sw = 1.6, ...rest }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth={sw}
       strokeLinecap="round" strokeLinejoin="round" {...rest}>
    {d}
  </svg>
);

const IconHome = (p) => <Icon {...p} d={<><path d="M3.5 11 12 4l8.5 7" /><path d="M5.5 10v9h5v-5h3v5h5v-9" /></>} />;
const IconDash = (p) => <Icon {...p} d={<><rect x="3.5" y="3.5" width="7" height="9" rx="1.5"/><rect x="3.5" y="14.5" width="7" height="6" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="6" rx="1.5"/><rect x="13.5" y="11.5" width="7" height="9" rx="1.5"/></>} />;
const IconQuote = (p) => <Icon {...p} d={<><path d="M5 4h10l4 4v12H5z" /><path d="M15 4v4h4" /><path d="M8.5 12h7M8.5 16h5" /></>} />;
const IconPolicy = (p) => <Icon {...p} d={<><path d="M12 3 4 6v6c0 4.5 3.4 7.7 8 9 4.6-1.3 8-4.5 8-9V6z" /><path d="m9 12 2 2 4-4" /></>} />;
const IconPay = (p) => <Icon {...p} d={<><rect x="3" y="6" width="18" height="13" rx="2" /><path d="M3 10h18" /><path d="M7 15h3" /></>} />;
const IconClaim = (p) => <Icon {...p} d={<><path d="M12 3 3 7v6c0 4.5 3 7.5 9 11 6-3.5 9-6.5 9-11V7z" /><path d="M12 8v5" /><path d="M12 16v.01" /></>} />;
const IconSettings = (p) => <Icon {...p} d={<><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" /></>} />;

const IconSearch = (p) => <Icon {...p} d={<><circle cx="11" cy="11" r="6.5" /><path d="m20 20-3.5-3.5" /></>} />;
const IconBell = (p) => <Icon {...p} d={<><path d="M6 9a6 6 0 1 1 12 0c0 4 2 5 2 6H4c0-1 2-2 2-6z" /><path d="M10 19a2 2 0 0 0 4 0" /></>} />;
const IconPlus = (p) => <Icon {...p} d={<><path d="M12 5v14M5 12h14" /></>} />;
const IconArrow = (p) => <Icon {...p} d={<><path d="M5 12h14M13 6l6 6-6 6" /></>} />;
const IconArrowUp = (p) => <Icon {...p} d={<><path d="M7 14l5-5 5 5" /></>} />;
const IconArrowDown = (p) => <Icon {...p} d={<><path d="M7 10l5 5 5-5" /></>} />;
const IconDown = (p) => <Icon {...p} d={<><path d="m6 9 6 6 6-6" /></>} />;
const IconCheck = (p) => <Icon {...p} d={<><path d="m5 12 5 5 9-10" /></>} />;
const IconClock = (p) => <Icon {...p} d={<><circle cx="12" cy="12" r="8.5" /><path d="M12 7v5l3 2" /></>} />;
const IconMore = (p) => <Icon {...p} d={<><circle cx="6" cy="12" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/><circle cx="18" cy="12" r="1.2" fill="currentColor"/></>} />;
const IconFilter = (p) => <Icon {...p} d={<><path d="M3 6h18M6 12h12M10 18h4"/></>} />;
const IconDownload = (p) => <Icon {...p} d={<><path d="M12 4v11m0 0-4-4m4 4 4-4" /><path d="M5 19h14" /></>} />;
const IconUpload = (p) => <Icon {...p} d={<><path d="M12 16V5m0 0L8 9m4-4 4 4" /><path d="M5 19h14" /></>} />;
const IconBuilding = (p) => <Icon {...p} d={<><rect x="4" y="3" width="11" height="18" rx="1"/><path d="M15 9h5v12h-5"/><path d="M8 7h3M8 11h3M8 15h3"/></>} />;
const IconChart = (p) => <Icon {...p} d={<><path d="M4 19h16"/><path d="M7 16V9m5 7V5m5 11v-7"/></>} />;
const IconEye = (p) => <Icon {...p} d={<><path d="M1.5 12s4-7 10.5-7 10.5 7 10.5 7-4 7-10.5 7S1.5 12 1.5 12z"/><circle cx="12" cy="12" r="3"/></>} />;
const IconEyeOff = (p) => <Icon {...p} d={<><path d="M3 3l18 18"/><path d="M10.6 6.2A10.5 10.5 0 0 1 12 6c6.5 0 10.5 6 10.5 6a14 14 0 0 1-3.5 4M6 7.5C3.5 9.4 1.5 12 1.5 12s4 6 10.5 6c1.8 0 3.4-.5 4.8-1.3"/><path d="M9.6 9.6A3 3 0 0 0 12 15a3 3 0 0 0 2.4-1.2"/></>} />;
const IconShield = (p) => <Icon {...p} d={<><path d="M12 3 4 6v6c0 4.5 3.4 7.7 8 9 4.6-1.3 8-4.5 8-9V6z"/></>} />;
const IconBriefcase = (p) => <Icon {...p} d={<><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/></>} />;
const IconCalendar = (p) => <Icon {...p} d={<><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/></>} />;
const IconLogo = (p) => <Icon {...p} sw={1.8} d={<><path d="M4 20V8l8-4 8 4v12"/><path d="M4 14h16"/></>} />;

Object.assign(window, {
  Icon, IconHome, IconDash, IconQuote, IconPolicy, IconPay, IconClaim, IconSettings,
  IconSearch, IconBell, IconPlus, IconArrow, IconArrowUp, IconArrowDown, IconDown,
  IconCheck, IconClock, IconMore, IconFilter, IconDownload, IconUpload, IconBuilding,
  IconChart, IconEye, IconEyeOff, IconShield, IconBriefcase, IconCalendar, IconLogo,
});
