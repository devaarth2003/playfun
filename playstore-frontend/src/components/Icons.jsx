import React from 'react';

const IconBase = ({ svgContent, ...props }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        {svgContent}
    </svg>
);

export const HomeIcon = (p) => <IconBase {...p} svgContent={<><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></>} />;
export const HeartIcon = (p) => <IconBase {...p} svgContent={<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />} />;
export const LibraryIcon = (p) => <IconBase {...p} svgContent={<><path d="m16 6 4 14" /><path d="M12 6v14" /><path d="M8 8v12" /><path d="M4 4v16" /></>} />;
export const DownloadIcon = (p) => <IconBase {...p} svgContent={<><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" x2="12" y1="15" y2="3" /></>} />;

export const SwordIcon = (p) => <IconBase {...p} svgContent={<><path d="M14.5 17.5 3 6V3h3l11.5 11.5" /><path d="M13 19l6-6" /><path d="M16 16l4 4" /><path d="M19 21l2-2" /></>} />;
export const ShieldIcon = (p) => <IconBase {...p} svgContent={<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />} />;
export const TargetIcon = (p) => <IconBase {...p} svgContent={<><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></>} />;
export const CarIcon = (p) => <IconBase {...p} svgContent={<><path d="M14 16H9m10 0h3v-3.15a1 1 0 0 0-.84-.99L16 11l-2.7-3.6a2 2 0 0 0-1.6-.8H9.3a2 2 0 0 0-1.6.8L5 11l-5.16.86a1 1 0 0 0-.84.99V16h3" /><circle cx="6.5" cy="16.5" r="2.5" /><circle cx="16.5" cy="16.5" r="2.5" /></>} />;
export const UsersIcon = (p) => <IconBase {...p} svgContent={<><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></>} />;
export const BallIcon = (p) => <IconBase {...p} svgContent={<><circle cx="12" cy="12" r="10" /><path d="M12 12a4.5 4.5 0 0 0-4.5 4.5M12 12a4.5 4.5 0 0 1 4.5-4.5M12 12a4.5 4.5 0 0 1-4.5-4.5M12 12a4.5 4.5 0 0 0 4.5 4.5" /></>} />;
export const PuzzleIcon = (p) => <IconBase {...p} svgContent={<path d="M19.439 7.85c-.049.322.059.648.289.878l1.568 1.568c.47.47.706 1.087.706 1.704s-.235 1.233-.706 1.704l-1.611 1.611a.98.98 0 0 0-.288.877l.135.882c.178 1.16-.188 2.348-1.006 3.166-.818.818-2.006 1.184-3.166 1.006l-.882-.135a.98.98 0 0 0-.877.288l-1.611 1.611c-.47.47-1.087.706-1.704.706s-1.234-.235-1.704-.706l-1.568-1.568a.98.98 0 0 0-.878-.289l-.882.135c-1.16.178-2.348-.188-3.166-1.006-.818-.818-1.184-2.006-1.006-3.166l.135-.882a.98.98 0 0 0-.288-.877l-1.611-1.611c-.47-.47-.706-1.087-.706-1.704s.235-1.233.706-1.704l1.568-1.568c.23-.23.338-.556.289-.878l-.135-.882c-.178-1.16.188-2.348 1.006-3.166.818-.818 2.006-1.184 3.166-1.006l.882.135c.322.049.648-.059.878-.289l1.568-1.568c.47-.47 1.087-.706 1.704-.706s1.233.235 1.704.706l1.611 1.611c.23.23.556.338.877.288l.882-.135c1.16-.178 2.348.188 3.166 1.006.818.818 1.184 2.006 1.006 3.166z" />} />;
export const BuildingIcon = (p) => <IconBase {...p} svgContent={<><rect width="16" height="20" x="4" y="2" rx="2" ry="2" /><path d="M9 22v-4h6v4" /><path d="M8 6h.01" /><path d="M16 6h.01" /><path d="M12 6h.01" /><path d="M12 10h.01" /><path d="M12 14h.01" /><path d="M16 10h.01" /><path d="M16 14h.01" /><path d="M8 10h.01" /><path d="M8 14h.01" /></>} />;
export const MapIcon = (p) => <IconBase {...p} svgContent={<><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" /><line x1="9" x2="9" y1="3" y2="18" /><line x1="15" x2="15" y1="6" y2="21" /></>} />;

export const SettingsIcon = (p) => <IconBase {...p} svgContent={<><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" /><circle cx="12" cy="12" r="3" /></>} />;
export const HelpIcon = (p) => <IconBase {...p} svgContent={<><circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><line x1="12" x2="12.01" y1="17" y2="17" /></>} />;

export const SearchIcon = (p) => <IconBase {...p} svgContent={<><circle cx="11" cy="11" r="8" /><line x1="21" x2="16.65" y1="21" y2="16.65" /></>} />;
export const BellIcon = (p) => <IconBase {...p} svgContent={<><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" /></>} />;
export const MenuIcon = (p) => <IconBase {...p} svgContent={<><line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="6" y2="6" /><line x1="4" x2="20" y1="18" y2="18" /></>} />;
