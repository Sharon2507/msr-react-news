import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// @ts-nocheck
import { Link as LinkIcon, ArrowLeft, Share2, Clock, MapPin, } from 'lucide-react';
import { useApp } from '../context';
import { formatDate, timeAgo } from '../utils';
import { getArticleText } from '../articleTranslation';
// ============================================
// CATEGORY COLORS
// ============================================
const getCategoryColor = (category) => {
    const colors = {
        agriculture: 'bg-green-100 text-green-700',
        technology: 'bg-blue-100 text-blue-700',
        politics: 'bg-red-100 text-red-700',
        sports: 'bg-orange-100 text-orange-700',
        entertainment: 'bg-purple-100 text-purple-700',
        cinema: 'bg-purple-100 text-purple-700',
        business: 'bg-gray-200 text-gray-700',
        finance: 'bg-indigo-100 text-indigo-700',
        education: 'bg-teal-100 text-teal-700',
        health: 'bg-pink-100 text-pink-700',
        'local news': 'bg-cyan-100 text-cyan-700',
        'district news': 'bg-emerald-100 text-emerald-700',
        headlines: 'bg-yellow-100 text-yellow-800',
    };
    return colors[category?.toLowerCase()] || 'bg-gray-100 text-gray-700';
};
// ============================================
// ARTICLE CARD
// SUPPORTS ENGLISH, TELUGU AND HINDI
// ============================================
export function ArticleCard({ article, variant = 'default' }) {
    const { navigate, t, lang } = useApp();
    // Get the article content in the selected language
    const articleText = getArticleText(article, lang);
    const categoryName = t(`nav.${article.category}`);
    // ==========================================
    // COMPACT FEATURED CARD
    // ==========================================
    if (variant === 'compact') {
        return (_jsxs("button", { onClick: () => navigate({ name: 'article', id: article.id }), className: "group flex gap-3 w-full h-[110px] text-left bg-white rounded-lg overflow-hidden shadow-card hover:shadow-headline transition-all p-2", children: [_jsx("div", { className: "w-[110px] min-w-[110px] h-full rounded-md overflow-hidden bg-slate-100", children: article.image ? (_jsx("img", { src: article.image, alt: articleText.headline, className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-300", loading: "lazy" })) : (_jsx("div", { className: "w-full h-full flex items-center justify-center text-[10px] text-slate-400 text-center p-2", children: "No image" })) }), _jsxs("div", { className: "flex-1 min-w-0 flex flex-col justify-center", children: [_jsxs("div", { className: "mb-1", children: [_jsx("span", { className: `inline-block text-[9px] uppercase tracking-wider font-bold px-2 py-0.5 rounded ${getCategoryColor(article.category)}`, children: categoryName }), article.breaking && (_jsx("span", { className: "ml-1 inline-block bg-news-red text-white text-[9px] font-bold px-1.5 py-0.5 rounded", children: t('common.breaking') }))] }), _jsx("h4", { className: "text-sm font-semibold text-news-ink leading-snug group-hover:text-news-red transition-colors line-clamp-3", children: articleText.headline }), _jsx("div", { className: "text-[10px] text-news-slate mt-1", children: timeAgo(article.date, lang) })] })] }));
    }
    // ==========================================
    // FEATURED MAIN HEADLINE CARD
    // ==========================================
    if (variant === 'feature') {
        return (_jsx("button", { onClick: () => navigate({ name: 'article', id: article.id }), className: "group block w-full min-h-[320px] text-left relative overflow-hidden rounded-lg shadow-card bg-gradient-to-br from-news-ink via-slate-800 to-black", style: article.image
                ? {
                    backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.9), rgba(0,0,0,0.05)), url("${article.image}")`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }
                : undefined, children: _jsxs("div", { className: "absolute bottom-0 left-0 right-0 p-4 sm:p-6 text-white", children: [_jsxs("div", { className: "flex items-center gap-2 mb-2", children: [article.breaking && (_jsx("span", { className: "bg-news-red text-white text-[10px] font-bold px-2 py-0.5 rounded animate-pulseRed", children: t('common.breaking') })), _jsx("span", { className: `text-[11px] uppercase tracking-wider font-bold px-2 py-1 rounded ${getCategoryColor(article.category)}`, children: categoryName })] }), _jsx("h3", { className: "font-headline text-xl sm:text-2xl font-bold leading-tight group-hover:text-news-redLight transition-colors line-clamp-2", children: articleText.headline }), _jsx("p", { className: "text-sm opacity-90 mt-1.5 line-clamp-2", children: articleText.summary }), _jsxs("div", { className: "text-[11px] opacity-75 mt-2", children: [t('common.by'), " ", article.reporter, " \u00B7 ", formatDate(article.date, lang)] })] }) }));
    }
    // ==========================================
    // EQUAL-SIZE CATEGORY IMAGE CARD
    // ==========================================
    if (variant === 'image') {
        return (_jsxs("button", { onClick: () => navigate({ name: 'article', id: article.id }), className: "group flex flex-col w-full h-[390px] bg-white rounded-lg overflow-hidden shadow-card hover:shadow-headline transition-all text-left", children: [article.image ? (_jsx("img", { src: article.image, alt: articleText.headline, className: "w-full h-[180px] min-h-[180px] object-cover group-hover:scale-[1.02] transition-transform duration-300", loading: "lazy" })) : (_jsx("div", { className: "w-full h-[180px] min-h-[180px] bg-slate-100 flex items-center justify-center text-slate-400", children: "No image available" })), _jsxs("div", { className: "flex flex-col flex-1 min-h-0 p-4", children: [_jsxs("div", { className: "flex items-center gap-2 flex-wrap min-h-[22px]", children: [_jsx("span", { className: `inline-block text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${getCategoryColor(article.category)}`, children: categoryName }), article.breaking && (_jsx("span", { className: "inline-block bg-news-red text-white text-[10px] font-bold px-2 py-0.5 rounded", children: t('common.breaking') }))] }), _jsx("h3", { className: "font-headline text-lg font-bold text-news-ink leading-snug group-hover:text-news-red transition-colors line-clamp-2 mt-2 min-h-[48px]", children: articleText.headline }), _jsx("p", { className: "text-sm text-news-slate mt-1.5 line-clamp-2 min-h-[40px]", children: articleText.summary }), _jsxs("div", { className: "flex items-center justify-between mt-auto pt-3 border-t border-news-ash text-[11px] text-news-slate", children: [_jsx("span", { className: "font-medium text-news-ink truncate pr-2", children: article.reporter }), _jsx("span", { className: "shrink-0", children: timeAgo(article.date, lang) })] })] })] }));
    }
    // ==========================================
    // DEFAULT ARTICLE CARD
    // ==========================================
    return (_jsxs("button", { onClick: () => navigate({ name: 'article', id: article.id }), className: "group block bg-white rounded-lg overflow-hidden shadow-card hover:shadow-headline transition-all text-left", children: [_jsxs("div", { className: "px-4 pt-4", children: [_jsx("span", { className: `inline-block text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${getCategoryColor(article.category)}`, children: categoryName }), article.breaking && (_jsx("span", { className: "ml-2 inline-block bg-news-red text-white text-[10px] font-bold px-2 py-0.5 rounded animate-pulseRed", children: t('common.breaking') }))] }), _jsxs("div", { className: "p-4", children: [_jsx("h3", { className: "font-headline text-lg font-bold text-news-ink leading-snug group-hover:text-news-red transition-colors line-clamp-3", children: articleText.headline }), _jsx("p", { className: "text-sm text-news-slate mt-1.5 line-clamp-2", children: articleText.summary }), _jsxs("div", { className: "flex items-center justify-between mt-3 pt-3 border-t border-news-ash text-[11px] text-news-slate", children: [_jsx("span", { className: "font-medium text-news-ink", children: article.reporter }), _jsx("span", { children: timeAgo(article.date, lang) })] })] })] }));
}
// ============================================
// BREAKING NEWS BANNER
// TRANSLATES HEADLINES
// ============================================
export function BreakingBanner({ articles }) {
    const { navigate, t, lang } = useApp();
    const breaking = articles.filter((a) => a.breaking).slice(0, 6);
    if (breaking.length === 0)
        return null;
    return (_jsx("div", { className: "w-full mt-2 mb-3", children: _jsxs("div", { className: "w-full h-[34px] flex items-stretch overflow-hidden bg-[#E5E7EB]", children: [_jsxs("div", { className: "relative shrink-0 w-[150px] sm:w-[220px] h-full", children: [_jsxs("svg", { viewBox: "0 0 220 58", preserveAspectRatio: "none", className: "absolute inset-0 w-full h-full", children: [_jsx("defs", { children: _jsxs("linearGradient", { id: "breakingBannerGradient", x1: "0%", y1: "0%", x2: "100%", y2: "0%", children: [_jsx("stop", { offset: "0%", stopColor: "#F52235" }), _jsx("stop", { offset: "100%", stopColor: "#B80012" })] }) }), _jsx("polygon", { points: "0,0 220,0 196,58 0,58", fill: "url(#breakingBannerGradient)" })] }), _jsxs("div", { className: "absolute inset-0 flex items-center justify-center pr-3 gap-2 text-white", children: [_jsx("span", { className: "w-2 h-2 rounded-full bg-white animate-pulse shrink-0" }), _jsx("span", { className: "text-xs sm:text-sm font-black uppercase tracking-wider whitespace-nowrap", children: t('live Updates') || 'Live Updates' })] })] }), _jsx("div", { className: "flex-1 min-w-0 h-full bg-[#E5E7EB] overflow-hidden flex items-center", children: _jsx("div", { className: "breaking-news-track flex items-center whitespace-nowrap w-max h-full", children: [...breaking, ...breaking].map((a, i) => {
                            const articleText = getArticleText(a, lang);
                            return (_jsxs("button", { onClick: () => navigate({ name: 'article', id: a.id }), className: "h-full inline-flex items-center gap-3 px-4 text-xs font-semibold text-black hover:text-[#D90012] transition-colors shrink-0", children: [_jsxs("span", { className: "flex items-center gap-2", children: [_jsx("span", { className: "w-2 h-2 rounded-full bg-[#D90012] shrink-0" }), _jsx("span", { children: articleText.headline })] }), _jsx("span", { className: "w-[2px] h-5 bg-[#D90012] shrink-0" })] }, `${a.id}-${i}`));
                        }) }) })] }) }));
}
// ============================================
// SECTION TITLE
// ============================================
export function SectionTitle({ title, accent, }) {
    return (_jsxs("div", { className: "flex items-center gap-3 mb-2", children: [_jsx("h2", { className: "font-headline text-xl sm:text-2xl font-bold text-news-ink", children: title }), _jsx("div", { className: "flex-1 h-0.5 bg-gradient-to-r from-news-red to-transparent" }), accent && (_jsx("span", { className: "text-xs text-news-slate font-medium hidden sm:inline", children: accent }))] }));
}
// ============================================
// ADVERTISEMENT BANNER
// ============================================
export function AdBanner({ label = 'ADVERTISEMENT' }) {
    return (_jsxs("div", { className: "bg-white border border-news-ash rounded-lg p-4 text-center my-6", children: [_jsx("div", { className: "text-[10px] text-news-slate uppercase tracking-widest mb-2", children: label }), _jsx("div", { className: "h-24 sm:h-28 bg-gradient-to-r from-news-ash to-white rounded flex items-center justify-center", children: _jsxs("div", { className: "text-center", children: [_jsx("div", { className: "font-headline text-2xl font-bold text-news-red/60", children: "MSR NEWS" }), _jsx("div", { className: "text-xs text-news-slate", children: "Your advertisement here \u00B7 advertise@msrnews.demo" })] }) })] }));
}
// ============================================
// BACK BUTTON
// ============================================
export function BackButton({ label }) {
    const { navigate } = useApp();
    return (_jsxs("button", { onClick: () => navigate({ name: 'home' }), className: "inline-flex items-center gap-1.5 text-sm text-news-slate hover:text-news-red transition-colors mb-4 font-medium", children: [_jsx(ArrowLeft, { size: 16 }), label] }));
}
// ============================================
// ARTICLE META
// ============================================
export function ArticleMeta({ article, full = false }) {
    const { t, lang } = useApp();
    return (_jsxs("div", { className: `flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-news-slate ${full ? 'border-y border-news-ash py-3 my-4' : ''}`, children: [_jsx("span", { className: "flex items-center gap-1 font-semibold text-news-ink", children: article.reporter }), _jsxs("span", { className: "flex items-center gap-1", children: [_jsx(Clock, { size: 12 }), formatDate(article.date, lang)] }), _jsxs("span", { className: "flex items-center gap-1", children: [_jsx(MapPin, { size: 12 }), article.location, article.district && article.district !== article.location
                        ? `, ${article.district}`
                        : ''] }), _jsx("span", { className: "bg-news-red/10 text-news-red font-semibold px-2 py-0.5 rounded", children: t(`nav.${article.category}`) })] }));
}
// ============================================
// SHARE BUTTON
// ============================================
export function ShareButton({ title }) {
    const { showToast, t } = useApp();
    const share = async () => {
        const url = window.location.href;
        if (navigator.share) {
            try {
                await navigator.share({ title, url });
                return;
            }
            catch {
                // Fall through to clipboard
            }
        }
        try {
            await navigator.clipboard.writeText(url);
            showToast(t('common.linkCopied') || 'Link copied to clipboard');
        }
        catch {
            showToast('Share link ready');
        }
    };
    return (_jsxs("button", { onClick: share, className: "inline-flex items-center gap-2 bg-news-ink hover:bg-news-red text-white px-4 py-2 rounded text-sm font-semibold transition-colors", children: [_jsx(Share2, { size: 16 }), t('common.share') || 'Share'] }));
}
export const _icons = { LinkIcon };
