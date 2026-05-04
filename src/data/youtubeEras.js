/**
 * YouTube UI Eras — based on actual Wayback Machine screenshots
 * Each era has pixel-accurate colors, typography, and layout features
 */

export const YT_ERAS = [
  {
    id: 'pre-youtube',
    name: 'Pre-YouTube Era',
    years: [1960, 2004],
    // No YouTube existed — show old-web placeholder
    isPreYT: true,
    pageBg: '#f0f0f0',
    headerBg: '#333333',
    headerText: '#ffffff',
    navBg: '#dddddd',
    navText: '#000000',
    bodyFont: '"Times New Roman", Times, serif',
    bodySize: '16px',
    textPrimary: '#000000',
    textSecondary: '#555555',
    linkColor: '#0000ee',
    borderColor: '#aaaaaa',
    navItems: [],
  },
  {
    id: 'classic',
    name: 'Classic YouTube',
    tagline: 'Broadcast Yourself™',
    years: [2005, 2008],
    // Colors from actual 2005-2008 Wayback snapshots
    pageBg: '#ffffff',
    headerBg: '#cc0000',
    headerText: '#ffffff',
    navBg: '#404040',
    navText: '#ffffff',
    bodyFont: 'Arial, sans-serif',
    bodySize: '13px',
    textPrimary: '#000000',
    textSecondary: '#666666',
    linkColor: '#0000cc',
    borderColor: '#cccccc',
    buttonBg: '#e8e8e8',
    buttonBorder: '#aaaaaa',
    subscribeBg: '#cc0000',
    subscribeText: '#fff',
    // Features true to era
    ratingType: 'stars',       // 5-star rating, not thumbs
    showThumbs: false,
    showLeftNav: false,
    showCommentBox: true,
    showFavorite: true,        // "Favorite" button (removed later)
    showFlag: true,            // "Flag" button
    showAddTo: true,           // "Add to" menu
    showShare: true,
    likeLabel: null,           // no like count — just stars
    showSubscribeCount: false,
    videoMaxWidth: 480,
    relatedStyle: 'list',      // list-style, not cards
    showTags: true,
    showCategory: true,
    logoType: 'broadcast',     // "YouTube" + "Broadcast Yourself" tagline
    playerBgColor: '#000000',
    viewsFormat: 'comma',      // "1,234 views"
    dateFormat: 'long',        // "January 05, 2006"
    showVideoInfo: true,
    searchBtnLabel: 'Search',
    navItems: ['Videos', 'Channels', 'Community'],
    sidebar: ['About This Video', 'Related Videos', 'More From This Channel'],
  },
  {
    id: 'thumbs',
    name: 'YouTube 2009–2011',
    tagline: 'Broadcast Yourself',
    years: [2009, 2011],
    pageBg: '#f8f8f8',
    headerBg: '#bb0000',
    headerText: '#ffffff',
    navBg: '#ffffff',
    navText: '#222222',
    bodyFont: 'Arial, sans-serif',
    bodySize: '13px',
    textPrimary: '#1a1a1a',
    textSecondary: '#717171',
    linkColor: '#1a0dab',
    borderColor: '#dddddd',
    buttonBg: '#f5f5f5',
    buttonBorder: '#cccccc',
    subscribeBg: '#bb0000',
    subscribeText: '#fff',
    ratingType: 'thumbs',
    showThumbs: true,
    showLeftNav: false,
    showFavorite: true,
    showFlag: true,
    showAddTo: true,
    showShare: true,
    likeLabel: 'Like',
    showSubscribeCount: false,
    videoMaxWidth: 640,
    relatedStyle: 'list',
    showTags: true,
    showCategory: true,
    logoType: 'broadcast',
    viewsFormat: 'comma',
    dateFormat: 'long',
    navItems: ['Videos', 'Channels', 'Shows', 'Movies'],
    sidebar: ['Related Videos', 'More From This User'],
  },
  {
    id: 'onechannel',
    name: 'YouTube One Channel',
    tagline: '',
    years: [2012, 2014],
    pageBg: '#f9f9f9',
    headerBg: '#e52d27',
    headerText: '#ffffff',
    navBg: '#ffffff',
    navText: '#282828',
    bodyFont: '"Roboto", Arial, sans-serif',
    bodySize: '14px',
    textPrimary: '#212121',
    textSecondary: '#606060',
    linkColor: '#065fd4',
    borderColor: '#e5e5e5',
    buttonBg: '#f5f5f5',
    buttonBorder: '#d3d3d3',
    subscribeBg: '#c00',
    subscribeText: '#fff',
    ratingType: 'thumbs-bar',  // thumbs + like bar
    showThumbs: true,
    showLeftNav: true,
    showFavorite: false,
    showFlag: false,
    showAddTo: true,
    showShare: true,
    likeLabel: 'Like',
    showSubscribeCount: true,
    videoMaxWidth: 854,
    relatedStyle: 'cards-small', // thumbnail cards
    showTags: false,
    showCategory: false,
    logoType: 'modern',
    viewsFormat: 'comma',
    dateFormat: 'long',
    navItems: ['Home', 'My Subscriptions', 'History', 'Watch Later', 'Browse channels'],
    sidebar: ['Up next', 'Autoplay'],
  },
  {
    id: 'material',
    name: 'YouTube Material Design',
    tagline: '',
    years: [2015, 2017],
    pageBg: '#f9f9f9',
    headerBg: '#ff0000',
    headerText: '#ffffff',
    navBg: '#ffffff',
    navText: '#282828',
    bodyFont: '"Roboto", Arial, sans-serif',
    bodySize: '14px',
    textPrimary: '#030303',
    textSecondary: '#606060',
    linkColor: '#065fd4',
    borderColor: '#e5e5e5',
    buttonBg: 'transparent',
    buttonBorder: 'none',
    subscribeBg: '#cc0000',
    subscribeText: '#fff',
    ratingType: 'thumbs-count', // thumbs with like count visible
    showThumbs: true,
    showLeftNav: true,
    showFavorite: false,
    showFlag: false,
    showAddTo: false,
    showShare: true,
    likeLabel: 'LIKE',
    showSubscribeCount: true,
    videoMaxWidth: 854,
    relatedStyle: 'cards',
    showTags: false,
    showCategory: false,
    logoType: 'new',          // New YouTube logo (2017)
    viewsFormat: 'abbrev',    // "1.2M views"
    dateFormat: 'relative',   // "3 years ago"
    navItems: ['Home', 'Trending', 'Subscriptions', 'Library', 'History'],
    sidebar: ['Up next', 'Autoplay on'],
  },
  {
    id: 'material-dark',
    name: 'YouTube Dark Theme',
    tagline: '',
    years: [2018, 2020],
    pageBg: '#181818',
    headerBg: '#202020',
    headerText: '#ffffff',
    navBg: '#202020',
    navText: '#f1f1f1',
    bodyFont: '"Roboto", Arial, sans-serif',
    bodySize: '14px',
    textPrimary: '#ffffff',
    textSecondary: '#aaaaaa',
    linkColor: '#3ea6ff',
    borderColor: '#303030',
    buttonBg: '#303030',
    buttonBorder: 'transparent',
    subscribeBg: '#cc0000',
    subscribeText: '#fff',
    ratingType: 'thumbs-count', // standard dark mode thumbs
    showThumbs: true,
    showLeftNav: true,
    showFavorite: false,
    showFlag: false,
    showAddTo: false,
    showShare: true,
    likeLabel: 'LIKE',
    showSubscribeCount: true,
    videoMaxWidth: 1280,
    relatedStyle: 'cards-dark',
    showTags: false,
    showCategory: false,
    logoType: 'new',
    viewsFormat: 'abbrev',
    dateFormat: 'relative',
    navItems: ['Home', 'Trending', 'Subscriptions', 'Library'],
    sidebar: ['Up next'],
    darkMode: true,
    roundedThumbnails: false, // sharp corners until 2021
  },
  {
    id: 'ambient-modern',
    name: 'YouTube Ambient Mode',
    tagline: '',
    years: [2021, 2026],
    pageBg: '#0f0f0f',
    headerBg: '#0f0f0f',
    headerText: '#ffffff',
    navBg: '#0f0f0f',
    navText: '#f1f1f1',
    bodyFont: '"Roboto", Arial, sans-serif',
    bodySize: '14px',
    textPrimary: '#f1f1f1',
    textSecondary: '#aaaaaa',
    linkColor: '#3ea6ff',
    borderColor: '#272727',
    buttonBg: 'rgba(255,255,255,0.1)',
    buttonBorder: 'transparent',
    subscribeBg: '#f1f1f1', // modern subscribe button is white/light gray
    subscribeText: '#0f0f0f',
    ratingType: 'thumbs-pill', // pill-shaped thumbs button (2021+ style)
    showThumbs: true,
    showLeftNav: true,
    showFavorite: false,
    showFlag: false,
    showAddTo: false,
    showShare: true,
    likeLabel: 'Like',
    showSubscribeCount: true,
    videoMaxWidth: 1280,
    relatedStyle: 'cards-dark',
    showTags: false,
    showCategory: false,
    logoType: 'new',
    viewsFormat: 'abbrev',
    dateFormat: 'relative',
    navItems: ['Home', 'Shorts', 'Subscriptions', 'Library'],
    sidebar: ['Up next'],
    darkMode: true,
    roundedThumbnails: true,  // 2021+ rounded corners
  },
];

