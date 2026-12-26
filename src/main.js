import './styles.css';

    // =========================================================
    // 1. DEFAULT DATA, THEME PRESETS & STORAGE
    // =========================================================
    const STORAGE_KEY = 'linkify_data_v1';
    const THEME_STORAGE_KEY = 'linkify_theme_v1';
    const DEFAULT_THEME_KEY = 'linkify_default_theme_v1';
    const CUSTOM_APPS_STORAGE_KEY = 'linkify_custom_apps_v1';

    const themePresets = [
      { id: 'lime', name: 'Neon Lime', accent: '#a3e635', mode: 'dark' },
      { id: 'electric', name: 'Electric Blue', accent: '#00d4ff', mode: 'dark' },
      { id: 'hotpink', name: 'Hot Pink', accent: '#ff2e93', mode: 'dark' },
      { id: 'violet', name: 'Cyber Violet', accent: '#d946ef', mode: 'dark' },
      { id: 'royalpurple', name: 'Shocking Royal Purple', accent: '#7e22ce', mode: 'dark' },
      { id: 'tangerine', name: 'Acid Orange', accent: '#ff6b00', mode: 'dark' },
      { id: 'solar', name: 'Solar Yellow', accent: '#facc15', mode: 'dark' },
      { id: 'mintday', name: 'Electric Daylight', accent: '#06b6d4', mode: 'light' }
    ];

    const MASTER_CATEGORIES = [
      'Technology & Software',
      'Artificial Intelligence & Automation',
      'Business & Entrepreneurship',
      'Marketing, Advertising & SEO',
      'Finance, Banking & Cryptocurrency',
      'Shopping, Retail & Marketplaces',
      'Education, Learning & Research',
      'Employment, Careers & Professional Development',
      'Productivity, Organization & Project Management',
      'Communication & Collaboration',
      'Social Networking & Online Communities',
      'News, Information & Journalism',
      'Entertainment, Streaming & Digital Media',
      'Gaming & Interactive Experiences',
      'Graphic Design, Art & Creative Tools',
      'Writing, Publishing & Content Creation',
      'Photography, Video & Audio Production',
      'Health, Fitness & Wellness',
      'Lifestyle, Fashion & Personal Interests',
      'Food, Cooking & Beverages',
      'Travel, Tourism & Hospitality',
      'Home, Property & Real Estate',
      'Transportation, Automotive & Mobility',
      'Government, Legal & Public Services',
      'Sports, Recreation, Environment & Causes'
    ];

    function migrateCategory(cat) {
      if (!cat) return 'Technology & Software';
      if (MASTER_CATEGORIES.includes(cat)) return cat;
      const map = {
        'Productivity': 'Productivity, Organization & Project Management',
        'Design': 'Graphic Design, Art & Creative Tools',
        'Developer': 'Technology & Software',
        'Reference': 'Education, Learning & Research',
        'News': 'News, Information & Journalism',
        'Utility': 'Technology & Software',
        'AI Tools': 'Artificial Intelligence & Automation',
        'Media': 'Entertainment, Streaming & Digital Media',
        'Shopping': 'Shopping, Retail & Marketplaces',
        'Privacy & Security': 'Technology & Software',
        'General': 'Technology & Software',
        'Shared': 'Technology & Software',
        'Extracted': 'Technology & Software'
      };
      return map[cat] || 'Technology & Software';
    }

    const defaultPlaylists = [
      {
        id: 'morning',
        name: 'Morning Routine',
        description: 'News, weather, and daily essentials to start your day.',
        gradient: 'from-amber-500 to-orange-700',
        icon: 'sun'
      },
      {
        id: 'focus',
        name: 'Focus & Work',
        description: 'Docs, notes, and task managers to stay in flow.',
        gradient: 'from-emerald-500 to-teal-800',
        icon: 'zap'
      },
      {
        id: 'creative',
        name: 'Design & Creative',
        description: 'Visual boards, design tools, and color inspiration.',
        gradient: 'from-fuchsia-600 to-purple-900',
        icon: 'palette'
      },
      {
        id: 'learn',
        name: 'Learn & Explore',
        description: 'Encyclopedias, coding sandboxes, and curiosity.',
        gradient: 'from-sky-500 to-blue-900',
        icon: 'book-open'
      }
    ];

    const defaultLinks = [
      {
        id: 'notion',
        name: 'Notion',
        url: 'https://www.notion.so',
        domain: 'notion.so',
        category: 'Productivity, Organization & Project Management',
        subcategory: 'Notes & Knowledge Base',
        keywords: ['Notes', 'Docs', 'Workspace', 'Web App'],
        pricing: 'Freemium', platform: 'Web App', source: 'Proprietary', hosting: 'Cloud-Based', aiPowered: 'Partially', accessibility: 'Free Account', status: 'Verified', rating: 5, price: 0,
        playlistId: 'focus',
        description: 'All-in-one workspace for notes, docs, and wikis.',
        color: 'bg-neutral-800',
        icon: 'file-text'
      },
      {
        id: 'figma',
        name: 'Figma',
        url: 'https://www.figma.com',
        domain: 'figma.com',
        category: 'Graphic Design, Art & Creative Tools',
        subcategory: 'UI/UX Design & Prototyping',
        keywords: ['Design', 'Prototyping', 'Collaborative', 'Web App'],
        pricing: 'Freemium', platform: 'Web App', source: 'Proprietary', hosting: 'Cloud-Based', aiPowered: 'Partially', accessibility: 'Free Account', status: 'Verified', rating: 5, price: 0,
        playlistId: 'creative',
        description: 'Collaborative interface design and prototyping.',
        color: 'bg-purple-600',
        icon: 'pen-tool'
      },
      {
        id: 'excalidraw',
        name: 'Excalidraw',
        url: 'https://excalidraw.com',
        domain: 'excalidraw.com',
        category: 'Graphic Design, Art & Creative Tools',
        subcategory: 'Virtual Whiteboarding',
        keywords: ['Free', 'Open Source', 'Whiteboard', 'Sketching'],
        pricing: 'Free', platform: 'Web App', source: 'Open Source', hosting: 'Self-Hostable', aiPowered: 'No', accessibility: 'Free Access', status: 'Verified', rating: 5, price: 0,
        playlistId: 'creative',
        description: 'Hand-drawn style virtual whiteboard for sketching.',
        color: 'bg-indigo-600',
        icon: 'edit-3'
      },
      {
        id: 'github',
        name: 'GitHub',
        url: 'https://github.com',
        domain: 'github.com',
        category: 'Technology & Software',
        subcategory: 'Code Hosting & DevOps',
        keywords: ['Git', 'Code', 'Open Source', 'Developer'],
        pricing: 'Freemium', platform: 'Web App', source: 'Proprietary', hosting: 'Cloud-Based', aiPowered: 'Partially', accessibility: 'Free Access', status: 'Verified', rating: 5, price: 0,
        playlistId: 'focus',
        description: 'Code hosting, version control, and open-source projects.',
        color: 'bg-zinc-700',
        icon: 'code-2'
      },
      {
        id: 'wikipedia',
        name: 'Wikipedia',
        url: 'https://www.wikipedia.org',
        domain: 'wikipedia.org',
        category: 'Education, Learning & Research',
        subcategory: 'Online Encyclopedia',
        keywords: ['Free', 'Open Source', 'Reference', 'Research'],
        pricing: 'Free', platform: 'Website', source: 'Open Source', hosting: 'Cloud-Based', aiPowered: 'No', accessibility: 'Free Access', status: 'Verified', rating: 5, price: 0,
        playlistId: 'learn',
        description: 'The free encyclopedia you can explore anytime.',
        color: 'bg-sky-700',
        icon: 'book'
      },
      {
        id: 'npr',
        name: 'NPR News',
        url: 'https://www.npr.org',
        domain: 'npr.org',
        category: 'News, Information & Journalism',
        subcategory: 'Public Radio & Journalism',
        keywords: ['News', 'Podcasts', 'Free', 'Audio'],
        pricing: 'Free', platform: 'Website', source: 'Proprietary', hosting: 'Cloud-Based', aiPowered: 'No', accessibility: 'Free Access', status: 'Verified', rating: 4, price: 0,
        playlistId: 'morning',
        description: 'Breaking news, podcasts, and cultural stories.',
        color: 'bg-rose-700',
        icon: 'radio'
      },
      {
        id: 'weather',
        name: 'Weather.gov',
        url: 'https://www.weather.gov',
        domain: 'weather.gov',
        category: 'Government, Legal & Public Services',
        subcategory: 'Public Weather & Alerts',
        keywords: ['Weather', 'Government', 'Forecast', 'Free'],
        pricing: 'Free', platform: 'Website', source: 'Proprietary', hosting: 'Cloud-Based', aiPowered: 'No', accessibility: 'Free Access', status: 'Verified', rating: 5, price: 0,
        playlistId: 'morning',
        description: 'National Weather Service forecasts and alerts.',
        color: 'bg-amber-600',
        icon: 'cloud-sun'
      },
      {
        id: 'codepen',
        name: 'CodePen',
        url: 'https://codepen.io',
        domain: 'codepen.io',
        category: 'Technology & Software',
        subcategory: 'Front-End Code Sandbox',
        keywords: ['HTML', 'CSS', 'JavaScript', 'Web App'],
        pricing: 'Freemium', platform: 'Web App', source: 'Proprietary', hosting: 'Cloud-Based', aiPowered: 'No', accessibility: 'Free Access', status: 'Verified', rating: 4, price: 0,
        playlistId: 'learn',
        description: 'Social playground for front-end HTML, CSS, and JS.',
        color: 'bg-emerald-700',
        icon: 'terminal'
      },
      {
        id: 'coolors',
        name: 'Coolors',
        url: 'https://coolors.co',
        domain: 'coolors.co',
        category: 'Graphic Design, Art & Creative Tools',
        subcategory: 'Color Palette Generator',
        keywords: ['Colors', 'Palettes', 'Design', 'Web App'],
        pricing: 'Freemium', platform: 'Web App', source: 'Proprietary', hosting: 'Cloud-Based', aiPowered: 'Partially', accessibility: 'Free Access', status: 'Verified', rating: 5, price: 0,
        playlistId: 'creative',
        description: 'Fast color palette generator for apps and sites.',
        color: 'bg-pink-600',
        icon: 'sparkles'
      },
      {
        id: 'bitwarden',
        name: 'Bitwarden',
        url: 'https://bitwarden.com',
        domain: 'bitwarden.com',
        category: 'Technology & Software',
        subcategory: 'Password Manager & Security',
        keywords: ['Open Source', 'Self-Hosted', 'Privacy', 'Security'],
        pricing: 'Freemium', platform: 'Web App', source: 'Open Source', hosting: 'Self-Hostable', aiPowered: 'No', accessibility: 'Free Account', status: 'Verified', rating: 5, price: 0,
        playlistId: 'focus',
        description: 'Open-source password manager and encrypted vault.',
        color: 'bg-blue-700',
        icon: 'shield-check'
      }
    ];

    function normalizeUrl(rawUrl) {
      const trimmed = rawUrl.trim().replace(/[),.;:!?]+$/, '');
      if (!/^https?:\/\//i.test(trimmed)) {
        return `https://${trimmed}`;
      }
      return trimmed;
    }

    function extractDomain(url) {
      try {
        return new URL(url).hostname.replace(/^www\./, '');
      } catch {
        return url;
      }
    }

    function detectCategory(url, name = '', description = '') {
      const text = `${url} ${name} ${description}`.toLowerCase();
      // Prioritize what the website primarily DOES (e.g., AI-powered tools -> AI & Automation)
      const rules = [
        { category: 'Artificial Intelligence & Automation', terms: ['chatgpt', 'openai', 'claude', 'gemini', 'perplexity', 'huggingface', 'midjourney', 'anthropic', 'zapier', 'make.com', 'ai '] },
        { category: 'Graphic Design, Art & Creative Tools', terms: ['figma', 'dribbble', 'behance', 'canva', 'excalidraw', 'coolors', 'sketch', 'framer', 'logo', 'typography', 'whiteboard', 'design'] },
        { category: 'Photography, Video & Audio Production', terms: ['photoshop', 'lightroom', 'unsplash', 'pexels', 'capcut', 'descript', 'audacity', 'video edit', 'photo edit', 'audio edit'] },
        { category: 'Productivity, Organization & Project Management', terms: ['notion', 'linear', 'asana', 'trello', 'todoist', 'obsidian', 'calendar', 'notes', 'tasks', 'project management'] },
        { category: 'Communication & Collaboration', terms: ['slack', 'zoom', 'discord', 'whatsapp', 'telegram', 'teams', 'meet.google', 'gmail', 'proton.me/mail', 'signal'] },
        { category: 'Finance, Banking & Cryptocurrency', terms: ['bank', 'stripe', 'paypal', 'venmo', 'coinbase', 'robinhood', 'mint', 'ynab', 'crypto', 'finance', 'invest', 'budget'] },
        { category: 'Shopping, Retail & Marketplaces', terms: ['amazon', 'ebay', 'etsy', 'shopify', 'walmart', 'target', 'store', 'shop', 'marketplace', 'templates'] },
        { category: 'Education, Learning & Research', terms: ['wikipedia', 'coursera', 'khanacademy', 'duolingo', 'edx', 'udemy', 'mdn', 'arxiv', 'scholar', 'learn', 'encyclopedia'] },
        { category: 'Employment, Careers & Professional Development', terms: ['linkedin', 'indeed', 'glassdoor', 'upwork', 'fiverr', 'jobs', 'career', 'resume'] },
        { category: 'Social Networking & Online Communities', terms: ['reddit', 'x.com', 'twitter', 'instagram', 'facebook', 'threads', 'mastodon', 'community', 'forum'] },
        { category: 'News, Information & Journalism', terms: ['npr', 'nytimes', 'bbc', 'reuters', 'cnn', 'apnews', 'theverge', 'techcrunch', 'news'] },
        { category: 'Entertainment, Streaming & Digital Media', terms: ['spotify', 'youtube', 'netflix', 'twitch', 'hulu', 'soundcloud', 'podcast', 'streaming', 'music'] },
        { category: 'Gaming & Interactive Experiences', terms: ['steam', 'itch.io', 'twitch.tv', 'roblox', 'chess.com', 'game', 'gaming'] },
        { category: 'Writing, Publishing & Content Creation', terms: ['substack', 'medium', 'wordpress', 'ghost', 'grammarly', 'docs.google', 'blog', 'writing'] },
        { category: 'Health, Fitness & Wellness', terms: ['myfitnesspal', 'strava', 'headspace', 'calm', 'webmd', 'health', 'fitness', 'workout', 'wellness'] },
        { category: 'Food, Cooking & Beverages', terms: ['allrecipes', 'nytcooking', 'doordash', 'ubereats', 'recipe', 'cooking', 'food'] },
        { category: 'Travel, Tourism & Hospitality', terms: ['airbnb', 'booking.com', 'expedia', 'tripadvisor', 'kayak', 'flight', 'hotel', 'travel'] },
        { category: 'Home, Property & Real Estate', terms: ['zillow', 'redfin', 'realtor', 'homedepot', 'lowes', 'houzz', 'real estate', 'gardening'] },
        { category: 'Transportation, Automotive & Mobility', terms: ['uber', 'lyft', 'maps.google', 'waze', 'carfax', 'transit', 'automotive'] },
        { category: 'Government, Legal & Public Services', terms: ['.gov', 'irs.gov', 'usa.gov', 'weather.gov', 'legal', 'court', 'government'] },
        { category: 'Sports, Recreation, Environment & Causes', terms: ['espn', 'alltrails', 'charity', 'nonprofit', 'conservation', 'sports', 'outdoor'] },
        { category: 'Business & Entrepreneurship', terms: ['ycombinator', 'crunchbase', 'hubspot', 'salesforce', 'startup', 'business'] },
        { category: 'Marketing, Advertising & SEO', terms: ['semrush', 'ahrefs', 'mailchimp', 'google analytics', 'seo', 'marketing', 'ads'] },
        { category: 'Technology & Software', terms: ['github', 'gitlab', 'codepen', 'stackoverflow', 'vercel', 'netlify', '1password', 'bitwarden', 'vpn', 'password', 'security', 'software', 'code'] }
      ];
      for (const rule of rules) {
        if (rule.terms.some((term) => text.includes(term))) {
          return rule.category;
        }
      }
      return 'Technology & Software';
    }

    function canonicalizeUrl(rawUrl) {
      const normalized = normalizeUrl(rawUrl);
      try {
        const parsed = new URL(normalized);
        const host = parsed.hostname.toLowerCase().replace(/^www\./, '');
        const path = parsed.pathname.replace(/\/+$/, '');
        return `${host}${path}${parsed.search}`;
      } catch {
        return normalized.toLowerCase().replace(/^https?:\/\/(www\.)?/, '').replace(/\/+$/, '');
      }
    }

    function findDuplicateLink(rawUrl, excludeId = null) {
      const key = canonicalizeUrl(rawUrl);
      return links.find((item) => item.id !== excludeId && canonicalizeUrl(item.url) === key) || null;
    }

    function deduplicateLinks(list) {
      const seen = new Set();
      return list.filter((item) => {
        const key = canonicalizeUrl(item.url);
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
    }

    function loadSavedData() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          return {
            playlists: Array.isArray(parsed.playlists) ? parsed.playlists : [...defaultPlaylists],
            links: Array.isArray(parsed.links) ? deduplicateLinks(parsed.links).map((l) => ({ ...l, category: migrateCategory(l.category) })) : [...defaultLinks],
            likedIds: new Set(Array.isArray(parsed.likedIds) ? parsed.likedIds : ['notion', 'figma'])
          };
        }
      } catch (err) {}
      return {
        playlists: [...defaultPlaylists],
        links: [...defaultLinks],
        likedIds: new Set(['notion', 'figma'])
      };
    }

    function saveData() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          playlists,
          links,
          likedIds: Array.from(state.likedIds)
        }));
      } catch (err) {}
    }

    function isValidTheme(obj) {
      return obj && typeof obj.accent === 'string' && /^#[0-9a-f]{6}$/i.test(obj.accent) && (obj.mode === 'dark' || obj.mode === 'light');
    }

    function loadTheme() {
      try {
        if (window.location.hash && window.location.hash.startsWith('#theme=')) {
          const parts = window.location.hash.slice('#theme='.length).split('-');
          const candidate = { accent: '#' + parts[0], mode: parts[1] || 'dark' };
          if (isValidTheme(candidate)) return candidate;
        }
      } catch (err) {}
      try {
        const raw = localStorage.getItem(THEME_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (isValidTheme(parsed)) return parsed;
        }
      } catch (err) {}
      try {
        const match = document.cookie.match(new RegExp('(?:^|; )' + THEME_STORAGE_KEY + '=([^;]*)'));
        if (match) {
          const parsed = JSON.parse(decodeURIComponent(match[1]));
          if (isValidTheme(parsed)) return parsed;
        }
      } catch (err) {}
      try {
        if (window.name && window.name.startsWith('WURLDS_THEME:')) {
          const parsed = JSON.parse(window.name.slice('WURLDS_THEME:'.length));
          if (isValidTheme(parsed)) return parsed;
        }
      } catch (err) {}
      try {
        const defRaw = localStorage.getItem(DEFAULT_THEME_KEY);
        if (defRaw) {
          const parsed = JSON.parse(defRaw);
          if (isValidTheme(parsed)) return parsed;
        }
      } catch (err) {}
      return { accent: '#a3e635', mode: 'dark' };
    }

    function saveTheme(themeObj) {
      if (!isValidTheme(themeObj)) return;
      const serialized = JSON.stringify(themeObj);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, serialized);
      } catch (err) {}
      try {
        document.cookie = `${THEME_STORAGE_KEY}=${encodeURIComponent(serialized)}; max-age=31536000; path=/; SameSite=Lax`;
      } catch (err) {}
      try {
        window.name = 'WURLDS_THEME:' + serialized;
      } catch (err) {}
      try {
        if (!window.location.hash.includes('share=') && window.history && window.history.replaceState) {
          const hashVal = `#theme=${themeObj.accent.replace('#', '')}-${themeObj.mode}`;
          window.history.replaceState(null, '', window.location.pathname + window.location.search + hashVal);
        }
      } catch (err) {}
    }

    const saved = loadSavedData();
    let playlists = saved.playlists;
    let links = saved.links;
    function loadCustomApps() {
      try {
        const raw = localStorage.getItem(CUSTOM_APPS_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) return parsed;
        }
      } catch (err) {}
      return [];
    }

    function saveCustomApps() {
      try {
        localStorage.setItem(CUSTOM_APPS_STORAGE_KEY, JSON.stringify(customApps));
      } catch (err) {}
    }

    let customApps = loadCustomApps();
    let currentTheme = loadTheme();

    // =========================================================
    // 2. STATE
    // =========================================================
    const state = {
      activeView: 'home', // 'home' | 'liked' | 'playlist'
      activePlaylistId: null,
      activeCategory: 'All',
      sortBy: 'custom',
      filters: {
        pricing: 'All',
        platform: 'All',
        source: 'All',
        hosting: 'All',
        aiPowered: 'All',
        accessibility: 'All',
        status: 'All',
        minRating: 0
      },
      searchQuery: '',
      likedIds: saved.likedIds,
      lastLaunched: null,
      extractedCandidates: [],
      editingLinkId: null,
      editingPlaylistId: null,
      draggedLinkId: null,
      batchQueue: [],
      isBatchScanning: false,
      batchAbortRequested: false
    };

    // =========================================================
    // 3. DOM REFERENCES
    // =========================================================
    const sidebar = document.getElementById('sidebar');
    const sidebarBackdrop = document.getElementById('sidebarBackdrop');
    const openSidebarBtn = document.getElementById('openSidebarBtn');
    const closeSidebarBtn = document.getElementById('closeSidebarBtn');
    const navHomeBtn = document.getElementById('navHomeBtn');
    const navLikedBtn = document.getElementById('navLikedBtn');
    const likedCountBadge = document.getElementById('likedCountBadge');
    const playlistSidebarList = document.getElementById('playlistSidebarList');
    const searchInput = document.getElementById('searchInput');
    const clearSearchBtn = document.getElementById('clearSearchBtn');
    const heroSection = document.getElementById('heroSection');
    const categoryPills = document.getElementById('categoryPills');
    const sectionHeading = document.getElementById('sectionHeading');
    const resultCount = document.getElementById('resultCount');
    const linksContainer = document.getElementById('linksContainer');
    const emptyState = document.getElementById('emptyState');
    const npTitle = document.getElementById('npTitle');
    const npSubtitle = document.getElementById('npSubtitle');
    const npOpenBtn = document.getElementById('npOpenBtn');
    const toast = document.getElementById('toast');

    // Add Link Modal
    const addLinkModal = document.getElementById('addLinkModal');
    const openAddLinkModalBtn = document.getElementById('openAddLinkModalBtn');
    const closeAddLinkModalBtn = document.getElementById('closeAddLinkModalBtn');
    const cancelAddLinkBtn = document.getElementById('cancelAddLinkBtn');
    const addLinkForm = document.getElementById('addLinkForm');
    const linkNameInput = document.getElementById('linkNameInput');
    const linkUrlInput = document.getElementById('linkUrlInput');
    const duplicateWarning = document.getElementById('duplicateWarning');
    const duplicateWarningText = document.getElementById('duplicateWarningText');
    const linkCategoryInput = document.getElementById('linkCategoryInput');
    const linkPlaylistSelect = document.getElementById('linkPlaylistSelect');
    const linkDescInput = document.getElementById('linkDescInput');
    const sortSelect = document.getElementById('sortSelect');
    const masterCategorySelect = document.getElementById('masterCategorySelect');
    const toggleFiltersBtn = document.getElementById('toggleFiltersBtn');
    const activeFilterCountBadge = document.getElementById('activeFilterCountBadge');
    const attributeFiltersPanel = document.getElementById('attributeFiltersPanel');
    const filterPricing = document.getElementById('filterPricing');
    const filterPlatform = document.getElementById('filterPlatform');
    const filterSource = document.getElementById('filterSource');
    const filterHosting = document.getElementById('filterHosting');
    const filterAi = document.getElementById('filterAi');
    const filterAccess = document.getElementById('filterAccess');
    const filterStatus = document.getElementById('filterStatus');
    const filterRating = document.getElementById('filterRating');
    const clearFiltersBtn = document.getElementById('clearFiltersBtn');
    const linkSubcategoryInput = document.getElementById('linkSubcategoryInput');
    const linkPricingSelect = document.getElementById('linkPricingSelect');
    const linkPlatformSelect = document.getElementById('linkPlatformSelect');
    const linkSourceSelect = document.getElementById('linkSourceSelect');
    const linkHostingSelect = document.getElementById('linkHostingSelect');
    const linkAiSelect = document.getElementById('linkAiSelect');
    const linkAccessSelect = document.getElementById('linkAccessSelect');
    const linkStatusSelect = document.getElementById('linkStatusSelect');
    const linkRatingSelect = document.getElementById('linkRatingSelect');
    const linkKeywordsInput = document.getElementById('linkKeywordsInput');
    const linkPriceInput = document.getElementById('linkPriceInput');
    const linkAppSchemeInput = document.getElementById('linkAppSchemeInput');
    const linkInstalledCheckbox = document.getElementById('linkInstalledCheckbox');
    const addLinkModalTitle = document.getElementById('addLinkModalTitle');
    const saveLinkSubmitBtn = document.getElementById('saveLinkSubmitBtn');
    const newListModalTitle = document.getElementById('newListModalTitle');
    const saveListSubmitBtn = document.getElementById('saveListSubmitBtn');
    const backupModal = document.getElementById('backupModal');
    const openBackupModalBtn = document.getElementById('openBackupModalBtn');
    const closeBackupModalBtn = document.getElementById('closeBackupModalBtn');
    const exportBackupBtn = document.getElementById('exportBackupBtn');
    const restoreBackupInput = document.getElementById('restoreBackupInput');
    const deleteListModal = document.getElementById('deleteListModal');
    const closeDeleteListModalBtn = document.getElementById('closeDeleteListModalBtn');
    const cancelDeleteListBtn = document.getElementById('cancelDeleteListBtn');
    const confirmDeleteListBtn = document.getElementById('confirmDeleteListBtn');
    const deleteListMessage = document.getElementById('deleteListMessage');
    const appCatalogModal = document.getElementById('appCatalogModal');
    const openAppCatalogModalBtn = document.getElementById('openAppCatalogModalBtn');
    const closeAppCatalogModalBtn = document.getElementById('closeAppCatalogModalBtn');
    const addCustomAppForm = document.getElementById('addCustomAppForm');
    const customAppNameInput = document.getElementById('customAppNameInput');
    const customAppWebInput = document.getElementById('customAppWebInput');
    const customAppSchemeInput = document.getElementById('customAppSchemeInput');
    const customAppStoreInput = document.getElementById('customAppStoreInput');
    const customAppCatInput = document.getElementById('customAppCatInput');
    const customAppsList = document.getElementById('customAppsList');
    let categoryManuallyEdited = false;

    // New List Modal
    const newListModal = document.getElementById('newListModal');
    const openNewListModalBtn = document.getElementById('openNewListModalBtn');
    const closeNewListModalBtn = document.getElementById('closeNewListModalBtn');
    const cancelNewListBtn = document.getElementById('cancelNewListBtn');
    const newListForm = document.getElementById('newListForm');
    const listNameInput = document.getElementById('listNameInput');
    const listDescInput = document.getElementById('listDescInput');
    const listThemeSelect = document.getElementById('listThemeSelect');

    // Scan Image Modal
    const scanImageModal = document.getElementById('scanImageModal');
    const openScanImageModalBtn = document.getElementById('openScanImageModalBtn');
    const closeScanImageModalBtn = document.getElementById('closeScanImageModalBtn');
    const cancelScanImageBtn = document.getElementById('cancelScanImageBtn');
    const imageFileInput = document.getElementById('imageFileInput');
    const ocrPreviewBox = document.getElementById('ocrPreviewBox');
    const ocrPreviewImg = document.getElementById('ocrPreviewImg');
    const ocrProgressWrap = document.getElementById('ocrProgressWrap');
    const ocrStatusText = document.getElementById('ocrStatusText');
    const ocrPercentText = document.getElementById('ocrPercentText');
    const ocrProgressBar = document.getElementById('ocrProgressBar');
    const ocrTextSection = document.getElementById('ocrTextSection');
    const ocrExtractedText = document.getElementById('ocrExtractedText');
    const rescanTextBtn = document.getElementById('rescanTextBtn');
    const foundLinksSection = document.getElementById('foundLinksSection');
    const ocrTargetPlaylistSelect = document.getElementById('ocrTargetPlaylistSelect');
    const foundLinksList = document.getElementById('foundLinksList');
    const saveExtractedLinksBtn = document.getElementById('saveExtractedLinksBtn');
    const imageDropZone = document.getElementById('imageDropZone');
    const ocrBackgroundToggle = document.getElementById('ocrBackgroundToggle');
    const ocrAutoSaveToggle = document.getElementById('ocrAutoSaveToggle');
    const ocrBatchSummaryText = document.getElementById('ocrBatchSummaryText');
    const ocrQueueList = document.getElementById('ocrQueueList');
    const minimizeScanBtn = document.getElementById('minimizeScanBtn');
    const bgScanPill = document.getElementById('bgScanPill');
    const bgScanTitle = document.getElementById('bgScanTitle');
    const bgScanSub = document.getElementById('bgScanSub');
    const bgScanViewBtn = document.getElementById('bgScanViewBtn');

    // Share & Import Modals
    const shareModal = document.getElementById('shareModal');
    const shareModalTitle = document.getElementById('shareModalTitle');
    const closeShareModalBtn = document.getElementById('closeShareModalBtn');
    const shareLinkOutput = document.getElementById('shareLinkOutput');
    const copyShareLinkBtn = document.getElementById('copyShareLinkBtn');
    const shareCodeOutput = document.getElementById('shareCodeOutput');
    const copyShareCodeBtn = document.getElementById('copyShareCodeBtn');

    const importModal = document.getElementById('importModal');
    const openImportModalBtn = document.getElementById('openImportModalBtn');
    const closeImportModalBtn = document.getElementById('closeImportModalBtn');
    const cancelImportBtn = document.getElementById('cancelImportBtn');
    const importListForm = document.getElementById('importListForm');
    const importInput = document.getElementById('importInput');

    // Theme Modal
    const themeModal = document.getElementById('themeModal');
    const openThemeModalBtn = document.getElementById('openThemeModalBtn');
    const closeThemeModalBtn = document.getElementById('closeThemeModalBtn');
    const themePresetsGrid = document.getElementById('themePresetsGrid');
    const customAccentInput = document.getElementById('customAccentInput');
    const modeDarkBtn = document.getElementById('modeDarkBtn');
    const modeLightBtn = document.getElementById('modeLightBtn');
    const setDefaultThemeBtn = document.getElementById('setDefaultThemeBtn');

    let toastTimer = null;
    function showToast(msg) {
      toast.textContent = msg;
      toast.classList.remove('opacity-0');
      toast.classList.add('opacity-100');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toast.classList.remove('opacity-100');
        toast.classList.add('opacity-0');
      }, 2400);
    }

    function toggleSidebar(open) {
      if (open) {
        sidebar.classList.remove('-translate-x-full');
        sidebarBackdrop.classList.remove('hidden');
      } else {
        sidebar.classList.add('-translate-x-full');
        sidebarBackdrop.classList.add('hidden');
      }
    }

    function openModal(modal) {
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeModal(modal) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    function copyText(text, label) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast(`${label} copied!`)).catch(() => fallbackCopy(text, label));
      } else {
        fallbackCopy(text, label);
      }
    }

    function fallbackCopy(text, label) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showToast(`${label} copied!`);
      } catch {
        showToast('Select and copy manually');
      }
      document.body.removeChild(ta);
    }

    // =========================================================
    // 4. THEME APPLICATION
    // =========================================================
    function getContrastText(hex) {
      const clean = hex.replace('#', '');
      const r = parseInt(clean.substring(0, 2), 16) || 0;
      const g = parseInt(clean.substring(2, 4), 16) || 0;
      const b = parseInt(clean.substring(4, 6), 16) || 0;
      const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      return luminance > 0.48 ? '#000000' : '#ffffff';
    }

    function applyTheme(themeObj) {
      currentTheme = themeObj;
      const root = document.documentElement.style;
      root.setProperty('--accent', themeObj.accent);
      root.setProperty('--accent-hover', themeObj.accent);
      root.setProperty('--accent-text', getContrastText(themeObj.accent));

      if (themeObj.mode === 'light') {
        root.setProperty('--bg-app', '#e5e7eb');
        root.setProperty('--bg-panel', '#f9fafb');
        root.setProperty('--bg-card', '#ffffff');
        root.setProperty('--bg-elevated', '#f3f4f6');
        root.setProperty('--bg-active', '#e5e7eb');
        root.setProperty('--text-main', '#111827');
        root.setProperty('--text-muted', '#4b5563');
        root.setProperty('--border-subtle', 'rgba(0, 0, 0, 0.1)');
      } else {
        root.setProperty('--bg-app', '#000000');
        root.setProperty('--bg-panel', '#121212');
        root.setProperty('--bg-card', '#181818');
        root.setProperty('--bg-elevated', '#242424');
        root.setProperty('--bg-active', '#282828');
        root.setProperty('--text-main', '#ffffff');
        root.setProperty('--text-muted', '#a3a3a3');
        root.setProperty('--border-subtle', 'rgba(255, 255, 255, 0.08)');
      }

      customAccentInput.value = themeObj.accent;
      modeDarkBtn.className = `px-3 py-1 rounded-full text-xs font-semibold transition ${
        themeObj.mode === 'dark' ? 'theme-accent-bg' : 'theme-muted'
      }`;
      modeLightBtn.className = `px-3 py-1 rounded-full text-xs font-semibold transition ${
        themeObj.mode === 'light' ? 'theme-accent-bg' : 'theme-muted'
      }`;

      renderThemePresets();
      saveTheme(themeObj);
    }

    function renderThemePresets() {
      themePresetsGrid.innerHTML = themePresets.map((p) => {
        const active = currentTheme.accent.toLowerCase() === p.accent.toLowerCase() && currentTheme.mode === p.mode;
        return `
          <button
            type="button"
            data-preset-id="${p.id}"
            class="theme-preset-btn flex items-center gap-2.5 p-2.5 rounded-lg theme-elevated border theme-border text-left transition hover:opacity-90" style="${active ? 'box-shadow: 0 0 0 2px var(--accent);' : ''}"
          >
            <span class="w-5 h-5 rounded-full shrink-0 border border-white/20" style="background-color: ${p.accent};"></span>
            <span class="text-xs font-semibold truncate">${p.name}</span>
          </button>
        `;
      }).join('');
    }

    // =========================================================
    // 5. SHARE & IMPORT HELPERS
    // =========================================================
    function encodeSharePayload(payload) {
      const json = JSON.stringify(payload);
      return btoa(unescape(encodeURIComponent(json)));
    }

    function decodeSharePayload(rawInput) {
      let code = rawInput.trim();
      if (code.includes('#share=')) {
        code = code.split('#share=')[1];
      } else if (code.startsWith('wurlds://')) {
        code = code.slice('wurlds://'.length);
      } else if (code.startsWith('linkify://')) {
        code = code.slice('linkify://'.length);
      }
      const json = decodeURIComponent(escape(atob(code)));
      return JSON.parse(json);
    }

    function openShareModalForPlaylist(playlistObj, items) {
      const payload = {
        name: playlistObj.name,
        description: playlistObj.description,
        gradient: playlistObj.gradient || 'from-emerald-500 to-teal-800',
        links: items.map((l) => ({
          name: l.name,
          url: l.url,
          category: l.category,
          description: l.description
        }))
      };
      const encoded = encodeSharePayload(payload);
      const baseUrl = window.location.href.split('#')[0];
      shareModalTitle.textContent = `Share "${playlistObj.name}"`;
      shareLinkOutput.value = `${baseUrl}#share=${encoded}`;
      shareCodeOutput.value = `wurlds://${encoded}`;
      openModal(shareModal);
    }

    function importSharedPayload(payload) {
      if (!payload || !payload.name || !Array.isArray(payload.links)) {
        showToast('Invalid share link or code');
        return;
      }

      const newListId = `list_${Date.now()}`;
      playlists.push({
        id: newListId,
        name: payload.name,
        description: payload.description || 'Imported shared list',
        gradient: payload.gradient || 'from-emerald-500 to-teal-800',
        icon: 'share-2'
      });

      const colors = ['bg-emerald-700', 'bg-indigo-600', 'bg-purple-600', 'bg-sky-700', 'bg-amber-600', 'bg-rose-700'];
      let added = 0;
      let skipped = 0;

      for (const item of payload.links) {
        if (!item.url) continue;
        const normalized = normalizeUrl(item.url);
        if (findDuplicateLink(normalized)) {
          skipped++;
          continue;
        }
        links.unshift({
          id: `link_${Date.now()}_${added}`,
          name: item.name || extractDomain(normalized),
          url: normalized,
          domain: extractDomain(normalized),
          category: item.category || 'Shared',
          playlistId: newListId,
          description: item.description || `Shared link (${extractDomain(normalized)})`,
          color: colors[(links.length + added) % colors.length],
          icon: 'globe'
        });
        added++;
      }

      state.activeView = 'playlist';
      state.activePlaylistId = newListId;
      saveData();
      renderAll();
      showToast(`Imported "${payload.name}" (${added} added${skipped ? `, ${skipped} duplicates skipped` : ''})`);
    }

    // =========================================================
    // 6. BATCH OCR, AUTO-TAGGING & BACKGROUND QUEUE HELPERS
    // =========================================================
    const KNOWN_APPS_CATALOG = [
      {
        name: '1Password',
        aliases: ['1password'],
        webUrl: 'https://1password.com',
        appScheme: 'onepassword://',
        iosStore: 'https://apps.apple.com/app/1password-password-manager/id1511601750',
        androidStore: 'https://play.google.com/store/apps/details?id=com.onepassword.android',
        desktopStore: 'https://1password.com/downloads/',
        category: 'Technology & Software'
      },
      {
        name: 'Bitwarden',
        aliases: ['bitwarden'],
        webUrl: 'https://bitwarden.com',
        appScheme: 'bitwarden://',
        iosStore: 'https://apps.apple.com/app/bitwarden-password-manager/id1137397744',
        androidStore: 'https://play.google.com/store/apps/details?id=com.x8bit.bitwarden',
        desktopStore: 'https://bitwarden.com/download/',
        category: 'Technology & Software'
      },
      {
        name: 'Signal',
        aliases: ['signal'],
        webUrl: 'https://signal.org',
        appScheme: 'sgnl://',
        iosStore: 'https://apps.apple.com/app/signal-private-messenger/id874139669',
        androidStore: 'https://play.google.com/store/apps/details?id=org.thoughtcrime.securesms',
        desktopStore: 'https://signal.org/download/',
        category: 'Technology & Software'
      },
      {
        name: 'Proton Mail',
        aliases: ['proton', 'protonmail', 'proton mail'],
        webUrl: 'https://proton.me/mail',
        appScheme: 'protonmail://',
        iosStore: 'https://apps.apple.com/app/proton-mail-encrypted-email/id979659905',
        androidStore: 'https://play.google.com/store/apps/details?id=ch.protonmail.android',
        desktopStore: 'https://proton.me/mail/download',
        category: 'Technology & Software'
      },
      {
        name: 'Spotify',
        aliases: ['spotify'],
        webUrl: 'https://open.spotify.com',
        appScheme: 'spotify://',
        iosStore: 'https://apps.apple.com/app/spotify-music-and-podcasts/id324684580',
        androidStore: 'https://play.google.com/store/apps/details?id=com.spotify.music',
        desktopStore: 'https://www.spotify.com/download/',
        category: 'Entertainment, Streaming & Digital Media'
      },
      {
        name: 'Discord',
        aliases: ['discord'],
        webUrl: 'https://discord.com/app',
        appScheme: 'discord://',
        iosStore: 'https://apps.apple.com/app/discord-chat-talk-hangout/id985746746',
        androidStore: 'https://play.google.com/store/apps/details?id=com.discord',
        desktopStore: 'https://discord.com/download',
        category: 'Productivity, Organization & Project Management'
      },
      {
        name: 'Slack',
        aliases: ['slack'],
        webUrl: 'https://app.slack.com',
        appScheme: 'slack://',
        iosStore: 'https://apps.apple.com/app/slack/id618783545',
        androidStore: 'https://play.google.com/store/apps/details?id=com.Slack',
        desktopStore: 'https://slack.com/downloads',
        category: 'Productivity, Organization & Project Management'
      },
      {
        name: 'Zoom',
        aliases: ['zoom'],
        webUrl: 'https://zoom.us',
        appScheme: 'zoommtg://',
        iosStore: 'https://apps.apple.com/app/zoom-workplace/id546505307',
        androidStore: 'https://play.google.com/store/apps/details?id=us.zoom.videomeetings',
        desktopStore: 'https://zoom.us/download',
        category: 'Productivity, Organization & Project Management'
      },
      {
        name: 'Notion',
        aliases: ['notion'],
        webUrl: 'https://www.notion.so',
        appScheme: 'notion://',
        iosStore: 'https://apps.apple.com/app/notion-notes-tasks-ai/id1232780281',
        androidStore: 'https://play.google.com/store/apps/details?id=notion.id',
        desktopStore: 'https://www.notion.so/desktop',
        category: 'Productivity, Organization & Project Management'
      },
      {
        name: 'Figma',
        aliases: ['figma'],
        webUrl: 'https://www.figma.com',
        appScheme: 'figma://',
        iosStore: 'https://apps.apple.com/app/figma/id1152747299',
        androidStore: 'https://play.google.com/store/apps/details?id=com.figma.mirror',
        desktopStore: 'https://www.figma.com/downloads/',
        category: 'Graphic Design, Art & Creative Tools'
      },
      {
        name: 'ChatGPT',
        aliases: ['chatgpt', 'openai'],
        webUrl: 'https://chatgpt.com',
        appScheme: 'chatgpt://',
        iosStore: 'https://apps.apple.com/app/chatgpt/id6448311069',
        androidStore: 'https://play.google.com/store/apps/details?id=com.openai.chatgpt',
        desktopStore: 'https://openai.com/chatgpt/download/',
        category: 'Artificial Intelligence & Automation'
      },
      {
        name: 'Claude',
        aliases: ['claude'],
        webUrl: 'https://claude.ai',
        appScheme: 'claude://',
        iosStore: 'https://apps.apple.com/app/claude-by-anthropic/id6473753684',
        androidStore: 'https://play.google.com/store/apps/details?id=com.anthropic.claude',
        desktopStore: 'https://claude.ai/download',
        category: 'Artificial Intelligence & Automation'
      },
      {
        name: 'Perplexity',
        aliases: ['perplexity'],
        webUrl: 'https://www.perplexity.ai',
        appScheme: 'perplexity://',
        iosStore: 'https://apps.apple.com/app/perplexity-ask-anything/id1668000334',
        androidStore: 'https://play.google.com/store/apps/details?id=ai.perplexity.app.android',
        desktopStore: 'https://www.perplexity.ai',
        category: 'Artificial Intelligence & Automation'
      },
      {
        name: 'Canva',
        aliases: ['canva'],
        webUrl: 'https://www.canva.com',
        appScheme: 'canva://',
        iosStore: 'https://apps.apple.com/app/canva-design-photo-video/id897446215',
        androidStore: 'https://play.google.com/store/apps/details?id=com.canva.editor',
        desktopStore: 'https://www.canva.com/download/windows/',
        category: 'Graphic Design, Art & Creative Tools'
      },
      {
        name: 'Trello',
        aliases: ['trello'],
        webUrl: 'https://trello.com',
        appScheme: 'trello://',
        iosStore: 'https://apps.apple.com/app/trello-organize-anything/id461504587',
        androidStore: 'https://play.google.com/store/apps/details?id=com.trello',
        desktopStore: 'https://trello.com/platforms',
        category: 'Productivity, Organization & Project Management'
      },
      {
        name: 'Todoist',
        aliases: ['todoist'],
        webUrl: 'https://todoist.com',
        appScheme: 'todoist://',
        iosStore: 'https://apps.apple.com/app/todoist-to-do-list-planner/id572688855',
        androidStore: 'https://play.google.com/store/apps/details?id=com.todoist',
        desktopStore: 'https://todoist.com/downloads',
        category: 'Productivity, Organization & Project Management'
      },
      {
        name: 'WhatsApp',
        aliases: ['whatsapp'],
        webUrl: 'https://web.whatsapp.com',
        appScheme: 'whatsapp://',
        iosStore: 'https://apps.apple.com/app/whatsapp-messenger/id310633997',
        androidStore: 'https://play.google.com/store/apps/details?id=com.whatsapp',
        desktopStore: 'https://www.whatsapp.com/download',
        category: 'Productivity, Organization & Project Management'
      },
      {
        name: 'Telegram',
        aliases: ['telegram'],
        webUrl: 'https://web.telegram.org',
        appScheme: 'tg://',
        iosStore: 'https://apps.apple.com/app/telegram-messenger/id686449807',
        androidStore: 'https://play.google.com/store/apps/details?id=org.telegram.messenger',
        desktopStore: 'https://desktop.telegram.org',
        category: 'Productivity, Organization & Project Management'
      },
      {
        name: 'YouTube',
        aliases: ['youtube'],
        webUrl: 'https://www.youtube.com',
        appScheme: 'youtube://',
        iosStore: 'https://apps.apple.com/app/youtube-watch-listen-stream/id544007664',
        androidStore: 'https://play.google.com/store/apps/details?id=com.google.android.youtube',
        desktopStore: 'https://www.youtube.com',
        category: 'Entertainment, Streaming & Digital Media'
      },
      {
        name: 'Duolingo',
        aliases: ['duolingo'],
        webUrl: 'https://www.duolingo.com',
        appScheme: 'duolingo://',
        iosStore: 'https://apps.apple.com/app/duolingo-language-lessons/id570060128',
        androidStore: 'https://play.google.com/store/apps/details?id=com.duolingo',
        desktopStore: 'https://www.duolingo.com',
        category: 'Education, Learning & Research'
      },
      {
        name: 'Obsidian',
        aliases: ['obsidian'],
        webUrl: 'https://obsidian.md',
        appScheme: 'obsidian://',
        iosStore: 'https://apps.apple.com/app/obsidian-connected-notes/id1557175442',
        androidStore: 'https://play.google.com/store/apps/details?id=md.obsidian',
        desktopStore: 'https://obsidian.md/download',
        category: 'Productivity, Organization & Project Management'
      },
      {
        name: 'GitHub',
        aliases: ['github'],
        webUrl: 'https://github.com',
        appScheme: '',
        iosStore: 'https://apps.apple.com/app/github/id1477376905',
        androidStore: 'https://play.google.com/store/apps/details?id=com.github.android',
        desktopStore: 'https://github.com',
        category: 'Technology & Software'
      }
    ];

    function detectUserDevice() {
      const ua = navigator.userAgent || '';
      if (/iPad|iPhone|iPod/i.test(ua)) return 'ios';
      if (/Android/i.test(ua)) return 'android';
      return 'desktop';
    }

    function getStoreUrlForDevice(appEntry) {
      const device = detectUserDevice();
      if (device === 'ios' && appEntry.iosStore) return appEntry.iosStore;
      if (device === 'android' && appEntry.androidStore) return appEntry.androidStore;
      return appEntry.desktopStore || appEntry.webUrl;
    }

    function getResolvedLaunchUrl(item) {
      if (item.isInstalled && item.appScheme) {
        return item.appScheme;
      }
      if (!item.isInstalled && item.storeUrl) {
        return item.storeUrl;
      }
      return item.url;
    }

    function generateAutoTags(url, name, category, contextText = '') {
      const tags = new Set();
      if (category && category !== 'General') tags.add(category.toLowerCase());
      const domain = extractDomain(url);
      const rootWord = domain.split('.')[0];
      if (rootWord && rootWord.length > 2) tags.add(rootWord.toLowerCase());

      const tagSignals = ['ai', 'design', 'code', 'notes', 'docs', 'video', 'music', 'news', 'shop', 'tools', 'dashboard', 'app'];
      const lower = `${url} ${name} ${contextText}`.toLowerCase();
      for (const sig of tagSignals) {
        if (lower.includes(sig)) tags.add(sig);
      }
      tags.add('ocr-scan');
      return Array.from(tags).slice(0, 5);
    }

    function extractLinksFromText(text, sourceLabel = '') {
      if (!text) return [];
      const urlRegex = /\b(?:https?:\/\/[^\s<>"']+|(?:www\.)?[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\.(?:com|org|net|io|co|app|dev|ai|edu|gov|so|me|xyz|tv|gg)(?:\/[^\s<>"']*)?)\b/gi;
      const matches = text.match(urlRegex) || [];
      const seenInScan = new Set();
      const results = [];

      // 1) Explicit URLs found in OCR text
      for (const raw of matches) {
        const normalized = normalizeUrl(raw);
        const key = canonicalizeUrl(normalized);
        if (!key || seenInScan.has(key)) continue;
        seenInScan.add(key);

        const existing = findDuplicateLink(normalized);
        const domain = extractDomain(normalized);
        const baseName = domain.split('.')[0];
        const niceName = baseName.charAt(0).toUpperCase() + baseName.slice(1);
        const allCatalog = [...customApps, ...KNOWN_APPS_CATALOG];
        const catalogMatch = allCatalog.find((a) => canonicalizeUrl(a.webUrl) === key || a.aliases.includes(baseName.toLowerCase()));
        const category = catalogMatch ? catalogMatch.category : detectCategory(normalized, niceName, text);
        const tags = generateAutoTags(normalized, niceName, category, text);

        results.push({
          url: normalized,
          domain,
          name: catalogMatch ? catalogMatch.name : niceName,
          category,
          tags,
          sourceLabel,
          appScheme: catalogMatch ? catalogMatch.appScheme : '',
          storeUrl: catalogMatch ? getStoreUrlForDevice(catalogMatch) : '',
          isInstalled: false,
          matchedByName: false,
          isDuplicate: Boolean(existing),
          existingName: existing ? existing.name : null,
          selected: !existing
        });
      }

      // 2) Named apps/websites mentioned without a .com/.net URL
      const lowerText = text.toLowerCase();
      for (const appEntry of [...customApps, ...KNOWN_APPS_CATALOG]) {
        const hit = appEntry.aliases.some((alias) => new RegExp(`\\b${alias}\\b`, 'i').test(lowerText));
        if (!hit) continue;

        const key = canonicalizeUrl(appEntry.webUrl);
        if (seenInScan.has(key)) continue;
        seenInScan.add(key);

        const existing = findDuplicateLink(appEntry.webUrl);
        const domain = extractDomain(appEntry.webUrl);
        const storeUrl = getStoreUrlForDevice(appEntry);
        const tags = generateAutoTags(appEntry.webUrl, appEntry.name, appEntry.category, text);
        tags.push('app-detected');

        results.push({
          url: appEntry.webUrl,
          domain,
          name: appEntry.name,
          category: appEntry.category,
          tags: Array.from(new Set(tags)).slice(0, 5),
          sourceLabel,
          appScheme: appEntry.appScheme || '',
          storeUrl,
          isInstalled: false,
          matchedByName: true,
          isDuplicate: Boolean(existing),
          existingName: existing ? existing.name : null,
          selected: !existing
        });
      }

      return results;
    }

    function mergeExtractedCandidates(newCandidates) {
      const existingKeys = new Set(state.extractedCandidates.map((c) => canonicalizeUrl(c.url)));
      for (const c of newCandidates) {
        const key = canonicalizeUrl(c.url);
        if (!existingKeys.has(key)) {
          existingKeys.add(key);
          state.extractedCandidates.push(c);
        }
      }
    }

    function saveCandidateList(candidatesToSave, playlistId) {
      const colors = ['bg-emerald-700', 'bg-indigo-600', 'bg-purple-600', 'bg-sky-700', 'bg-amber-600', 'bg-rose-700'];
      let addedCount = 0;
      for (const c of candidatesToSave) {
        if (findDuplicateLink(c.url)) {
          c.isDuplicate = true;
          c.selected = false;
          continue;
        }
        links.unshift({
          id: `link_${Date.now()}_${addedCount}_${Math.random().toString(36).slice(2, 6)}`,
          name: c.name,
          url: c.url,
          domain: c.domain,
          category: c.category || detectCategory(c.url, c.name, ''),
          keywords: c.tags || ['ocr-scan'],
          playlistId,
          description: c.sourceLabel ? `Extracted from ${c.sourceLabel}` : `Extracted from image (${c.domain})`,
          appScheme: c.appScheme || '',
          storeUrl: c.storeUrl || '',
          isInstalled: Boolean(c.isInstalled),
          price: null,
          createdAt: Date.now() + addedCount,
          color: colors[(links.length + addedCount) % colors.length],
          icon: 'globe'
        });
        c.isDuplicate = true;
        c.selected = false;
        addedCount++;
      }
      if (addedCount > 0) {
        saveData();
        renderAll();
      }
      return addedCount;
    }

    function renderBatchQueue() {
      if (state.batchQueue.length === 0) {
        ocrQueueList.innerHTML = '';
        return;
      }
      ocrQueueList.innerHTML = state.batchQueue.map((q) => {
        const badgeClass = q.status === 'done'
          ? 'theme-accent-text'
          : q.status === 'scanning'
          ? 'text-amber-300'
          : q.status === 'error'
          ? 'text-rose-400'
          : 'theme-muted';
        const statusLabel = q.status === 'done'
          ? `${q.foundCount} found`
          : q.status === 'scanning'
          ? `${q.progress}%`
          : q.status === 'error'
          ? 'Error'
          : 'Queued';
        return `
          <div class="p-1.5 rounded-lg theme-elevated border ${q.status === 'scanning' ? 'border-white/40' : 'theme-border'} flex flex-col gap-1">
            <img src="${q.dataUrl}" alt="${q.name}" class="w-full h-12 object-cover rounded" />
            <p class="text-[10px] font-medium truncate">${q.name}</p>
            <p class="text-[10px] font-bold ${badgeClass}">${statusLabel}</p>
          </div>
        `;
      }).join('');
    }

    function updateBgPill() {
      const total = state.batchQueue.length;
      const done = state.batchQueue.filter((q) => q.status === 'done' || q.status === 'error').length;
      const foundTotal = state.extractedCandidates.length;
      const modalHidden = scanImageModal.classList.contains('hidden');

      if (state.isBatchScanning && modalHidden) {
        bgScanPill.classList.remove('hidden');
        bgScanPill.classList.add('flex');
        bgScanTitle.textContent = `Scanning ${Math.min(done + 1, total)} of ${total} images...`;
        bgScanSub.textContent = `${foundTotal} ${foundTotal === 1 ? 'link' : 'links'} found so far`;
      } else {
        bgScanPill.classList.add('hidden');
        bgScanPill.classList.remove('flex');
      }
    }

    function renderFoundLinks() {
      foundLinksSection.classList.remove('hidden');
      const candidates = state.extractedCandidates;
      const selectedCount = candidates.filter((c) => c.selected && !c.isDuplicate).length;
      saveExtractedLinksBtn.disabled = selectedCount === 0;
      saveExtractedLinksBtn.textContent = selectedCount > 0 ? `Save ${selectedCount} ${selectedCount === 1 ? 'Link' : 'Links'}` : 'Save Selected Links';

      if (candidates.length === 0) {
        foundLinksList.innerHTML = `<p class="text-xs theme-muted py-2">No links detected yet. When scanning finishes, you can also edit the extracted text above and click "Re-check text for links".</p>`;
        return;
      }

      foundLinksList.innerHTML = candidates.map((c, idx) => `
        <label class="flex items-start gap-3 p-2.5 rounded-lg theme-elevated border ${c.isDuplicate ? 'border-amber-500/30 opacity-70' : 'theme-border'} cursor-pointer">
          <input
            type="checkbox"
            data-candidate-index="${idx}"
            class="candidate-checkbox w-4 h-4 mt-0.5 shrink-0"
            style="accent-color: var(--accent);"
            ${c.selected ? 'checked' : ''}
            ${c.isDuplicate ? 'disabled' : ''}
          />
          <div class="min-w-0 flex-1">
            <div class="flex items-center flex-wrap gap-1.5">
              <span class="text-sm font-semibold truncate">${c.name}</span>
              <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full theme-card border theme-border">${c.category}</span>
              ${c.matchedByName ? `<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300 shrink-0">App name matched</span>` : ''}
              ${c.isDuplicate ? `<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 shrink-0">Already saved</span>` : ''}
            </div>
            <p class="text-xs theme-muted truncate mt-0.5">${c.url}</p>
            <div class="flex flex-wrap gap-1 mt-1">
              ${(c.tags || []).map((t) => `<span class="text-[10px] px-1.5 py-0.5 rounded bg-white/5 theme-muted">#${t}</span>`).join('')}
            </div>
          </div>
        </label>
      `).join('');
    }

    function readFileAsDataUrl(file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (ev) => resolve(ev.target.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
    }

    async function processBatchImages(fileList) {
      const files = Array.from(fileList || []).filter((f) => f.type.startsWith('image/'));
      if (files.length === 0) return;

      const capped = files.slice(0, 10);
      if (files.length > 10) {
        showToast('Maximum 10 images per batch — using the first 10.');
      }

      state.batchAbortRequested = false;
      state.isBatchScanning = true;
      state.extractedCandidates = [];
      ocrExtractedText.value = '';
      minimizeScanBtn.classList.remove('hidden');

      const queueItems = [];
      for (let i = 0; i < capped.length; i++) {
        const dataUrl = await readFileAsDataUrl(capped[i]);
        queueItems.push({
          name: capped[i].name || `Image ${i + 1}`,
          dataUrl,
          status: 'queued',
          progress: 0,
          foundCount: 0
        });
      }

      state.batchQueue = queueItems;
      ocrPreviewBox.classList.remove('hidden');
      ocrProgressWrap.classList.remove('hidden');
      ocrTextSection.classList.remove('hidden');
      renderBatchQueue();
      renderFoundLinks();
      updateBgPill();

      let totalAutoSaved = 0;
      const combinedTexts = [];

      for (let i = 0; i < state.batchQueue.length; i++) {
        if (state.batchAbortRequested) break;
        const item = state.batchQueue[i];
        item.status = 'scanning';
        ocrPreviewImg.src = item.dataUrl;
        ocrBatchSummaryText.textContent = `Image ${i + 1} of ${state.batchQueue.length}: ${item.name}`;
        renderBatchQueue();
        updateBgPill();

        if (typeof Tesseract === 'undefined') {
          item.status = 'error';
          renderBatchQueue();
          continue;
        }

        try {
          const result = await Tesseract.recognize(item.dataUrl, 'eng', {
            logger: (m) => {
              if (m.status === 'recognizing text') {
                const pct = Math.round((m.progress || 0) * 100);
                item.progress = pct;
                const overallPct = Math.round(((i + (m.progress || 0)) / state.batchQueue.length) * 100);
                ocrStatusText.textContent = `Scanning ${item.name}...`;
                ocrPercentText.textContent = `${overallPct}%`;
                ocrProgressBar.style.width = `${overallPct}%`;
              }
            }
          });
          const text = (result && result.data && result.data.text) ? result.data.text.trim() : '';
          if (text) combinedTexts.push(`--- ${item.name} ---\n${text}`);
          const found = extractLinksFromText(text, item.name);
          item.foundCount = found.length;
          item.status = 'done';
          item.progress = 100;

          mergeExtractedCandidates(found);

          if (ocrAutoSaveToggle.checked) {
            const targetPl = ocrTargetPlaylistSelect.value || playlists[0].id;
            totalAutoSaved += saveCandidateList(found.filter((c) => !c.isDuplicate), targetPl);
          }
        } catch (err) {
          item.status = 'error';
        }

        ocrExtractedText.value = combinedTexts.join('\n\n');
        renderBatchQueue();
        renderFoundLinks();
        updateBgPill();
      }

      state.isBatchScanning = false;
      minimizeScanBtn.classList.add('hidden');
      ocrStatusText.textContent = 'Batch scan complete!';
      ocrPercentText.textContent = '100%';
      ocrProgressBar.style.width = '100%';
      updateBgPill();

      const newCount = state.extractedCandidates.filter((c) => !c.isDuplicate).length;
      if (ocrAutoSaveToggle.checked) {
        showToast(`Batch scan complete: ${totalAutoSaved} new ${totalAutoSaved === 1 ? 'link' : 'links'} auto-saved!`);
      } else {
        showToast(`Batch scan complete: ${newCount} new ${newCount === 1 ? 'link' : 'links'} ready to save!`);
      }
    }

    // =========================================================
    // 7. RENDER FUNCTIONS
    // =========================================================
    function formatPriceBadge(price) {
      if (price === null || price === undefined || price === '' || Number.isNaN(Number(price))) return '';
      const num = Number(price);
      if (num === 0) return 'Free';
      return `$${num % 1 === 0 ? num.toFixed(0) : num.toFixed(2)}`;
    }

    function getFilteredLinks() {
      const filtered = links.filter((item) => {
        if (state.activeView === 'liked' && !state.likedIds.has(item.id)) return false;
        if (state.activeView === 'playlist' && item.playlistId !== state.activePlaylistId) return false;
        if (state.activeView === 'home' && state.activeCategory !== 'All' && item.category !== state.activeCategory) {
          return false;
        }
        if (state.filters.pricing !== 'All' && (item.pricing || 'Free') !== state.filters.pricing) return false;
        if (state.filters.platform !== 'All' && (item.platform || 'Website') !== state.filters.platform) return false;
        if (state.filters.source !== 'All' && (item.source || 'Proprietary') !== state.filters.source) return false;
        if (state.filters.hosting !== 'All' && (item.hosting || 'Cloud-Based') !== state.filters.hosting) return false;
        if (state.filters.aiPowered !== 'All' && (item.aiPowered || 'No') !== state.filters.aiPowered) return false;
        if (state.filters.accessibility !== 'All' && (item.accessibility || 'Free Access') !== state.filters.accessibility) return false;
        if (state.filters.status !== 'All' && (item.status || 'Unverified') !== state.filters.status) return false;
        if (state.filters.minRating > 0 && (Number(item.rating) || 0) < state.filters.minRating) return false;

        if (state.searchQuery.trim() !== '') {
          const terms = state.searchQuery.toLowerCase().trim().split(/\s+/);
          const kw = Array.isArray(item.keywords) ? item.keywords.join(' ') : '';
          const haystack = `${item.name} ${item.domain} ${item.category} ${item.subcategory || ''} ${item.description} ${kw} ${item.pricing || ''} ${item.platform || ''}`.toLowerCase();
          if (!terms.every((t) => haystack.includes(t))) return false;
        }
        return true;
      });

      const indexed = filtered.map((item, idx) => ({ item, idx }));
      if (state.sortBy === 'az') {
        indexed.sort((a, b) => a.item.name.localeCompare(b.item.name));
      } else if (state.sortBy === 'za') {
        indexed.sort((a, b) => b.item.name.localeCompare(a.item.name));
      } else if (state.sortBy === 'newest') {
        indexed.sort((a, b) => (b.item.createdAt || 0) - (a.item.createdAt || 0));
      } else if (state.sortBy === 'oldest') {
        indexed.sort((a, b) => (a.item.createdAt || 0) - (b.item.createdAt || 0));
      } else if (state.sortBy === 'price-low') {
        indexed.sort((a, b) => {
          const pa = (a.item.price === null || a.item.price === undefined || a.item.price === '') ? Number.POSITIVE_INFINITY : Number(a.item.price);
          const pb = (b.item.price === null || b.item.price === undefined || b.item.price === '') ? Number.POSITIVE_INFINITY : Number(b.item.price);
          return pa !== pb ? pa - pb : a.idx - b.idx;
        });
      } else if (state.sortBy === 'price-high') {
        indexed.sort((a, b) => {
          const pa = (a.item.price === null || a.item.price === undefined || a.item.price === '') ? -1 : Number(a.item.price);
          const pb = (b.item.price === null || b.item.price === undefined || b.item.price === '') ? -1 : Number(b.item.price);
          return pb !== pa ? pb - pa : a.idx - b.idx;
        });
      } else if (state.sortBy === 'rating-high') {
        indexed.sort((a, b) => (Number(b.item.rating) || 0) - (Number(a.item.rating) || 0) || a.idx - b.idx);
      } else if (state.sortBy === 'category') {
        indexed.sort((a, b) => (a.item.category || '').localeCompare(b.item.category || '') || a.item.name.localeCompare(b.item.name));
      }
      return indexed.map((entry) => entry.item);
    }

    function renderSidebar() {
      likedCountBadge.textContent = state.likedIds.size;

      navHomeBtn.className = `nav-btn flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-semibold transition-colors ${
        state.activeView === 'home' ? 'theme-active' : 'theme-muted hover:opacity-100'
      }`;
      navLikedBtn.className = `nav-btn flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-semibold transition-colors ${
        state.activeView === 'liked' ? 'theme-active' : 'theme-muted hover:opacity-100'
      }`;

      playlistSidebarList.innerHTML = playlists.map((pl) => {
        const isActive = state.activeView === 'playlist' && state.activePlaylistId === pl.id;
        const count = links.filter((l) => l.playlistId === pl.id).length;
        return `
          <button
            data-playlist-id="${pl.id}"
            class="playlist-nav-btn w-full flex items-center gap-3 p-2 rounded-md text-left transition-colors ${
              isActive ? 'theme-active' : 'hover:bg-white/5'
            }"
          >
            <div class="w-10 h-10 rounded bg-gradient-to-br ${pl.gradient} flex items-center justify-center shrink-0 text-white">
              <i data-lucide="${pl.icon}" class="w-5 h-5"></i>
            </div>
            <div class="min-w-0 flex-1">
              <p class="text-sm font-semibold truncate">${pl.name}</p>
              <p class="text-xs theme-muted truncate">List • ${count} ${count === 1 ? 'link' : 'links'}</p>
            </div>
          </button>
        `;
      }).join('');
    }

    function renderHero() {
      if (state.activeView === 'home') {
        heroSection.className = 'mt-4 mb-6 rounded-xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-5 theme-card border';
        heroSection.innerHTML = `
          <div class="flex flex-col sm:flex-row sm:items-end gap-5">
            <div class="w-20 h-20 sm:w-28 sm:h-28 rounded-lg theme-accent-bg flex items-center justify-center shadow-xl shrink-0">
              <i data-lucide="compass" class="w-10 h-10 sm:w-12 sm:h-12"></i>
            </div>
            <div>
              <p class="text-xs font-bold uppercase tracking-widest theme-accent-text">Your Web Library</p>
              <h1 class="text-2xl sm:text-4xl font-extrabold tracking-tight mt-1">Discover & Launch</h1>
              <p class="text-sm theme-muted mt-1.5">Collect websites & apps, scan links from images, customize your theme, and share lists.</p>
            </div>
          </div>
        `;
      } else if (state.activeView === 'liked') {
        heroSection.className = 'mt-4 mb-6 rounded-xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-5 theme-card border';
        heroSection.innerHTML = `
          <div class="flex flex-col sm:flex-row sm:items-end gap-5">
            <div class="w-20 h-20 sm:w-28 sm:h-28 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-800 flex items-center justify-center shadow-xl shrink-0">
              <i data-lucide="heart" class="w-10 h-10 sm:w-12 sm:h-12 text-white fill-white"></i>
            </div>
            <div>
              <p class="text-xs font-bold uppercase tracking-widest theme-accent-text">Collection</p>
              <h1 class="text-2xl sm:text-4xl font-extrabold tracking-tight mt-1">Liked Links</h1>
              <p class="text-sm theme-muted mt-1.5">${state.likedIds.size} favorite websites and apps saved for quick access.</p>
            </div>
          </div>
          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <button id="launchAllBtn" class="inline-flex items-center gap-1.5 theme-accent-bg px-4 py-2 rounded-full text-xs sm:text-sm font-bold">
              <i data-lucide="play" class="w-3.5 h-3.5 fill-current"></i>
              <span>Launch All</span>
            </button>
            <button id="shareCurrentListBtn" class="inline-flex items-center gap-2 theme-elevated border theme-border px-4 py-2 rounded-full text-xs sm:text-sm font-semibold hover:opacity-90">
              <i data-lucide="share-2" class="w-4 h-4 theme-accent-text"></i>
              <span>Share Favorites</span>
            </button>
          </div>
        `;
      } else {
        const pl = playlists.find((p) => p.id === state.activePlaylistId);
        const count = links.filter((l) => l.playlistId === pl.id).length;
        heroSection.className = 'mt-4 mb-6 rounded-xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-5 theme-card border';
        heroSection.innerHTML = `
          <div class="flex flex-col sm:flex-row sm:items-end gap-5">
            <div class="w-20 h-20 sm:w-28 sm:h-28 rounded-lg bg-gradient-to-br ${pl.gradient} flex items-center justify-center shadow-xl shrink-0">
              <i data-lucide="${pl.icon}" class="w-10 h-10 sm:w-12 sm:h-12 text-white"></i>
            </div>
            <div>
              <p class="text-xs font-bold uppercase tracking-widest theme-muted">Playlist</p>
              <h1 class="text-2xl sm:text-4xl font-extrabold tracking-tight mt-1">${pl.name}</h1>
              <p class="text-sm theme-muted mt-1.5">${pl.description} • ${count} ${count === 1 ? 'link' : 'links'}</p>
            </div>
          </div>
          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <button id="renameCurrentListBtn" class="inline-flex items-center gap-1.5 theme-elevated border theme-border px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold hover:opacity-90">
              <i data-lucide="pencil" class="w-3.5 h-3.5"></i>
              <span>Rename</span>
            </button>
            <button id="deleteCurrentListBtn" class="inline-flex items-center gap-1.5 theme-elevated border theme-border px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold text-rose-400 hover:bg-rose-500/10">
              <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
              <span>Delete</span>
            </button>
            <button id="launchAllBtn" class="inline-flex items-center gap-1.5 theme-accent-bg px-4 py-2 rounded-full text-xs sm:text-sm font-bold">
              <i data-lucide="play" class="w-3.5 h-3.5 fill-current"></i>
              <span>Launch All</span>
            </button>
            <button id="shareCurrentListBtn" class="inline-flex items-center gap-2 theme-elevated border theme-border px-4 py-2 rounded-full text-xs sm:text-sm font-semibold hover:opacity-90">
              <i data-lucide="share-2" class="w-4 h-4 theme-accent-text"></i>
              <span>Share List</span>
            </button>
          </div>
        `;
      }
    }

    function renderCategoryPills() {
      const bar = document.getElementById('categoryFilterBar');
      if (state.activeView !== 'home') {
        bar.classList.add('hidden');
        return;
      }
      bar.classList.remove('hidden');

      const usedCategories = ['All', ...MASTER_CATEGORIES.filter((c) => links.some((l) => l.category === c))];
      if (state.activeCategory !== 'All' && !usedCategories.includes(state.activeCategory)) {
        usedCategories.push(state.activeCategory);
      }

      categoryPills.innerHTML = usedCategories.map((cat) => {
        const active = state.activeCategory === cat;
        const shortName = cat === 'All' ? 'All' : cat.split(',')[0].split('&')[0].trim();
        return `
          <button
            data-category="${cat}"
            title="${cat}"
            class="cat-pill px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
              active ? 'theme-accent-bg' : 'theme-elevated theme-muted hover:opacity-90'
            }"
          >${shortName}</button>
        `;
      }).join('');

      masterCategorySelect.innerHTML = `<option value="All">All 25 Master Categories (${links.length})</option>` +
        MASTER_CATEGORIES.map((cat, i) => {
          const count = links.filter((l) => l.category === cat).length;
          return `<option value="${cat}" ${state.activeCategory === cat ? 'selected' : ''}>${i + 1}. ${cat} (${count})</option>`;
        }).join('');
      masterCategorySelect.value = state.activeCategory;
    }

    function renderMasterCategorySelectInModal() {
      linkCategoryInput.innerHTML = MASTER_CATEGORIES.map((cat, i) =>
        `<option value="${cat}">${i + 1}. ${cat}</option>`
      ).join('');
    }

    function renderLinks() {
      const filtered = getFilteredLinks();
      resultCount.textContent = `${filtered.length} ${filtered.length === 1 ? 'item' : 'items'}`;

      if (state.activeView === 'home') {
        sectionHeading.textContent = state.activeCategory === 'All' ? 'All Saved Websites & Apps' : `${state.activeCategory} Apps`;
      } else if (state.activeView === 'liked') {
        sectionHeading.textContent = 'Your Favorites';
      } else {
        const pl = playlists.find((p) => p.id === state.activePlaylistId);
        sectionHeading.textContent = `${pl.name} Links`;
      }

      if (filtered.length === 0) {
        linksContainer.innerHTML = '';
        emptyState.classList.remove('hidden');
      } else {
        emptyState.classList.add('hidden');
        linksContainer.innerHTML = filtered.map((item) => {
          const isLiked = state.likedIds.has(item.id);
          return `
            <div draggable="true" data-link-id="${item.id}" class="group theme-link-card rounded-lg p-4 transition-all duration-200 border flex flex-col justify-between gap-3 cursor-grab active:cursor-grabbing">
              <div class="flex items-start gap-3.5">
                <div class="w-12 h-12 rounded-lg ${item.color} flex items-center justify-center shrink-0 text-white shadow-md overflow-hidden relative">
                  <img
                    src="https://www.google.com/s2/favicons?domain=${encodeURIComponent(item.domain)}&sz=64"
                    alt=""
                    class="w-7 h-7 rounded-sm object-contain z-10"
                    onerror="this.style.display='none'; this.nextElementSibling.style.display='block';"
                  />
                  <i data-lucide="${item.icon}" class="w-6 h-6 hidden"></i>
                </div>
                <div class="min-w-0 flex-1">
                  <div class="flex items-center justify-between gap-2">
                    <h3 class="font-bold text-base truncate">${item.name}</h3>
                    <div class="flex items-center gap-1 shrink-0">
                      <button
                        data-like-id="${item.id}"
                        class="like-btn p-1.5 rounded-full hover:bg-white/10 transition"
                        aria-label="Toggle favorite"
                        title="${isLiked ? 'Remove from Liked Links' : 'Save to Liked Links'}"
                      >
                        <i data-lucide="heart" class="w-4 h-4 ${isLiked ? 'theme-accent-text' : 'theme-muted'}" style="${isLiked ? 'fill: var(--accent);' : ''}"></i>
                      </button>
                      <button
                        data-edit-id="${item.id}"
                        class="edit-btn p-1.5 rounded-full theme-muted hover:opacity-100 hover:bg-white/10 transition"
                        aria-label="Edit or move link"
                        title="Edit or move link"
                      >
                        <i data-lucide="pencil" class="w-4 h-4"></i>
                      </button>
                      <button
                        data-delete-id="${item.id}"
                        class="delete-btn p-1.5 rounded-full theme-muted hover:text-rose-400 hover:bg-white/10 transition"
                        aria-label="Remove link"
                        title="Remove link"
                      >
                        <i data-lucide="trash-2" class="w-4 h-4"></i>
                      </button>
                    </div>
                  </div>
                  <p class="text-xs theme-muted truncate">${item.domain}${item.subcategory ? ` • ${item.subcategory}` : ""}</p>
                </div>
              </div>

              <p class="text-xs theme-muted leading-relaxed line-clamp-2">${item.description}</p>

              <div class="flex items-center justify-between gap-2 pt-1">
                <div class="flex items-center flex-wrap gap-1 min-w-0">
                  <span class="text-[10px] font-medium px-2 py-0.5 rounded-full theme-elevated theme-muted truncate max-w-[140px]" title="${item.category}">${item.category.split(',')[0].split('&')[0].trim()}</span>
                  ${item.pricing ? `<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full theme-elevated theme-accent-text shrink-0">${item.pricing}</span>` : ''}
                  ${item.aiPowered === 'Yes' ? `<span class="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 shrink-0">AI</span>` : ''}
                  ${item.rating ? `<span class="text-[10px] font-semibold px-1.5 py-0.5 rounded-full theme-elevated text-amber-300 shrink-0">★${item.rating}</span>` : ''}
                  ${(item.appScheme || item.storeUrl) ? `
                    <button
                      type="button"
                      data-toggle-installed-id="${item.id}"
                      class="toggle-installed-btn text-[10px] font-semibold px-2 py-1 rounded-full border theme-border ${item.isInstalled ? 'theme-accent-text' : 'theme-muted'} hover:opacity-90 shrink-0"
                      title="${item.isInstalled ? 'Opens app directly — click if not installed' : 'Opens official store/download — click once installed'}"
                    >
                      ${item.isInstalled ? 'Installed ✓' : 'Get App'}
                    </button>
                  ` : ''}
                </div>
                <a
                  href="${getResolvedLaunchUrl(item)}"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-launch-id="${item.id}"
                  class="launch-btn inline-flex items-center gap-1.5 theme-accent-bg font-bold text-xs px-3.5 py-2 rounded-full transition transform group-hover:scale-105 active:scale-95 shrink-0"
                >
                  <i data-lucide="play" class="w-3.5 h-3.5 fill-current"></i>
                  <span>${item.isInstalled && item.appScheme ? 'Open App' : (!item.isInstalled && item.storeUrl ? 'Install' : 'Open')}</span>
                </a>
              </div>
            </div>
          `;
        }).join('');
      }
    }

    function renderPlaylistSelectOptions() {
      const optionsHtml = playlists.map((pl) => {
        const selected = state.activeView === 'playlist' && state.activePlaylistId === pl.id ? 'selected' : '';
        return `<option value="${pl.id}" ${selected}>${pl.name}</option>`;
      }).join('');
      linkPlaylistSelect.innerHTML = optionsHtml;
      ocrTargetPlaylistSelect.innerHTML = optionsHtml;
    }

    function renderAll() {
      renderSidebar();
      renderHero();
      renderCategoryPills();
      renderLinks();
      renderPlaylistSelectOptions();
      renderMasterCategorySelectInModal();
      lucide.createIcons();
    }

    // =========================================================
    // 8. EVENT LISTENERS
    // =========================================================
    openSidebarBtn.addEventListener('click', () => toggleSidebar(true));
    closeSidebarBtn.addEventListener('click', () => toggleSidebar(false));
    sidebarBackdrop.addEventListener('click', () => toggleSidebar(false));

    navHomeBtn.addEventListener('click', () => {
      state.activeView = 'home';
      state.activePlaylistId = null;
      toggleSidebar(false);
      renderAll();
    });

    navLikedBtn.addEventListener('click', () => {
      state.activeView = 'liked';
      state.activePlaylistId = null;
      toggleSidebar(false);
      renderAll();
    });

    playlistSidebarList.addEventListener('click', (e) => {
      const btn = e.target.closest('.playlist-nav-btn');
      if (!btn) return;
      state.activeView = 'playlist';
      state.activePlaylistId = btn.dataset.playlistId;
      toggleSidebar(false);
      renderAll();
    });

    heroSection.addEventListener('click', (e) => {
      if (e.target.closest('#renameCurrentListBtn')) {
        const pl = playlists.find((p) => p.id === state.activePlaylistId);
        if (!pl) return;
        state.editingPlaylistId = pl.id;
        newListModalTitle.textContent = 'Rename & Style List';
        saveListSubmitBtn.textContent = 'Save Changes';
        listNameInput.value = pl.name;
        listDescInput.value = pl.description || '';
        listThemeSelect.value = pl.gradient || 'from-lime-400 to-emerald-600';
        openModal(newListModal);
        listNameInput.focus();
        return;
      }

      if (e.target.closest('#deleteCurrentListBtn')) {
        const pl = playlists.find((p) => p.id === state.activePlaylistId);
        if (!pl) return;
        if (playlists.length <= 1) {
          showToast('Keep at least one list in your library');
          return;
        }
        const count = links.filter((l) => l.playlistId === pl.id).length;
        deleteListMessage.textContent = count > 0
          ? `Delete "${pl.name}"? Its ${count} ${count === 1 ? 'link' : 'links'} will be moved to "${playlists.find((p) => p.id !== pl.id).name}".`
          : `Delete "${pl.name}"? This cannot be undone.`;
        openModal(deleteListModal);
        return;
      }

      if (e.target.closest('#launchAllBtn')) {
        const itemsToOpen = getFilteredLinks();
        if (itemsToOpen.length === 0) {
          showToast('No links in this view to launch');
          return;
        }
        let blocked = 0;
        itemsToOpen.forEach((item) => {
          const win = window.open(getResolvedLaunchUrl(item), '_blank', 'noopener,noreferrer');
          if (!win) blocked++;
        });
        showToast(blocked > 0
          ? `Opened ${itemsToOpen.length - blocked} links (allow popups to launch all ${itemsToOpen.length})`
          : `Launched all ${itemsToOpen.length} links!`);
        return;
      }

      const shareBtn = e.target.closest('#shareCurrentListBtn');
      if (!shareBtn) return;
      if (state.activeView === 'liked') {
        const likedItems = links.filter((l) => state.likedIds.has(l.id));
        openShareModalForPlaylist({ name: 'Liked Links', description: 'Favorite websites and apps' }, likedItems);
      } else if (state.activeView === 'playlist') {
        const pl = playlists.find((p) => p.id === state.activePlaylistId);
        const items = links.filter((l) => l.playlistId === pl.id);
        openShareModalForPlaylist(pl, items);
      }
    });

    categoryPills.addEventListener('click', (e) => {
      const pill = e.target.closest('.cat-pill');
      if (!pill) return;
      state.activeCategory = pill.dataset.category;
      renderAll();
    });

    masterCategorySelect.addEventListener('change', (e) => {
      state.activeCategory = e.target.value;
      renderAll();
    });

    toggleFiltersBtn.addEventListener('click', () => {
      attributeFiltersPanel.classList.toggle('hidden');
    });

    function updateFilterBadgeAndRender() {
      let count = 0;
      if (state.filters.pricing !== 'All') count++;
      if (state.filters.platform !== 'All') count++;
      if (state.filters.source !== 'All') count++;
      if (state.filters.hosting !== 'All') count++;
      if (state.filters.aiPowered !== 'All') count++;
      if (state.filters.accessibility !== 'All') count++;
      if (state.filters.status !== 'All') count++;
      if (state.filters.minRating > 0) count++;
      activeFilterCountBadge.textContent = count;
      activeFilterCountBadge.classList.toggle('hidden', count === 0);
      renderLinks();
      lucide.createIcons();
    }

    [
      [filterPricing, 'pricing'],
      [filterPlatform, 'platform'],
      [filterSource, 'source'],
      [filterHosting, 'hosting'],
      [filterAi, 'aiPowered'],
      [filterAccess, 'accessibility'],
      [filterStatus, 'status']
    ].forEach(([el, key]) => {
      el.addEventListener('change', (e) => {
        state.filters[key] = e.target.value;
        updateFilterBadgeAndRender();
      });
    });

    filterRating.addEventListener('change', (e) => {
      state.filters.minRating = Number(e.target.value) || 0;
      updateFilterBadgeAndRender();
    });

    clearFiltersBtn.addEventListener('click', () => {
      state.filters = { pricing: 'All', platform: 'All', source: 'All', hosting: 'All', aiPowered: 'All', accessibility: 'All', status: 'All', minRating: 0 };
      filterPricing.value = 'All';
      filterPlatform.value = 'All';
      filterSource.value = 'All';
      filterHosting.value = 'All';
      filterAi.value = 'All';
      filterAccess.value = 'All';
      filterStatus.value = 'All';
      filterRating.value = '0';
      updateFilterBadgeAndRender();
    });

    sortSelect.addEventListener('change', (e) => {
      state.sortBy = e.target.value;
      renderLinks();
      lucide.createIcons();
    });

    searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      clearSearchBtn.classList.toggle('hidden', state.searchQuery === '');
      renderLinks();
      lucide.createIcons();
    });

    clearSearchBtn.addEventListener('click', () => {
      searchInput.value = '';
      state.searchQuery = '';
      clearSearchBtn.classList.add('hidden');
      renderLinks();
      lucide.createIcons();
    });

    linksContainer.addEventListener('click', (e) => {
      const likeBtn = e.target.closest('.like-btn');
      if (likeBtn) {
        const id = likeBtn.dataset.likeId;
        const item = links.find((l) => l.id === id);
        if (state.likedIds.has(id)) {
          state.likedIds.delete(id);
          showToast(`Removed ${item.name} from Liked Links`);
        } else {
          state.likedIds.add(id);
          showToast(`Saved ${item.name} to Liked Links`);
        }
        saveData();
        renderAll();
        return;
      }

      const editBtn = e.target.closest('.edit-btn');
      if (editBtn) {
        const id = editBtn.dataset.editId;
        const item = links.find((l) => l.id === id);
        if (!item) return;
        state.editingLinkId = item.id;
        addLinkModalTitle.textContent = 'Edit or Move Link';
        saveLinkSubmitBtn.textContent = 'Save Changes';
        renderPlaylistSelectOptions();
        linkNameInput.value = item.name;
        linkUrlInput.value = item.url;
        renderMasterCategorySelectInModal();
        linkCategoryInput.value = migrateCategory(item.category);
        linkSubcategoryInput.value = item.subcategory || '';
        linkPricingSelect.value = item.pricing || 'Free';
        linkPlatformSelect.value = item.platform || 'Website';
        linkSourceSelect.value = item.source || 'Proprietary';
        linkHostingSelect.value = item.hosting || 'Cloud-Based';
        linkAiSelect.value = item.aiPowered || 'No';
        linkAccessSelect.value = item.accessibility || 'Free Access';
        linkStatusSelect.value = item.status || 'Verified';
        linkRatingSelect.value = item.rating || '';
        linkPlaylistSelect.value = item.playlistId || playlists[0].id;
        linkDescInput.value = item.description || '';
        linkKeywordsInput.value = Array.isArray(item.keywords) ? item.keywords.join(', ') : '';
        linkPriceInput.value = (item.price !== null && item.price !== undefined && item.price !== '') ? item.price : '';
        linkAppSchemeInput.value = item.appScheme || '';
        linkInstalledCheckbox.checked = Boolean(item.isInstalled);
        categoryManuallyEdited = true;
        duplicateWarning.classList.add('hidden');
        openModal(addLinkModal);
        linkNameInput.focus();
        return;
      }

      const deleteBtn = e.target.closest('.delete-btn');
      if (deleteBtn) {
        const id = deleteBtn.dataset.deleteId;
        const item = links.find((l) => l.id === id);
        links = links.filter((l) => l.id !== id);
        state.likedIds.delete(id);
        saveData();
        renderAll();
        showToast(`Removed ${item ? item.name : 'link'}`);
        return;
      }

      const toggleInstalledBtn = e.target.closest('.toggle-installed-btn');
      if (toggleInstalledBtn) {
        const id = toggleInstalledBtn.dataset.toggleInstalledId;
        const item = links.find((l) => l.id === id);
        if (item) {
          item.isInstalled = !item.isInstalled;
          saveData();
          renderAll();
          showToast(item.isInstalled
            ? `${item.name} switched to direct app link`
            : `${item.name} switched to official store/download link`);
        }
        return;
      }

      const launchBtn = e.target.closest('.launch-btn');
      if (launchBtn) {
        const id = launchBtn.dataset.launchId;
        const item = links.find((l) => l.id === id);
        if (item) {
          const targetUrl = getResolvedLaunchUrl(item);
          state.lastLaunched = item;
          npTitle.textContent = item.name;
          npSubtitle.textContent = item.isInstalled && item.appScheme
            ? `Opened app directly (${item.appScheme})`
            : (!item.isInstalled && item.storeUrl ? `Opened official store for ${item.name}` : `${item.domain} • Opened just now`);
          npOpenBtn.href = targetUrl;
          npOpenBtn.classList.remove('hidden');
          npOpenBtn.classList.add('inline-flex');
          showToast(`Opening ${item.name}...`);
        }
      }
    });

    // Add Link Modal
    openAddLinkModalBtn.addEventListener('click', () => {
      state.editingLinkId = null;
      addLinkModalTitle.textContent = 'Add Website or App';
      saveLinkSubmitBtn.textContent = 'Save Link';
      addLinkForm.reset();
      renderPlaylistSelectOptions();
      duplicateWarning.classList.add('hidden');
      categoryManuallyEdited = false;
      renderMasterCategorySelectInModal();
      linkCategoryInput.value = MASTER_CATEGORIES[0];
      linkSubcategoryInput.value = '';
      linkPricingSelect.value = 'Free';
      linkPlatformSelect.value = 'Website';
      linkSourceSelect.value = 'Proprietary';
      linkHostingSelect.value = 'Cloud-Based';
      linkAiSelect.value = 'No';
      linkAccessSelect.value = 'Free Access';
      linkStatusSelect.value = 'Verified';
      linkRatingSelect.value = '';
      linkAppSchemeInput.value = '';
      linkPriceInput.value = '';
      linkInstalledCheckbox.checked = false;
      openModal(addLinkModal);
      linkNameInput.focus();
    });

    function autoFillCategory() {
      if (categoryManuallyEdited) return;
      const detected = detectCategory(linkUrlInput.value, linkNameInput.value, linkDescInput.value);
      linkCategoryInput.value = detected;
      if (/chatgpt|openai|claude|gemini|perplexity|midjourney/i.test(`${linkUrlInput.value} ${linkNameInput.value}`)) {
        linkAiSelect.value = 'Yes';
      }
    }

    linkCategoryInput.addEventListener('change', () => {
      categoryManuallyEdited = true;
    });
    linkNameInput.addEventListener('input', autoFillCategory);
    closeAddLinkModalBtn.addEventListener('click', () => closeModal(addLinkModal));
    cancelAddLinkBtn.addEventListener('click', () => closeModal(addLinkModal));

    linkUrlInput.addEventListener('input', () => {
      autoFillCategory();
      const val = linkUrlInput.value.trim();
      if (!val) {
        duplicateWarning.classList.add('hidden');
        return;
      }
      const existing = findDuplicateLink(val, state.editingLinkId);
      if (existing) {
        duplicateWarningText.textContent = `Already saved as "${existing.name}" (${existing.domain}).`;
        duplicateWarning.classList.remove('hidden');
      } else {
        duplicateWarning.classList.add('hidden');
      }
    });

    addLinkForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = linkNameInput.value.trim();
      const url = normalizeUrl(linkUrlInput.value);

      const existing = findDuplicateLink(url, state.editingLinkId);
      if (existing) {
        duplicateWarningText.textContent = `Already saved as "${existing.name}" (${existing.domain}).`;
        duplicateWarning.classList.remove('hidden');
        showToast(`Skipped duplicate: ${existing.name} is already saved`);
        return;
      }

      const description = linkDescInput.value.trim() || `Saved link to ${extractDomain(url)}`;
      const category = linkCategoryInput.value.trim() || detectCategory(url, name, description);
      const playlistId = linkPlaylistSelect.value;
      const keywords = linkKeywordsInput.value
        .split(',')
        .map((k) => k.trim())
        .filter(Boolean);

      if (state.editingLinkId) {
        const target = links.find((l) => l.id === state.editingLinkId);
        if (target) {
          target.name = name;
          target.url = url;
          target.domain = extractDomain(url);
          target.category = category;
          target.subcategory = linkSubcategoryInput.value.trim();
          target.keywords = keywords;
          target.pricing = linkPricingSelect.value;
          target.platform = linkPlatformSelect.value;
          target.source = linkSourceSelect.value;
          target.hosting = linkHostingSelect.value;
          target.aiPowered = linkAiSelect.value;
          target.accessibility = linkAccessSelect.value;
          target.status = linkStatusSelect.value;
          target.rating = linkRatingSelect.value ? Number(linkRatingSelect.value) : null;
          target.playlistId = playlistId;
          target.description = description;
          target.appScheme = linkAppSchemeInput.value.trim();
          target.isInstalled = linkInstalledCheckbox.checked;
          target.price = linkPriceInput.value.trim() !== '' ? Number(linkPriceInput.value) : null;
        }
        showToast(`Updated ${name}`);
      } else {
        const colors = ['bg-emerald-700', 'bg-indigo-600', 'bg-purple-600', 'bg-sky-700', 'bg-amber-600', 'bg-rose-700'];
        links.unshift({
          id: `link_${Date.now()}`,
          name,
          url,
          domain: extractDomain(url),
          category,
          subcategory: linkSubcategoryInput.value.trim(),
          keywords,
          pricing: linkPricingSelect.value,
          platform: linkPlatformSelect.value,
          source: linkSourceSelect.value,
          hosting: linkHostingSelect.value,
          aiPowered: linkAiSelect.value,
          accessibility: linkAccessSelect.value,
          status: linkStatusSelect.value,
          rating: linkRatingSelect.value ? Number(linkRatingSelect.value) : null,
          playlistId,
          description,
          appScheme: linkAppSchemeInput.value.trim(),
          storeUrl: '',
          isInstalled: linkInstalledCheckbox.checked,
          price: linkPriceInput.value.trim() !== '' ? Number(linkPriceInput.value) : null,
          createdAt: Date.now(),
          color: colors[links.length % colors.length],
          icon: 'globe'
        });
        showToast(`Added ${name} to your library`);
      }

      state.editingLinkId = null;
      saveData();
      addLinkForm.reset();
      categoryManuallyEdited = false;
      duplicateWarning.classList.add('hidden');
      closeModal(addLinkModal);
      renderAll();
    });

    // New List Modal
    openNewListModalBtn.addEventListener('click', () => {
      state.editingPlaylistId = null;
      newListModalTitle.textContent = 'Create New List';
      saveListSubmitBtn.textContent = 'Create List';
      newListForm.reset();
      openModal(newListModal);
      listNameInput.focus();
    });
    closeNewListModalBtn.addEventListener('click', () => closeModal(newListModal));
    cancelNewListBtn.addEventListener('click', () => closeModal(newListModal));

    newListForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = listNameInput.value.trim();
      const description = listDescInput.value.trim() || 'Custom collection of websites and apps.';
      const gradient = listThemeSelect.value;

      if (state.editingPlaylistId) {
        const pl = playlists.find((p) => p.id === state.editingPlaylistId);
        if (pl) {
          pl.name = name;
          pl.description = description;
          pl.gradient = gradient;
        }
        showToast(`Updated list "${name}"`);
      } else {
        const newList = {
          id: `list_${Date.now()}`,
          name,
          description,
          gradient,
          icon: 'folder-heart'
        };
        playlists.push(newList);
        state.activeView = 'playlist';
        state.activePlaylistId = newList.id;
        showToast(`Created list "${name}"`);
      }

      state.editingPlaylistId = null;
      saveData();
      newListForm.reset();
      closeModal(newListModal);
      toggleSidebar(false);
      renderAll();
    });

    // Delete List Modal Handlers
    closeDeleteListModalBtn.addEventListener('click', () => closeModal(deleteListModal));
    cancelDeleteListBtn.addEventListener('click', () => closeModal(deleteListModal));
    confirmDeleteListBtn.addEventListener('click', () => {
      const targetId = state.activePlaylistId;
      const fallback = playlists.find((p) => p.id !== targetId);
      if (!fallback) return;
      links.forEach((l) => {
        if (l.playlistId === targetId) l.playlistId = fallback.id;
      });
      playlists = playlists.filter((p) => p.id !== targetId);
      state.activeView = 'home';
      state.activePlaylistId = null;
      saveData();
      closeModal(deleteListModal);
      renderAll();
      showToast('List deleted');
    });

    // Backup & Restore Modal Handlers
    openBackupModalBtn.addEventListener('click', () => openModal(backupModal));
    closeBackupModalBtn.addEventListener('click', () => closeModal(backupModal));

    exportBackupBtn.addEventListener('click', () => {
      const payload = {
        app: 'Our Digital wURLds',
        exportedAt: new Date().toISOString(),
        playlists,
        links,
        likedIds: Array.from(state.likedIds),
        theme: currentTheme,
        customApps
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `our-digital-wurlds-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('Backup file downloaded!');
    });

    restoreBackupInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          const data = JSON.parse(ev.target.result);
          if (!Array.isArray(data.playlists) || !Array.isArray(data.links)) {
            showToast('Invalid backup file format');
            return;
          }
          const existingPlaylistIds = new Set(playlists.map((p) => p.id));
          for (const pl of data.playlists) {
            if (pl.id && pl.name && !existingPlaylistIds.has(pl.id)) {
              playlists.push(pl);
              existingPlaylistIds.add(pl.id);
            }
          }
          let added = 0;
          for (const item of data.links) {
            if (!item.url || findDuplicateLink(item.url)) continue;
            links.unshift(item);
            added++;
          }
          if (Array.isArray(data.likedIds)) {
            data.likedIds.forEach((id) => state.likedIds.add(id));
          }
          if (isValidTheme(data.theme)) {
            applyTheme(data.theme);
          }
          if (Array.isArray(data.customApps)) {
            const existingNames = new Set(customApps.map((a) => a.name.toLowerCase()));
            for (const app of data.customApps) {
              if (app.name && app.webUrl && !existingNames.has(app.name.toLowerCase())) {
                customApps.push(app);
                existingNames.add(app.name.toLowerCase());
              }
            }
            saveCustomApps();
          }
          saveData();
          renderAll();
          closeModal(backupModal);
          showToast(`Restored ${added} new ${added === 1 ? 'link' : 'links'} from backup`);
        } catch {
          showToast('Could not read backup file');
        }
      };
      reader.readAsText(file);
      restoreBackupInput.value = '';
    });

    // Batch Scan Image Modal & Background Mode
    function closeOrMinimizeScanModal() {
      if (state.isBatchScanning && ocrBackgroundToggle.checked) {
        closeModal(scanImageModal);
        updateBgPill();
        showToast('Scanning continues in the background');
      } else {
        if (state.isBatchScanning) state.batchAbortRequested = true;
        closeModal(scanImageModal);
        updateBgPill();
      }
    }

    openScanImageModalBtn.addEventListener('click', () => {
      renderPlaylistSelectOptions();
      openModal(scanImageModal);
      updateBgPill();
    });
    closeScanImageModalBtn.addEventListener('click', closeOrMinimizeScanModal);
    cancelScanImageBtn.addEventListener('click', closeOrMinimizeScanModal);
    minimizeScanBtn.addEventListener('click', () => {
      ocrBackgroundToggle.checked = true;
      closeOrMinimizeScanModal();
    });
    bgScanViewBtn.addEventListener('click', () => {
      openModal(scanImageModal);
      updateBgPill();
    });

    imageFileInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files.length > 0) {
        processBatchImages(e.target.files);
        imageFileInput.value = '';
      }
    });

    imageDropZone.addEventListener('dragover', (e) => {
      e.preventDefault();
      imageDropZone.classList.add('border-white/60');
    });
    imageDropZone.addEventListener('dragleave', () => {
      imageDropZone.classList.remove('border-white/60');
    });
    imageDropZone.addEventListener('drop', (e) => {
      e.preventDefault();
      imageDropZone.classList.remove('border-white/60');
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        processBatchImages(e.dataTransfer.files);
      }
    });

    window.addEventListener('paste', (e) => {
      if (scanImageModal.classList.contains('hidden')) return;
      const items = e.clipboardData && e.clipboardData.items;
      if (!items) return;
      const pastedFiles = [];
      for (const item of items) {
        if (item.type.startsWith('image/')) {
          const file = item.getAsFile();
          if (file) pastedFiles.push(file);
        }
      }
      if (pastedFiles.length > 0) processBatchImages(pastedFiles);
    });

    rescanTextBtn.addEventListener('click', () => {
      state.extractedCandidates = extractLinksFromText(ocrExtractedText.value);
      renderFoundLinks();
    });

    foundLinksList.addEventListener('change', (e) => {
      const cb = e.target.closest('.candidate-checkbox');
      if (!cb) return;
      const idx = Number(cb.dataset.candidateIndex);
      if (state.extractedCandidates[idx]) {
        state.extractedCandidates[idx].selected = cb.checked;
        renderFoundLinks();
      }
    });

    saveExtractedLinksBtn.addEventListener('click', () => {
      const playlistId = ocrTargetPlaylistSelect.value;
      const toAdd = state.extractedCandidates.filter((c) => c.selected && !c.isDuplicate);
      const addedCount = saveCandidateList(toAdd, playlistId);

      if (addedCount > 0) {
        showToast(`Saved ${addedCount} new ${addedCount === 1 ? 'link' : 'links'}!`);
      }
      closeModal(scanImageModal);
      updateBgPill();
    });

    // Share & Import Modals
    closeShareModalBtn.addEventListener('click', () => closeModal(shareModal));
    copyShareLinkBtn.addEventListener('click', () => copyText(shareLinkOutput.value, 'Share link'));
    copyShareCodeBtn.addEventListener('click', () => copyText(shareCodeOutput.value, 'Share code'));

    openImportModalBtn.addEventListener('click', () => {
      openModal(importModal);
      importInput.focus();
    });
    closeImportModalBtn.addEventListener('click', () => closeModal(importModal));
    cancelImportBtn.addEventListener('click', () => closeModal(importModal));

    importListForm.addEventListener('submit', (e) => {
      e.preventDefault();
      try {
        const payload = decodeSharePayload(importInput.value);
        importListForm.reset();
        closeModal(importModal);
        toggleSidebar(false);
        importSharedPayload(payload);
      } catch {
        showToast('Could not read that share link or code');
      }
    });

    // Theme Modal
    openThemeModalBtn.addEventListener('click', () => openModal(themeModal));
    closeThemeModalBtn.addEventListener('click', () => closeModal(themeModal));

    themePresetsGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('.theme-preset-btn');
      if (!btn) return;
      const preset = themePresets.find((p) => p.id === btn.dataset.presetId);
      if (preset) {
        applyTheme({ accent: preset.accent, mode: preset.mode });
        showToast(`Theme set to ${preset.name}`);
      }
    });

    customAccentInput.addEventListener('input', (e) => {
      applyTheme({ accent: e.target.value, mode: currentTheme.mode });
    });
    customAccentInput.addEventListener('change', (e) => {
      applyTheme({ accent: e.target.value, mode: currentTheme.mode });
    });

    modeDarkBtn.addEventListener('click', () => {
      applyTheme({ accent: currentTheme.accent, mode: 'dark' });
    });

    modeLightBtn.addEventListener('click', () => {
      applyTheme({ accent: currentTheme.accent, mode: 'light' });
    });

    setDefaultThemeBtn.addEventListener('click', () => {
      try {
        localStorage.setItem(DEFAULT_THEME_KEY, JSON.stringify(currentTheme));
      } catch (err) {}
      saveTheme(currentTheme);
      showToast('Saved current theme as your automatic default!');
    });

    // Check URL hash on load for shared playlists (#share=...)
    if (window.location.hash && window.location.hash.includes('share=')) {
      try {
        const payload = decodeSharePayload(window.location.hash);
        importSharedPayload(payload);
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, '', window.location.pathname + window.location.search);
        }
      } catch {}
    }


    // Drag-and-drop card reordering
    linksContainer.addEventListener('dragstart', (e) => {
      const card = e.target.closest('[data-link-id]');
      if (!card) return;
      state.draggedLinkId = card.dataset.linkId;
      card.classList.add('opacity-50');
      if (e.dataTransfer) e.dataTransfer.effectAllowed = 'move';
    });

    linksContainer.addEventListener('dragover', (e) => {
      e.preventDefault();
      if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
    });

    linksContainer.addEventListener('drop', (e) => {
      e.preventDefault();
      const targetCard = e.target.closest('[data-link-id]');
      if (!targetCard || !state.draggedLinkId) return;
      const targetId = targetCard.dataset.linkId;
      if (targetId === state.draggedLinkId) return;

      const fromIdx = links.findIndex((l) => l.id === state.draggedLinkId);
      const toIdx = links.findIndex((l) => l.id === targetId);
      if (fromIdx === -1 || toIdx === -1) return;

      const [moved] = links.splice(fromIdx, 1);
      links.splice(toIdx, 0, moved);
      state.draggedLinkId = null;
      state.sortBy = 'custom';
      sortSelect.value = 'custom';
      saveData();
      renderAll();
      showToast('Reordered links');
    });

    linksContainer.addEventListener('dragend', () => {
      state.draggedLinkId = null;
      renderLinks();
      lucide.createIcons();
    });

    // Custom App Catalog Editor
    function renderCustomAppsList() {
      if (customApps.length === 0) {
        customAppsList.innerHTML = `<p class="text-xs theme-muted py-3 text-center">No custom app rules yet. Add one above so the scanner recognizes it by name!</p>`;
        return;
      }
      customAppsList.innerHTML = customApps.map((app, idx) => `
        <div class="flex items-center justify-between gap-3 p-2.5 rounded-lg theme-elevated border theme-border">
          <div class="min-w-0">
            <div class="flex items-center gap-2">
              <span class="text-xs font-bold">${app.name}</span>
              <span class="text-[10px] px-2 py-0.5 rounded-full theme-card border theme-border">${app.category || 'General'}</span>
            </div>
            <p class="text-[11px] theme-muted truncate">${app.webUrl}${app.appScheme ? ` • ${app.appScheme}` : ''}</p>
          </div>
          <button type="button" data-remove-custom-app="${idx}" class="p-1.5 rounded-full theme-muted hover:text-rose-400 hover:bg-white/10 shrink-0" aria-label="Delete rule">
            <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
          </button>
        </div>
      `).join('');
      lucide.createIcons();
    }

    openAppCatalogModalBtn.addEventListener('click', () => {
      renderCustomAppsList();
      openModal(appCatalogModal);
      customAppNameInput.focus();
    });
    closeAppCatalogModalBtn.addEventListener('click', () => closeModal(appCatalogModal));

    addCustomAppForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = customAppNameInput.value.trim();
      const webUrl = normalizeUrl(customAppWebInput.value);
      const appScheme = customAppSchemeInput.value.trim();
      const storeUrl = customAppStoreInput.value.trim() ? normalizeUrl(customAppStoreInput.value) : '';
      const category = customAppCatInput.value.trim() || 'General';

      customApps.unshift({
        name,
        aliases: [name.toLowerCase()],
        webUrl,
        appScheme,
        iosStore: storeUrl,
        androidStore: storeUrl,
        desktopStore: storeUrl || webUrl,
        category
      });
      saveCustomApps();
      addCustomAppForm.reset();
      customAppCatInput.value = 'Productivity';
      renderCustomAppsList();
      showToast(`Added "${name}" to OCR app rules`);
    });

    customAppsList.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-remove-custom-app]');
      if (!btn) return;
      const idx = Number(btn.dataset.removeCustomApp);
      customApps.splice(idx, 1);
      saveCustomApps();
      renderCustomAppsList();
      showToast('Removed app rule');
    });

    // Initial render
    applyTheme(currentTheme);
    renderAll();
