import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState, useRef, useEffect } from 'react';
import { Newspaper, Search, Home, ChevronDown, ChevronLeft, ChevronRight, User, UserRoundPlus, LogOut, Globe, CalendarDays, Bell, CloudSun, Sun, Cloud, CloudRain, CloudDrizzle, CloudSnow, CloudFog, CloudLightning, Headphones, Youtube, Facebook, Instagram, MapPin, } from 'lucide-react';
import { useApp } from '../context';
import { DISTRICTS, CATEGORIES } from '../types';
import { getUserLocation } from '../utils';
// ============================================
// CATEGORY TRANSLATIONS
// ============================================
const CATEGORY_TRANSLATIONS = {
    Home: {
        en: 'Home',
        te: 'హోమ్',
        hi: 'होम',
    },
    'Local News': {
        en: 'Local News',
        te: 'స్థానిక వార్తలు',
        hi: 'स्थानीय समाचार',
    },
    'District News': {
        en: 'District News',
        te: 'జిల్లా వార్తలు',
        hi: 'जिला समाचार',
    },
    'Audio News': {
        en: 'Audio News',
        te: 'ఆడియో వార్తలు',
        hi: 'ऑडियो समाचार',
    },
    Politics: {
        en: 'Politics',
        te: 'రాజకీయాలు',
        hi: 'राजनीति',
    },
    Sports: {
        en: 'Sports',
        te: 'క్రీడలు',
        hi: 'खेल',
    },
    Business: {
        en: 'Business',
        te: 'వ్యాపారం',
        hi: 'व्यापार',
    },
    Finance: {
        en: 'Finance',
        te: 'ఆర్థికం',
        hi: 'वित्त',
    },
    Education: {
        en: 'Education',
        te: 'విద్య',
        hi: 'शिक्षा',
    },
    Health: {
        en: 'Health',
        te: 'ఆరోగ్యం',
        hi: 'स्वास्थ्य',
    },
    Entertainment: {
        en: 'Entertainment',
        te: 'వినోదం',
        hi: 'मनोरंजन',
    },
    Technology: {
        en: 'Technology',
        te: 'సాంకేతికత',
        hi: 'प्रौद्योगिकी',
    },
};
// ============================================
// HEADER COMPONENT
// ============================================
export function Header() {
    const { t, lang, setLang, navigate, route, session, currentUser, currentReporter, logout, location, setLocation, district, setDistrict, } = useApp();
    const currentLang = lang === 'te' || lang === 'hi' ? lang : 'en';
    const getCategoryLabel = (category) => {
        return (CATEGORY_TRANSLATIONS[category]?.[currentLang] ||
            category);
    };
    const [searchQ, setSearchQ] = useState('');
    const [showTopSearch, setShowTopSearch] = useState(false);
    const [showLang, setShowLang] = useState(false);
    const [showLoc, setShowLoc] = useState(false);
    const [showProfile, setShowProfile] = useState(false);
    const [activeCategory, setActiveCategory] = useState('Home');
    const [weather, setWeather] = useState(null);
    const [weatherLoading, setWeatherLoading] = useState(false);
    const [weatherError, setWeatherError] = useState(false);
    const [detectedLocation, setDetectedLocation] = useState(null);
    // ============================================
    // LOCATION DETECTION REFS
    // ============================================
    // Prevent repeated automatic GPS requests.
    const autoLocationRequestedRef = useRef(false);
    // Prevent automatic GPS from overriding manual selection.
    const manualLocationSelectionRef = useRef(false);
    // All manual location changes pass through this function.
    const handleLocationChange = (value) => {
        manualLocationSelectionRef.current = true;
        setLocation(value);
    };
    // ============================================
    // REFS
    // ============================================
    const desktopLangRef = useRef(null);
    const mobileLangRef = useRef(null);
    const desktopLocRef = useRef(null);
    const mobileLocRef = useRef(null);
    const mobileProfileRef = useRef(null);
    const desktopProfileRef = useRef(null);
    const desktopSearchRef = useRef(null);
    const mobileSearchRef = useRef(null);
    const categoryScrollRef = useRef(null);
    const mobileCategoryScrollRef = useRef(null);
    // ============================================
    // AUTOMATIC LOCATION DETECTION ON WEBSITE LOAD
    // ============================================
    useEffect(() => {
        if (autoLocationRequestedRef.current)
            return;
        autoLocationRequestedRef.current = true;
        const detectLocationOnLoad = async () => {
            try {
                const result = await getUserLocation();
                // Do not override a manually selected location.
                if (manualLocationSelectionRef.current) {
                    return;
                }
                if (!result.city && !result.area) {
                    return;
                }
                const detected = {
                    area: result.area,
                    city: result.city,
                    state: result.state,
                    country: result.country,
                };
                setDetectedLocation(detected);
                // Update shared location.
                // Header weather and HomePage greeting use this value.
                setLocation(result.city || result.area);
                setDistrict('All Districts');
            }
            catch (error) {
                // If permission is denied, retain the existing location.
                console.warn('Automatic location detection failed:', error);
            }
        };
        void detectLocationOnLoad();
    }, [setLocation, setDistrict]);
    // ============================================
    // CATEGORY SCROLL
    // ============================================
    const scrollCategories = (direction, mobile = false) => {
        const container = mobile
            ? mobileCategoryScrollRef.current
            : categoryScrollRef.current;
        container?.scrollBy({
            left: direction === 'left' ? -220 : 220,
            behavior: 'smooth',
        });
    };
    // ============================================
    // CATEGORY MAPPING
    // ============================================
    const getHeaderCategory = (sectionCategory) => {
        const categoryMap = {
            'Main Headlines': 'Home',
            Headlines: 'Home',
            Featured: 'Home',
            'Latest News': 'Home',
            'Finance & Business': 'Finance',
            'Education & Health': 'Education',
            'Entertainment & Cinema': 'Entertainment',
            Cinema: 'Entertainment',
        };
        return categoryMap[sectionCategory] || sectionCategory;
    };
    // ============================================
    // ACTIVE CATEGORY WHILE SCROLLING
    // ============================================
    useEffect(() => {
        let ticking = false;
        const updateActiveCategory = () => {
            if (route?.name === 'category' ||
                route?.name === 'audioNews') {
                return;
            }
            if (ticking)
                return;
            ticking = true;
            window.requestAnimationFrame(() => {
                const sections = Array.from(document.querySelectorAll('[data-header-category]'));
                if (sections.length === 0) {
                    ticking = false;
                    return;
                }
                if (window.scrollY < 120) {
                    setActiveCategory('Home');
                    ticking = false;
                    return;
                }
                const triggerLine = 155;
                let activeSection = null;
                sections.forEach((section) => {
                    const rect = section.getBoundingClientRect();
                    if (rect.top <= triggerLine && rect.bottom > triggerLine) {
                        activeSection = section;
                    }
                });
                if (!activeSection) {
                    const visibleSections = sections
                        .map((section) => ({
                        section,
                        rect: section.getBoundingClientRect(),
                    }))
                        .filter((item) => item.rect.bottom > 100 &&
                        item.rect.top < window.innerHeight);
                    visibleSections.sort((a, b) => Math.abs(a.rect.top - triggerLine) -
                        Math.abs(b.rect.top - triggerLine));
                    activeSection = visibleSections[0]?.section || null;
                }
                if (activeSection) {
                    const sectionCategory = activeSection.getAttribute('data-header-category');
                    if (sectionCategory) {
                        setActiveCategory(getHeaderCategory(sectionCategory));
                    }
                }
                ticking = false;
            });
        };
        window.addEventListener('scroll', updateActiveCategory, {
            passive: true,
        });
        window.addEventListener('resize', updateActiveCategory);
        const initialCheck = window.setTimeout(updateActiveCategory, 300);
        return () => {
            window.removeEventListener('scroll', updateActiveCategory);
            window.removeEventListener('resize', updateActiveCategory);
            window.clearTimeout(initialCheck);
        };
    }, [route?.name, 'category' in route ? route.category : '']);
    // ============================================
    // KEEP ACTIVE CATEGORY VISIBLE
    // ============================================
    useEffect(() => {
        const containers = [
            categoryScrollRef.current,
            mobileCategoryScrollRef.current,
        ];
        containers.forEach((container) => {
            if (!container)
                return;
            const activeButton = Array.from(container.querySelectorAll('button[data-category]')).find((button) => button.getAttribute('data-category') === activeCategory);
            if (!activeButton)
                return;
            const containerRect = container.getBoundingClientRect();
            const buttonRect = activeButton.getBoundingClientRect();
            if (buttonRect.left < containerRect.left) {
                container.scrollBy({
                    left: buttonRect.left - containerRect.left - 12,
                    behavior: 'smooth',
                });
            }
            else if (buttonRect.right > containerRect.right) {
                container.scrollBy({
                    left: buttonRect.right - containerRect.right + 12,
                    behavior: 'smooth',
                });
            }
        });
    }, [activeCategory]);
    // ============================================
    // CLOSE DROPDOWNS WHEN CLICKING OUTSIDE
    // ============================================
    useEffect(() => {
        const onClick = (event) => {
            const target = event.target;
            if (!(target instanceof Node))
                return;
            const inside = (refs) => refs.some((ref) => {
                if (!ref)
                    return false;
                return ref.current?.contains(target) ?? false;
            });
            if (!inside([desktopLangRef, mobileLangRef])) {
                setShowLang(false);
            }
            if (!inside([desktopLocRef, mobileLocRef])) {
                setShowLoc(false);
            }
            if (!inside([desktopProfileRef, mobileProfileRef])) {
                setShowProfile(false);
            }
            if (!inside([desktopSearchRef, mobileSearchRef])) {
                setShowTopSearch(false);
            }
        };
        document.addEventListener('mousedown', onClick);
        document.addEventListener('touchstart', onClick);
        return () => {
            document.removeEventListener('mousedown', onClick);
            document.removeEventListener('touchstart', onClick);
        };
    }, []);
    // ============================================
    // SEARCH
    // ============================================
    const submitSearch = (event) => {
        event.preventDefault();
        const query = searchQ.trim();
        if (!query)
            return;
        setShowTopSearch(false);
        navigate({
            name: 'search',
            q: query,
        });
    };
    // ============================================
    // WEATHER BASED ON SELECTED LOCATION
    // ============================================
    useEffect(() => {
        if (!location) {
            setWeather(null);
            setWeatherError(false);
            setWeatherLoading(false);
            return;
        }
        const controller = new AbortController();
        async function getWeather() {
            try {
                setWeatherLoading(true);
                setWeatherError(false);
                const geoResponse = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(location)}&count=1&language=en&format=json`, { signal: controller.signal });
                if (!geoResponse.ok) {
                    throw new Error('Location lookup failed');
                }
                const geoData = await geoResponse.json();
                const place = geoData.results?.[0];
                if (!place) {
                    throw new Error('Location not found');
                }
                const weatherResponse = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code&timezone=auto`, { signal: controller.signal });
                if (!weatherResponse.ok) {
                    throw new Error('Weather unavailable');
                }
                const weatherData = await weatherResponse.json();
                setWeather({
                    temperature: Math.round(weatherData.current.temperature_2m),
                    code: weatherData.current.weather_code,
                    place: place.name,
                });
            }
            catch (error) {
                if (error instanceof Error &&
                    error.name !== 'AbortError') {
                    setWeather(null);
                    setWeatherError(true);
                }
            }
            finally {
                if (!controller.signal.aborted) {
                    setWeatherLoading(false);
                }
            }
        }
        void getWeather();
        return () => controller.abort();
    }, [location]);
    // ============================================
    // CATEGORY NAVIGATION
    // ============================================
    const handleCategoryClick = (cat) => {
        if (cat === 'Home') {
            setActiveCategory('Home');
            if (document.querySelector('[data-header-category="Home"]')) {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth',
                });
            }
            else {
                navigate({ name: 'home' });
            }
            return;
        }
        if (cat === 'Audio News') {
            setActiveCategory(cat);
            navigate({ name: 'audioNews' });
            return;
        }
        if (cat === 'District News') {
            setActiveCategory('District News');
            navigate({
                name: 'category',
                category: 'District News',
            });
            return;
        }
        const sectionCategory = cat === 'Business'
            ? 'Finance'
            : cat === 'Health'
                ? 'Education'
                : cat === 'District News'
                    ? 'Local News'
                    : cat === 'Cinema'
                        ? 'Entertainment'
                        : cat;
        const target = Array.from(document.querySelectorAll('[data-header-category]')).find((section) => {
            const sectionName = section.getAttribute('data-header-category') || '';
            return getHeaderCategory(sectionName) === sectionCategory;
        });
        if (target) {
            setActiveCategory(cat);
            const headerOffset = window.innerWidth < 768 ? 110 : 115;
            const targetPosition = target.getBoundingClientRect().top +
                window.scrollY -
                headerOffset;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth',
            });
            return;
        }
        setActiveCategory(cat);
        navigate({
            name: 'category',
            category: cat,
        });
    };
    // ============================================
    // CATEGORIES
    // ============================================
    const categories = [
        'Home',
        'Local News',
        'District News',
        'Audio News',
        ...CATEGORIES.filter((cat) => {
            const normalized = cat.trim().toLowerCase();
            return (normalized !== 'home' &&
                normalized !== 'local news' &&
                normalized !== 'district news' &&
                normalized !== 'audio news' &&
                normalized !== 'live tv' &&
                normalized !== 'latest news' &&
                normalized !== 'latestnews' &&
                normalized !== 'cinema' &&
                normalized !== 'headlines');
        }),
    ];
    // ============================================
    // SYNC ACTIVE CATEGORY WITH CURRENT ROUTE
    // ============================================
    useEffect(() => {
        if (route?.name === 'category') {
            const routeCategory = String(route.category || '').trim();
            const matchingCategory = categories.find((cat) => cat.toLowerCase() === routeCategory.toLowerCase());
            setActiveCategory(matchingCategory || getHeaderCategory(routeCategory));
            return;
        }
        if (route?.name === 'audioNews') {
            setActiveCategory('Audio News');
            return;
        }
        if (route?.name === 'home') {
            setActiveCategory('Home');
        }
    }, [route?.name, 'category' in route ? route.category : '']);
    // ============================================
    // LANGUAGE DROPDOWN
    // ============================================
    const LanguageDropdown = ({ mobile = false }) => {
        const languageLabel = currentLang === 'te'
            ? 'తెలుగు'
            : currentLang === 'hi'
                ? 'हिन्दी'
                : 'English';
        return (_jsxs("div", { className: "position-relative relative shrink-0", ref: mobile ? mobileLangRef : desktopLangRef, children: [_jsxs("button", { type: "button", onClick: () => {
                        setShowLang((s) => !s);
                        setShowLoc(false);
                        setShowProfile(false);
                        setShowTopSearch(false);
                    }, className: "d-flex flex items-center gap-1.5 text-white hover:text-[#D90012] transition-colors border-0 bg-transparent", "aria-label": "Select language", "aria-expanded": showLang, children: [_jsx(Globe, { size: mobile ? 14 : 15 }), _jsx("span", { className: `font-medium ${mobile ? 'text-[10px]' : 'text-xs'}`, children: languageLabel }), _jsx(ChevronDown, { size: 10 })] }), showLang && (_jsx("div", { className: "absolute left-0 top-full mt-2 bg-white text-news-ink rounded-md shadow-headline py-1 w-36 z-[500]", children: [
                        { value: 'en', label: 'English' },
                        { value: 'te', label: 'తెలుగు' },
                        { value: 'hi', label: 'हिन्दी' },
                    ].map((item) => (_jsx("button", { type: "button", onClick: () => {
                            const selectedLanguage = item.value;
                            setLang(selectedLanguage);
                            setShowLang(false);
                        }, className: `block w-full text-left px-3 py-2 hover:bg-news-ash text-sm border-0 ${currentLang === item.value
                            ? 'font-bold text-[#D90012]'
                            : ''}`, children: item.label }, item.value))) }))] }));
    };
    // ============================================
    // SIGN-IN AND PROFILE DROPDOWN
    // ============================================
    const ProfileDropdown = ({ mobile = false }) => {
        const menuPrefix = mobile ? 'mobile' : 'desktop';
        return (_jsxs("div", { className: "position-relative relative shrink-0", ref: mobile ? mobileProfileRef : desktopProfileRef, children: [_jsx("button", { type: "button", onClick: () => {
                        setShowProfile((s) => !s);
                        setShowLoc(false);
                        setShowLang(false);
                        setShowTopSearch(false);
                    }, className: mobile
                        ? 'flex items-center justify-center w-8 h-8 text-white hover:text-[#D90012] border-0 bg-transparent'
                        : session?.type
                            ? 'd-flex items-center gap-1 bg-[#D90012] hover:bg-red-700 text-white px-2 py-1 rounded-full text-[11px] font-bold transition-colors border-0'
                            : 'd-flex items-center gap-1 bg-[#D90012] hover:bg-red-700 text-white px-2.5 py-1.5 rounded-full font-bold text-[10px] transition-colors whitespace-nowrap shadow-sm border-0', "aria-label": "Sign in or profile", "aria-expanded": showProfile, title: "Sign in / Profile", children: session?.type ? (_jsxs(_Fragment, { children: [_jsx("div", { className: "w-6 h-6 rounded-full bg-white text-[#00132F] flex items-center justify-center text-xs font-bold overflow-hidden", children: currentUser?.photo || currentReporter?.photo ? (_jsx("img", { src: currentUser?.photo || currentReporter?.photo, alt: "", className: "w-full h-full object-cover" })) : (currentUser?.fullName?.[0] ||
                                    currentReporter?.fullName?.[0] ||
                                    'U') }), !mobile && (_jsxs(_Fragment, { children: [_jsx("span", { className: "max-w-[75px] truncate", children: currentUser?.fullName?.split(' ')[0] ||
                                            currentReporter?.fullName?.split(' ')[0] }), _jsx(ChevronDown, { size: 11 })] }))] })) : mobile ? (_jsx(UserRoundPlus, { size: 21 })) : (_jsxs(_Fragment, { children: [_jsx(UserRoundPlus, { size: 13 }), _jsx("span", { children: "SIGN IN" })] })) }), showProfile && (_jsx("div", { className: "absolute right-0 top-full mt-2 bg-white text-news-ink rounded-md shadow-headline w-52 animate-fadeIn py-1 z-[500]", children: session?.type ? (_jsxs(_Fragment, { children: [_jsxs("div", { className: "px-4 py-2 border-b border-news-ash", children: [_jsx("div", { className: "text-sm font-semibold truncate", children: currentUser?.fullName || currentReporter?.fullName }), _jsx("div", { className: "text-[11px] text-news-slate truncate", children: currentUser?.email || currentReporter?.email }), session.type === 'reporter' && currentReporter && (_jsx("div", { className: "mt-1 text-[10px] font-semibold uppercase tracking-wide text-[#D90012]", children: currentReporter.verificationStatus }))] }), session.type === 'user' && (_jsx(MenuItem, { id: `${menuPrefix}-user-profile-option`, icon: _jsx(User, { size: 14 }), label: t('common.profile'), onClick: () => {
                                    setShowProfile(false);
                                    navigate({ name: 'profile' });
                                } })), session.type === 'reporter' && (_jsx(MenuItem, { id: `${menuPrefix}-reporter-dashboard-option`, icon: _jsx(Newspaper, { size: 14 }), label: t('ReporterDashboard'), onClick: () => {
                                    setShowProfile(false);
                                    navigate({ name: 'reporterDashboard' });
                                } })), _jsx(MenuItem, { id: `${menuPrefix}-logout-option`, icon: _jsx(LogOut, { size: 14 }), label: t('common.logout'), onClick: () => {
                                    setShowProfile(false);
                                    logout();
                                }, danger: true })] })) : (_jsxs(_Fragment, { children: [_jsx(MenuItem, { id: `${menuPrefix}-user-login-option`, icon: _jsx(User, { size: 14 }), label: t('UserLogin'), onClick: () => {
                                    setShowProfile(false);
                                    navigate({ name: 'login' });
                                } }), _jsx(MenuItem, { id: `${menuPrefix}-reporter-login-option`, icon: _jsx(Newspaper, { size: 14 }), label: t('ReporterLogin'), onClick: () => {
                                    setShowProfile(false);
                                    navigate({ name: 'reporterLogin' });
                                } }), _jsx("div", { className: "border-t border-news-ash my-1" }), _jsx(MenuItem, { id: `${menuPrefix}-user-register-option`, icon: _jsx(User, { size: 14 }), label: t('UserRegister'), onClick: () => {
                                    setShowProfile(false);
                                    navigate({ name: 'userRegister' });
                                } }), _jsx(MenuItem, { id: `${menuPrefix}-reporter-register-option`, icon: _jsx(Newspaper, { size: 14 }), label: "Reporter Register", onClick: () => {
                                    setShowProfile(false);
                                    navigate({ name: 'reporterRegister' });
                                } })] })) }))] }));
    };
    // ============================================
    // HEADER JSX
    // ============================================
    return (_jsxs("header", { className: "sticky top-0 z-50 bg-[#00132F] shadow-card", children: [_jsx("div", { className: "md:hidden bg-[#00132F] border-b border-white/15", children: _jsx("div", { className: "container-fluid px-2", children: _jsxs("div", { className: "flex items-center justify-between gap-1 min-h-[48px]", children: [_jsx(LocationDropdown, { mobile: true, location: location, setLocation: handleLocationChange, district: district, setDistrict: setDistrict, showLoc: showLoc, setShowLoc: setShowLoc, setShowLang: setShowLang, setShowProfile: setShowProfile, setShowTopSearch: setShowTopSearch, t: t, containerRef: mobileLocRef, detectedLocation: detectedLocation, setDetectedLocation: setDetectedLocation }), _jsx(LanguageDropdown, { mobile: true }), _jsx("button", { type: "button", onClick: () => {
                                    setShowLoc(false);
                                    setShowLang(false);
                                    setShowProfile(false);
                                    setShowTopSearch(false);
                                    navigate({ name: 'notifications' });
                                }, className: "flex items-center justify-center w-7 h-8 text-white hover:text-[#D90012] border-0 bg-transparent shrink-0", "aria-label": "Notifications", title: "Notifications", children: _jsx(Bell, { size: 18 }) }), _jsx("div", { className: "flex-1 min-w-[65px] max-w-[180px]", children: _jsx(SearchPopup, { mobile: true, searchQ: searchQ, setSearchQ: setSearchQ, showTopSearch: showTopSearch, setShowTopSearch: setShowTopSearch, submitSearch: submitSearch, searchRef: mobileSearchRef, t: t, setShowLoc: setShowLoc, setShowLang: setShowLang, setShowProfile: setShowProfile }) }), _jsx(ProfileDropdown, { mobile: true })] }) }) }), _jsx("div", { className: "hidden md:block bg-[#00132F] border-b border-white/15", children: _jsx("div", { className: "container-fluid max-w-7xl mx-auto px-3 sm:px-5", children: _jsxs("div", { className: "d-flex flex items-center justify-content-between justify-between gap-4 min-h-[54px]", children: [_jsxs("div", { className: "d-flex flex items-center gap-3 shrink-0", children: [_jsx(LocationDropdown, { location: location, setLocation: handleLocationChange, district: district, setDistrict: setDistrict, showLoc: showLoc, setShowLoc: setShowLoc, setShowLang: setShowLang, setShowProfile: setShowProfile, setShowTopSearch: setShowTopSearch, t: t, containerRef: desktopLocRef, detectedLocation: detectedLocation, setDetectedLocation: setDetectedLocation }), _jsx("div", { className: "h-4 border-l border-white/20" }), _jsx(LanguageDropdown, {}), _jsx("div", { className: "h-4 border-l border-white/20" }), _jsx("div", { className: "flex items-center gap-1.5 text-white", children: weatherLoading ? (_jsx(CloudSun, { size: 19, className: "text-[#FFC107] animate-pulse", fill: "#FFD54F", stroke: "#F59E0B" })) : weather ? (_jsxs(_Fragment, { children: [_jsx(WeatherIcon, { code: weather.code }), _jsxs("span", { className: "text-xs font-semibold whitespace-nowrap", children: [weather.temperature, "\u00B0C"] }), _jsx("span", { className: "hidden xl:inline text-xs max-w-[75px] truncate", children: weather.place })] })) : (_jsxs(_Fragment, { children: [_jsx(CloudSun, { size: 19, className: "text-[#F59E0B]", fill: "#FFD54F", stroke: "#F59E0B" }), _jsx("span", { className: "text-xs", children: weatherError ? 'N/A' : 'Weather' })] })) }), _jsx("div", { className: "h-4 border-l border-white/20" }), _jsx("button", { type: "button", onClick: () => navigate({ name: 'calendar' }), className: "text-white hover:text-[#D90012] transition-colors p-1 border-0 bg-transparent", "aria-label": "Calendar", title: "Calendar", children: _jsx(CalendarDays, { size: 17 }) }), _jsx("div", { className: "h-5 w-px bg-white/40" }), _jsx("button", { type: "button", onClick: () => navigate({ name: 'notifications' }), className: "relative text-white hover:text-[#D90012] transition-colors p-1 border-0 bg-transparent", "aria-label": "Notifications", title: "Notifications", children: _jsx(Bell, { size: 17 }) })] }), _jsxs("div", { className: "d-flex flex flex-1 items-center justify-end gap-3 min-w-0", children: [_jsx("div", { className: "flex-1 max-w-[520px] min-w-[180px]", children: _jsx(SearchPopup, { searchQ: searchQ, setSearchQ: setSearchQ, showTopSearch: showTopSearch, setShowTopSearch: setShowTopSearch, submitSearch: submitSearch, searchRef: desktopSearchRef, t: t }) }), _jsx("div", { className: "h-6 w-px bg-white/40 shrink-0" }), _jsxs("div", { className: "d-flex flex items-center gap-2 shrink-0", children: [_jsx("a", { href: "https://www.youtube.com/", target: "_blank", rel: "noopener noreferrer", "aria-label": "YouTube", title: "YouTube", className: "w-7 h-7 rounded-full bg-[#FF0033] flex items-center justify-center text-white hover:scale-110 transition-all shadow-sm", children: _jsx(Youtube, { size: 15, fill: "white", stroke: "#FF0033" }) }), _jsx("a", { href: "https://www.facebook.com/", target: "_blank", rel: "noopener noreferrer", "aria-label": "Facebook", title: "Facebook", className: "w-7 h-7 rounded-full bg-[#1877F2] flex items-center justify-center text-white hover:scale-110 transition-all shadow-sm", children: _jsx(Facebook, { size: 15, fill: "white", stroke: "#1877F2" }) }), _jsx("a", { href: "https://www.instagram.com/", target: "_blank", rel: "noopener noreferrer", "aria-label": "Instagram", title: "Instagram", className: "w-7 h-7 rounded-full bg-gradient-to-tr from-[#FEDA75] via-[#E4405F] to-[#833AB4] flex items-center justify-center text-white hover:scale-110 transition-all shadow-sm", children: _jsx(Instagram, { size: 15, className: "text-white", strokeWidth: 2.5 }) })] }), _jsx("div", { className: "h-6 w-px bg-white/40 shrink-0" }), _jsx("div", { className: "shrink-0", children: _jsx(ProfileDropdown, {}) })] })] }) }) }), _jsx("div", { className: "md:hidden bg-gradient-to-r from-[#00132F] via-[#003478] to-[#001B40] border-b-4 border-[#D90012]", children: _jsxs("div", { className: "flex items-center h-[66px] px-1 gap-1", children: [_jsx("button", { type: "button", onClick: () => handleCategoryClick('Home'), className: "flex items-center justify-center shrink-0 w-[135px] h-full bg-transparent border-0 p-0", "aria-label": "MSR NEWS Home", children: _jsx("img", { src: "/images/msr-news-logo.png", alt: "MSR NEWS 24x7", className: "w-full h-full object-contain scale-125" }) }), _jsxs("nav", { className: "flex-1 min-w-0 flex items-center h-full", children: [_jsx("button", { type: "button", onClick: () => scrollCategories('left', true), className: "flex items-center justify-center w-6 h-full shrink-0 text-white bg-[#00132F]/60 hover:bg-[#D90012] border-0", "aria-label": "Scroll categories left", children: _jsx(ChevronLeft, { size: 19 }) }), _jsx("div", { ref: mobileCategoryScrollRef, className: "flex-1 min-w-0 h-full flex items-center overflow-x-auto overflow-y-hidden no-scrollbar scroll-smooth", style: { scrollbarWidth: 'none' }, children: categories.map((cat) => (_jsx("button", { type: "button", "data-category": cat, onClick: () => handleCategoryClick(cat), className: `
                    shrink-0 h-[42px] px-2.5 mx-0.5
                    flex items-center justify-center gap-1
                    rounded-lg whitespace-nowrap
                    text-[11px] font-semibold
                    border-0 transition-colors
                    ${activeCategory === cat
                                            ? 'bg-[#D90012] text-white'
                                            : 'bg-transparent text-white hover:bg-[#D90012] hover:text-white'}
                  `, children: cat === 'Home' ? (_jsxs(_Fragment, { children: [_jsx(Home, { size: 13 }), _jsx("span", { children: getCategoryLabel(cat) })] })) : cat === 'Audio News' ? (_jsxs(_Fragment, { children: [_jsx(Headphones, { size: 13 }), _jsx("span", { children: getCategoryLabel(cat) })] })) : (getCategoryLabel(cat)) }, cat))) }), _jsx("button", { type: "button", onClick: () => scrollCategories('right', true), className: "flex items-center justify-center w-6 h-full shrink-0 text-white bg-[#00132F]/60 hover:bg-[#D90012] border-0", "aria-label": "Scroll categories right", children: _jsx(ChevronRight, { size: 19 }) })] })] }) }), _jsx("div", { className: "hidden md:block h-[55px] bg-gradient-to-r from-[#00132F] via-[#003478] to-[#001B40] border-b-4 border-[#D90012]", children: _jsxs("div", { className: "container-fluid max-w-7xl mx-auto px-1 sm:px-2 flex items-center h-full gap-0", children: [_jsx("button", { type: "button", onClick: () => handleCategoryClick('Home'), className: "relative flex items-center justify-center h-full shrink-0 px-3 sm:px-5 bg-transparent border-0 shadow-none hover:bg-transparent transition-all duration-300 focus:outline-none", "aria-label": "MSR NEWS 24x7 - Home", children: _jsx("img", { src: "/images/msr-news-logo.png", alt: "MSR NEWS 24x7", className: "h-16 sm:h-20 md:h-20 w-auto max-w-[280px] object-contain bg-transparent shadow-none drop-shadow-none" }) }), _jsxs("nav", { className: "flex-1 min-w-0 flex items-center h-full", children: [_jsx("button", { type: "button", onClick: () => scrollCategories('left'), className: "h-full w-8 sm:w-10 shrink-0 flex items-center justify-center text-white bg-[#00132F]/80 hover:bg-[#D90012] transition-colors border-0", "aria-label": "Scroll categories left", children: _jsx(ChevronLeft, { size: 21, strokeWidth: 2.5 }) }), _jsx("div", { ref: categoryScrollRef, className: "flex-1 min-w-0 h-full flex items-center overflow-x-auto overflow-y-hidden no-scrollbar scroll-smooth", style: { scrollbarWidth: 'none' }, children: categories.map((cat) => (_jsx("button", { type: "button", "data-category": cat, onClick: () => handleCategoryClick(cat), className: `
                    relative h-[calc(100%-8px)] mt-2 shrink-0
                    px-2.5 sm:px-3 md:px-3.5
                    flex items-center justify-center gap-1.5
                    text-xs sm:text-sm md:text-base
                    font-semibold whitespace-nowrap
                    rounded-t-[14px]
                    transition-all duration-200
                    border-0
                    ${activeCategory === cat
                                            ? 'bg-[#D90012] text-white shadow-md'
                                            : 'bg-transparent text-white hover:bg-[#D90012] hover:text-white hover:shadow-md'}
                  `, children: cat === 'Home' ? (_jsxs(_Fragment, { children: [_jsx(Home, { size: 15, strokeWidth: 2.5 }), _jsx("span", { children: getCategoryLabel(cat) })] })) : cat === 'Audio News' ? (_jsxs(_Fragment, { children: [_jsx(Headphones, { size: 15 }), _jsx("span", { children: getCategoryLabel(cat) })] })) : (getCategoryLabel(cat)) }, cat))) }), _jsx("button", { type: "button", onClick: () => scrollCategories('right'), className: "h-full w-8 sm:w-10 shrink-0 flex items-center justify-center text-white bg-[#00132F]/80 hover:bg-[#D90012] transition-colors border-0", "aria-label": "Scroll categories right", children: _jsx(ChevronRight, { size: 21, strokeWidth: 2.5 }) })] })] }) })] }));
}
// ============================================
// LOCATION DROPDOWN
// ============================================
function LocationDropdown({ mobile = false, location, setLocation, district, setDistrict, showLoc, setShowLoc, setShowLang, setShowProfile, setShowTopSearch, t, containerRef, detectedLocation, setDetectedLocation, }) {
    const [locationQuery, setLocationQuery] = useState('');
    const [suggestions, setSuggestions] = useState([]);
    const [loading, setLoading] = useState(false);
    const [detectingLocation, setDetectingLocation] = useState(false);
    const [locationError, setLocationError] = useState('');
    const inputRef = useRef(null);
    // ============================================
    // MANUAL CURRENT LOCATION DETECTION
    // ============================================
    const detectCurrentLocation = async () => {
        try {
            setDetectingLocation(true);
            setLocationError('');
            const result = await getUserLocation();
            if (!result.city && !result.area) {
                throw new Error('Unable to identify your location.');
            }
            setDetectedLocation({
                area: result.area,
                city: result.city,
                state: result.state,
                country: result.country,
            });
            setLocation(result.city || result.area);
            setDistrict('All Districts');
            setLocationQuery('');
            setSuggestions([]);
            setShowLoc(false);
        }
        catch (error) {
            if (typeof error === 'object' &&
                error !== null &&
                'code' in error) {
                const code = Number(error.code);
                if (code === 1) {
                    setLocationError('Location permission denied. Please allow location access in your browser settings.');
                }
                else if (code === 2) {
                    setLocationError('Your current location is unavailable. Please check your device location settings.');
                }
                else if (code === 3) {
                    setLocationError('Location request timed out. Please try again.');
                }
                else {
                    setLocationError('Unable to detect your current location.');
                }
            }
            else {
                setLocationError(error instanceof Error
                    ? error.message
                    : 'Unable to detect your current location.');
            }
        }
        finally {
            setDetectingLocation(false);
        }
    };
    // ============================================
    // MANUAL LOCATION SEARCH
    // ============================================
    useEffect(() => {
        const query = locationQuery.trim();
        if (!showLoc || query.length < 2) {
            setSuggestions([]);
            setLoading(false);
            return;
        }
        const controller = new AbortController();
        const timeoutId = window.setTimeout(async () => {
            try {
                setLoading(true);
                const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=8&language=en&format=json&countryCode=IN`, { signal: controller.signal });
                if (!response.ok) {
                    throw new Error('Location search failed');
                }
                const data = await response.json();
                if (!controller.signal.aborted) {
                    setSuggestions(data.results || []);
                }
            }
            catch (error) {
                if (error instanceof Error &&
                    error.name !== 'AbortError') {
                    setSuggestions([]);
                }
            }
            finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }, 250);
        return () => {
            window.clearTimeout(timeoutId);
            controller.abort();
        };
    }, [locationQuery, showLoc]);
    // ============================================
    // AUTO FOCUS LOCATION INPUT
    // ============================================
    useEffect(() => {
        if (!showLoc)
            return;
        const isMobileViewport = window.matchMedia('(max-width: 767px)').matches;
        if (isMobileViewport !== mobile)
            return;
        const frame = window.requestAnimationFrame(() => {
            inputRef.current?.focus();
        });
        return () => window.cancelAnimationFrame(frame);
    }, [showLoc, mobile]);
    // ============================================
    // SELECT MANUAL LOCATION
    // ============================================
    const chooseLocation = (item) => {
        setLocation(item.name);
        setDistrict('All Districts');
        setDetectedLocation(null);
        setShowLoc(false);
        setLocationQuery('');
        setSuggestions([]);
        setLocationError('');
    };
    // ============================================
    // CLEAR LOCATION AND SELECT DISTRICT
    // ============================================
    const chooseDistrict = (selectedDistrict) => {
        setDistrict(selectedDistrict);
        setLocation('');
        setDetectedLocation(null);
        setShowLoc(false);
        setLocationQuery('');
        setSuggestions([]);
        setLocationError('');
    };
    // ============================================
    // LOCATION DROPDOWN JSX
    // ============================================
    return (_jsxs("div", { className: "position-relative relative shrink-0", ref: containerRef, children: [_jsxs("button", { type: "button", onClick: () => {
                    setShowLoc((current) => !current);
                    setShowLang(false);
                    setShowProfile(false);
                    setShowTopSearch(false);
                    setLocationError('');
                }, className: "d-flex flex items-center gap-1.5 text-white hover:text-[#D90012] transition-colors border-0 bg-transparent", "aria-label": "Search and select location", "aria-expanded": showLoc, children: [_jsx(MapPin, { size: mobile ? 14 : 16, className: "text-[#EF5350] shrink-0" }), _jsx("span", { className: `text-xs font-medium truncate ${mobile
                            ? 'max-w-[65px] text-[10px]'
                            : 'max-w-[95px]'}`, children: detectedLocation?.area || location || district }), _jsx(ChevronDown, { size: 10 })] }), showLoc && (_jsxs("div", { className: `absolute left-0 top-full mt-2 bg-white text-news-ink rounded-lg shadow-headline w-[min(290px,calc(100vw-24px))] z-[500] overflow-hidden ${mobile
                    ? 'max-h-[min(430px,75vh)]'
                    : 'max-h-[460px]'}`, children: [_jsxs("div", { className: "p-3 border-b border-news-ash", children: [_jsx("button", { type: "button", onClick: detectCurrentLocation, disabled: detectingLocation, className: "flex items-center justify-center gap-2 w-full h-10 mb-3 rounded-md bg-[#00132F] hover:bg-[#003478] disabled:opacity-60 disabled:cursor-not-allowed text-white text-xs font-semibold border-0 transition-colors", children: detectingLocation ? (_jsxs(_Fragment, { children: [_jsx("span", { className: "w-3.5 h-3.5 border-2 border-white/40 border-t-white rounded-full animate-spin" }), "Detecting your location..."] })) : (_jsxs(_Fragment, { children: [_jsx(MapPin, { size: 15 }), "Use My Current Location"] })) }), locationError && (_jsx("div", { className: "mb-3 p-2 rounded-md bg-red-50 border border-red-200", children: _jsx("p", { className: "text-[10px] leading-relaxed text-red-600", children: locationError }) })), detectedLocation && (_jsxs("div", { className: "mb-3 p-3 rounded-md bg-[#F7F4EF] border border-gray-200", children: [_jsx("div", { className: "text-[10px] uppercase tracking-wider text-news-slate font-semibold mb-2", children: "Your Detected Location" }), [
                                        {
                                            label: 'Area / Locality',
                                            value: detectedLocation.area,
                                        },
                                        {
                                            label: 'City',
                                            value: detectedLocation.city,
                                        },
                                        {
                                            label: 'State',
                                            value: detectedLocation.state,
                                        },
                                        {
                                            label: 'Country',
                                            value: detectedLocation.country,
                                        },
                                    ]
                                        .filter((item) => item.value)
                                        .map((item) => (_jsxs("div", { className: "flex items-center justify-between gap-2 py-1", children: [_jsx("span", { className: "text-[11px] text-news-slate", children: item.label }), _jsx("span", { className: "text-[11px] font-semibold text-news-ink text-right", children: item.value })] }, item.label)))] })), _jsx("div", { className: "text-[10px] uppercase tracking-wider text-news-slate font-semibold mb-2", children: "Search Location" }), _jsxs("div", { className: "flex items-center gap-2 h-9 px-2.5 border border-gray-300 rounded-md focus-within:border-[#D90012] focus-within:ring-1 focus-within:ring-[#D90012]/20", children: [_jsx(Search, { size: 15, className: "text-gray-500 shrink-0" }), _jsx("input", { ref: inputRef, type: "text", value: locationQuery, onChange: (event) => setLocationQuery(event.target.value), onKeyDown: (event) => {
                                            if (event.key === 'Escape') {
                                                setShowLoc(false);
                                            }
                                            if (event.key === 'Enter' && suggestions[0]) {
                                                event.preventDefault();
                                                chooseLocation(suggestions[0]);
                                            }
                                        }, placeholder: "Type city, town or area...", autoComplete: "off", className: "w-full min-w-0 h-full text-xs text-news-ink bg-transparent outline-none placeholder:text-gray-400", "aria-label": "Search for a location" }), locationQuery && (_jsx("button", { type: "button", onClick: () => {
                                            setLocationQuery('');
                                            inputRef.current?.focus();
                                        }, className: "text-gray-400 hover:text-[#D90012] text-sm border-0 bg-transparent", "aria-label": "Clear location search", children: "\u00D7" }))] }), _jsx("p", { className: "text-[10px] text-news-slate mt-1.5", children: "Search for cities and towns in India" })] }), _jsx("div", { className: "max-h-44 overflow-y-auto", children: locationQuery.trim().length < 2 ? (_jsx("div", { className: "px-3 py-3 text-xs text-news-slate", children: "Type at least 2 letters to see matching locations." })) : loading ? (_jsxs("div", { className: "px-3 py-3 text-xs text-news-slate flex items-center gap-2", children: [_jsx("span", { className: "w-3 h-3 border-2 border-gray-300 border-t-[#D90012] rounded-full animate-spin" }), "Finding locations..."] })) : suggestions.length ? (suggestions.map((item) => (_jsxs("button", { type: "button", onClick: () => chooseLocation(item), className: `flex flex-col w-full text-left px-3 py-2 hover:bg-news-ash border-0 bg-transparent ${location === item.name ? 'bg-red-50' : ''}`, children: [_jsx("span", { className: `text-xs font-semibold ${location === item.name
                                        ? 'text-[#D90012]'
                                        : 'text-news-ink'}`, children: item.name }), _jsx("span", { className: "text-[10px] text-news-slate", children: [item.admin1, item.admin2, item.country]
                                        .filter(Boolean)
                                        .join(', ') })] }, `${item.id}-${item.latitude}-${item.longitude}`)))) : (_jsx("div", { className: "px-3 py-3 text-xs text-news-slate", children: "No matching locations found. Try another spelling." })) }), _jsxs("div", { className: "border-t border-news-ash max-h-40 overflow-y-auto", children: [_jsx("div", { className: "px-3 pt-2 pb-1 text-[10px] uppercase tracking-wider text-news-slate font-semibold", children: "Select District" }), _jsx("button", { type: "button", onClick: () => chooseDistrict('All Districts'), className: `block w-full text-left px-3 py-2 hover:bg-news-ash text-xs border-0 bg-transparent ${district === 'All Districts'
                                    ? 'font-bold text-[#D90012]'
                                    : ''}`, children: t('header.allDistricts') }), DISTRICTS.map((item) => (_jsx("button", { type: "button", onClick: () => chooseDistrict(item), className: `block w-full text-left px-3 py-2 hover:bg-news-ash text-xs border-0 bg-transparent ${district === item
                                    ? 'font-bold text-[#D90012]'
                                    : ''}`, children: item }, item)))] })] }))] }));
}
// ============================================
// SEARCH POPUP
// ============================================
function SearchPopup({ mobile = false, searchQ, setSearchQ, submitSearch, searchRef, t, }) {
    return (_jsx("div", { className: "relative w-full", ref: searchRef, children: mobile ? (_jsxs("form", { onSubmit: submitSearch, className: "flex items-center w-full h-8 bg-white/5 border border-white/70 rounded-full overflow-hidden", children: [_jsx("input", { type: "text", value: searchQ, onChange: (event) => setSearchQ(event.target.value), placeholder: t('common.search'), className: "flex-1 min-w-0 w-0 h-full px-2 text-[11px] text-white bg-transparent outline-none placeholder:text-white/65", "aria-label": "Search news" }), _jsx("button", { type: "submit", className: "flex items-center justify-center w-7 h-full shrink-0 bg-[#D90012] text-white hover:bg-red-700 border-0", "aria-label": "Submit search", children: _jsx(Search, { size: 14 }) })] })) : (_jsxs("form", { onSubmit: submitSearch, className: "flex items-center w-full h-8 bg-white/5 border border-white/75 rounded-full overflow-hidden backdrop-blur-sm shadow-[inset_0_1px_3px_rgba(255,255,255,0.25),0_0_8px_rgba(255,255,255,0.12)]", children: [_jsx("input", { type: "text", value: searchQ, onChange: (event) => setSearchQ(event.target.value), placeholder: t('common.search'), className: "flex-1 min-w-0 h-full px-3 text-xs text-white bg-transparent outline-none placeholder:text-white/65" }), _jsx("button", { type: "submit", className: "flex items-center justify-center h-full w-9 shrink-0 bg-[#D90012] text-white hover:bg-red-700 transition-colors border-0", "aria-label": "Submit search", title: "Search", children: _jsx(Search, { size: 15, strokeWidth: 2.5 }) })] })) }));
}
// ============================================
// WEATHER ICONS
// ============================================
function WeatherIcon({ code }) {
    if (code === 0) {
        return (_jsx(Sun, { size: 19, className: "text-[#F59E0B]", fill: "#FFD43B", stroke: "#F59E0B" }));
    }
    if (code <= 3) {
        return (_jsx(CloudSun, { size: 19, className: "text-[#F59E0B]", fill: "#FFD43B", stroke: "#F59E0B" }));
    }
    if (code <= 48) {
        return (_jsx(CloudFog, { size: 19, className: "text-[#78909C]", fill: "#CFD8DC", stroke: "#78909C" }));
    }
    if (code <= 57) {
        return (_jsx(CloudDrizzle, { size: 19, className: "text-[#0288D1]", fill: "#B3E5FC", stroke: "#0288D1" }));
    }
    if (code <= 67 || (code >= 80 && code <= 82)) {
        return (_jsx(CloudRain, { size: 19, className: "text-[#1976D2]", fill: "#90CAF9", stroke: "#1976D2" }));
    }
    if (code <= 77 || (code >= 85 && code <= 86)) {
        return (_jsx(CloudSnow, { size: 19, className: "text-[#00ACC1]", fill: "#B2EBF2", stroke: "#00ACC1" }));
    }
    if (code >= 95) {
        return (_jsx(CloudLightning, { size: 19, className: "text-[#F9A825]", fill: "#FFE082", stroke: "#F9A825" }));
    }
    return (_jsx(Cloud, { size: 19, className: "text-[#78909C]", fill: "#CFD8DC", stroke: "#78909C" }));
}
// ============================================
// MENU ITEM
// ============================================
function MenuItem({ id, icon, label, onClick, danger = false, }) {
    return (_jsxs("button", { id: id, type: "button", onClick: onClick, className: `flex items-center gap-2 px-4 py-2 text-sm w-full text-left hover:bg-news-ash transition-colors border-0 bg-transparent ${danger
            ? 'text-news-red hover:bg-news-red/10'
            : 'text-news-ink'}`, children: [icon, label] }));
}
export default Header;