export function getYTEra(year) {
  for (const era of [...YT_ERAS].reverse()) {
    if (year >= era.years[0] && year <= era.years[1]) return era;
  }
  return YT_ERAS[YT_ERAS.length - 1];
}

// Format view count per era style
export function formatViews(count, style) {
  if (style === 'abbrev') {
    if (count >= 1e9) return `${(count / 1e9).toFixed(1)}B views`;
    if (count >= 1e6) return `${(count / 1e6).toFixed(1)}M views`;
    if (count >= 1e3) return `${(count / 1e3).toFixed(0)}K views`;
    return `${count} views`;
  }
  return `${count.toLocaleString()} views`;
}

// Generate deterministic fake view count based on year + video score
export function fakeViewCount(year, score = 0.85) {
  const base = Math.floor((score * 1e8) + (2026 - year) * 500000);
  return Math.max(10000, base + (year * 1337) % 500000);
}

// Generate deterministic fake like count
export function fakeLikeCount(viewCount) {
  return Math.floor(viewCount * 0.042);
}

// Format upload date per era
export function formatUploadDate(year, style) {
  const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const day = ((year * 7) % 28) + 1;
  const month = months[(year * 3) % 12];
  if (style === 'relative') {
    const diff = 2026 - year;
    if (diff === 0) return 'this year';
    return `${diff} year${diff > 1 ? 's' : ''} ago`;
  }
  return `${month} ${day < 10 ? '0' : ''}${day}, ${year}`;
}
