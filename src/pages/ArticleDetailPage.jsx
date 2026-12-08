import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo } from 'react';
import { useApp } from '../context';
import { loadArticles } from '../storage';
import { ArticleCard, ArticleMeta, BackButton, ShareButton, SectionTitle, } from '../components/ui';
import { formatDateTime } from '../utils';
import { getArticleText } from '../articleTranslation';
export function ArticleDetailPage({ id }) {
    const { t, navigate, lang } = useApp();
    // Load all articles
    const allArticles = useMemo(() => loadArticles(), []);
    // Find selected article
    const article = useMemo(() => allArticles.find((a) => a.id === id), [allArticles, id]);
    // Published articles
    const publishedArticles = useMemo(() => allArticles.filter((a) => a.status === 'published'), [allArticles]);
    // Related news from the same category
    const related = useMemo(() => {
        if (!article)
            return [];
        return publishedArticles
            .filter((a) => a.id !== article.id &&
            a.category === article.category)
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
            .slice(0, 4);
    }, [publishedArticles, article]);
    // More Reads
    const moreReads = useMemo(() => {
        if (!article)
            return [];
        const excludedIds = new Set([
            article.id,
            ...related.map((a) => a.id),
        ]);
        return publishedArticles
            .filter((a) => !excludedIds.has(a.id))
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
            .slice(0, 4);
    }, [publishedArticles, article, related]);
    // Article not found
    if (!article) {
        return (_jsxs("div", { className: "max-w-3xl mx-auto px-4 py-20 text-center", children: [_jsx("h1", { className: "font-headline text-2xl font-bold text-news-ink mb-2", children: t('common.articleNotFound') || 'Article not found' }), _jsx("p", { className: "text-news-slate mb-6", children: t('common.articleRemoved') ||
                        'This article may have been removed or never existed.' }), _jsx("button", { onClick: () => navigate({ name: 'home' }), className: "bg-news-red hover:bg-news-redDark text-white px-5 py-2 rounded font-semibold", children: t('common.backToHome') || 'Back to Home' })] }));
    }
    // Get article content in selected language
    const articleText = getArticleText(article, lang);
    // Split article content into paragraphs
    const paragraphs = (articleText.content || '')
        .split('\n')
        .filter((p) => p.trim());
    return (_jsxs("div", { className: "max-w-[1400px] mx-auto px-3 sm:px-5 lg:px-6 py-5", children: [_jsx(BackButton, { label: t('common.back') || 'Back' }), _jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(300px,1fr)] gap-5 lg:gap-6 items-start", children: [_jsxs("article", { className: "min-w-0 bg-white rounded-lg shadow-card overflow-hidden", children: [article.breaking && (_jsxs("div", { className: "bg-news-red text-white px-5 py-2 text-xs font-bold uppercase tracking-wider flex items-center gap-2", children: [_jsx("span", { className: "w-2 h-2 bg-white rounded-full animate-pulseRed" }), t('common.breaking')] })), _jsxs("div", { className: "p-4 sm:p-6 lg:p-8", children: [_jsx("div", { className: "text-xs uppercase tracking-widest text-news-red font-bold mb-2", children: t(`nav.${article.category}`) }), _jsx("h1", { className: "font-headline text-2xl sm:text-3xl lg:text-4xl font-black text-news-ink leading-tight", children: articleText.headline }), _jsx("p", { className: "text-base sm:text-lg text-news-slate mt-3 leading-relaxed", children: articleText.summary }), _jsx(ArticleMeta, { article: article, full: true })] }), article.image ? (_jsx("img", { src: article.image, alt: articleText.headline, className: "w-full h-64 sm:h-80 lg:h-[420px] object-cover" })) : (_jsx("div", { className: "w-full h-64 bg-slate-100 flex items-center justify-center text-slate-400", children: t('common.noImage') || 'No image available' })), _jsxs("div", { className: "p-4 sm:p-6 lg:p-8", children: [_jsx("div", { className: "prose prose-lg max-w-none", children: paragraphs.map((p, i) => (_jsx("p", { className: `text-news-ink leading-relaxed mb-5 text-[15px] sm:text-base ${i === 0
                                                ? 'text-lg first-letter:text-5xl first-letter:font-headline first-letter:font-bold first-letter:text-news-red first-letter:mr-1 first-letter:float-left'
                                                : ''}`, children: p }, i))) }), _jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3 mt-8 pt-5 border-t border-news-ash", children: [_jsxs("div", { className: "text-sm", children: [_jsx("div", { className: "font-semibold text-news-ink", children: article.reporter }), _jsx("div", { className: "text-xs text-news-slate mt-1", children: formatDateTime(article.date, lang) })] }), _jsx(ShareButton, { title: articleText.headline })] })] })] }), _jsxs("aside", { className: "min-w-0", children: [_jsx(SectionTitle, { title: t('common.related') || 'Related News' }), related.length > 0 ? (_jsx("div", { className: "flex flex-col gap-3", children: related.map((a) => (_jsx(ArticleCard, { article: a, variant: "compact" }, a.id))) })) : (_jsx("div", { className: "bg-white rounded-lg shadow-card p-5 text-sm text-news-slate", children: t('common.noRelatedNews') || 'No related news available.' }))] })] }), moreReads.length > 0 && (_jsxs("section", { className: "mt-8 sm:mt-10", children: [_jsxs("div", { className: "flex items-center gap-3 mb-5", children: [_jsx("h2", { className: "font-headline text-xl sm:text-2xl font-bold text-news-ink whitespace-nowrap", children: t('common.moreReads') || 'More Reads' }), _jsx("div", { className: "flex-1 h-0.5 bg-gradient-to-r from-news-red to-transparent" }), _jsx("button", { type: "button", onClick: () => {
                                    document
                                        .getElementById('more-reads-list')
                                        ?.scrollBy({
                                        left: -320,
                                        behavior: 'smooth',
                                    });
                                }, className: "w-9 h-9 shrink-0 flex items-center justify-center rounded-full border border-news-ash bg-white text-news-ink hover:bg-news-red hover:text-white hover:border-news-red transition-all", "aria-label": "Previous news", children: "<" }), _jsx("button", { type: "button", onClick: () => {
                                    document
                                        .getElementById('more-reads-list')
                                        ?.scrollBy({
                                        left: 320,
                                        behavior: 'smooth',
                                    });
                                }, className: "w-9 h-9 shrink-0 flex items-center justify-center rounded-full border border-news-ash bg-white text-news-ink hover:bg-news-red hover:text-white hover:border-news-red transition-all", "aria-label": "Next news", children: ">" })] }), _jsx("div", { id: "more-reads-list", className: "flex gap-4 overflow-x-auto scroll-smooth pb-3", style: {
                            scrollbarWidth: 'none',
                            msOverflowStyle: 'none',
                        }, children: moreReads.map((a) => (_jsx("div", { className: "w-[250px] sm:w-[280px] shrink-0", children: _jsx(ArticleCard, { article: a, variant: "image" }) }, a.id))) })] }))] }));
}
