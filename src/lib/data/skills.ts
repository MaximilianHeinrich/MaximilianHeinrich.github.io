import Assets from './assets';
import type { Skill, SkillCategory, Link } from '../types';

export const categories = [
    { slug: 'law', name: 'Recht' },
    { slug: 'economics', name: 'Wirtschaft' },
    { slug: 'learning', name: 'Aktuelle Weiterbildung' },
    { slug: 'methods', name: 'Methodische Erfahrungen' },
    { slug: 'tools', name: 'Software und Werkzeuge' }
] as const satisfies readonly SkillCategory[];

export type ProfileCategory = (typeof categories)[number];
type CategorySlug = ProfileCategory['slug'];

export type ProfileEntry = Skill & {
    category: ProfileCategory;
    context?: string;
    topics?: string[];
    evidence?: Link;
    monochromeIcon?: boolean;
};

type EntryInput = Omit<ProfileEntry, 'category' | 'color'> & { category: CategorySlug };

function defineEntry({ category, ...entry }: EntryInput): ProfileEntry {
    return {
        ...entry,
        color: 'grey',
        category: categories.find((item) => item.slug === category)!
    };
}

// Only include subjects actually covered and tools actually used.
export const items: ProfileEntry[] = [
    defineEntry({
        slug: 'civil-law',
        name: 'Zivilrecht – Schwerpunkt Schuldrecht',
        category: 'law',
        logo: Assets.Scale,
        monochromeIcon: true,
        description: 'Auseinandersetzung mit den Grundlagen des Zivilrechts im schulischen Unterricht, insbesondere mit dem Schuldrecht und der Prüfung vertraglicher Ansprüche.',
        topics: ['Vertragsrecht', 'Schuldverhältnisse', 'Leistungsstörungen']
        // Add an evidence link once the corresponding article is published.
    }),
    defineEntry({
        slug: 'criminal-law',
        name: 'Strafrecht',
        category: 'law',
        logo: Assets.Scale,
        monochromeIcon: true,
        description: 'Derzeitige Beschäftigung mit den Grundlagen des materiellen Strafrechts im schulischen Unterricht und der systematischen Prüfung strafrechtlicher Sachverhalte.'
    }),
    defineEntry({
        slug: 'legal-methodology',
        name: 'Juristische Methodik',
        category: 'law',
        logo: Assets.FileText,
        monochromeIcon: true,
        description: 'Anwendung des Gutachtenstils bei der Bearbeitung rechtlicher Sachverhalte sowie strukturierte Arbeit mit Gesetzestexten und deren Tatbestandsmerkmalen.',
        topics: ['Gutachtenstil', 'Subsumtion', 'Arbeit mit Rechtsnormen'],
        evidence: { to: 'https://blog.maximilianheinrich.com/posts/wie-ermittelt-ein-jurist-die-rechtslage-der-gutachtenstil/', label: 'Beitrag zum Gutachtenstil', newTab: true }
    }),
    defineEntry({
        slug: 'economics',
        name: 'Betriebs- und Volkswirtschaftslehre',
        category: 'economics',
        logo: Assets.BarChart,
        monochromeIcon: true,
        description: 'Interesse an einzel- und gesamtwirtschaftlichen Zusammenhängen.'
    }),
    defineEntry({
        slug: 'accounting',
        name: 'Rechnungswesen',
        category: 'economics',
        logo: Assets.Calculator,
        monochromeIcon: true,
        description: 'Beschäftigung mit den Grundlagen des Rechnungswesens und der Jahresabschlussanalyse.'
    }),
    defineEntry({
        slug: 'financial-accounting',
        name: 'Financial Accounting and Analysis',
        category: 'learning',
        logo: Assets.IIMB,
        context: 'Indian Institute of Management Bangalore · seit Dezember 2026',
        description: 'Englischsprachige Online-Weiterbildung zu Rechnungswesen und Jahresabschlüssen.',
        evidence: { to: '/education', label: 'Zur Weiterbildung' }
    }),
    defineEntry({
        slug: 'income-tax',
        name: 'Einkommensteuerrecht',
        category: 'learning',
        logo: Assets.Scale,
        monochromeIcon: true,
        context: 'Eigenstudium · Lernfeld 4',
        description: 'Eigenständige Beschäftigung mit den Grundlagen des deutschen Einkommensteuerrechts anhand von Lernmaterialien zur Steuerfachangestelltenausbildung.'
    }),
    defineEntry({
        slug: 'scientific-research',
        name: 'Wissenschaftliches Arbeiten',
        category: 'methods',
        logo: Assets.Search,
        monochromeIcon: true,
        description: 'Eigenständige Bearbeitung einer wissenschaftlichen Fragestellung im W-Seminar Informatik; Gegenüberstellung theoretischer Vorhersagen und experimenteller Ergebnisse.',
				evidence: { to: '/projects', label: 'Zum Projekt', newTab: true }
    }),
    defineEntry({
        slug: 'data-analysis',
        name: 'Quantitative Datenanalyse',
        category: 'methods',
        logo: Assets.BarChart,
        monochromeIcon: true,
        description: 'Erhebung, quantitative Auswertung und Interpretation eigener experimenteller Messdaten.'
    }),
    defineEntry({
        slug: 'research-documentation',
        name: 'Recherche und schriftliche Ausarbeitung',
        category: 'methods',
        logo: Assets.FileText,
        monochromeIcon: true,
        description: 'Recherche fachbezogener Quellen und strukturierte Darstellung von Sachverhalten in meiner Seminararbeit und in eigenen Blogbeiträgen.',
        evidence: { to: 'https://blog.maximilianheinrich.com/', label: 'Zum Blog', newTab: true }
    }),
    defineEntry({
        slug: 'problem-structuring', name: 'Excel / Google Sheets', logo: Assets.Excel,
        category: 'tools', description: 'Tabellenkalkulation und Datenaufbereitung.'
    }),
    defineEntry({
        slug: 'powerpoint', name: 'PowerPoint', logo: Assets.PowerPoint,
        category: 'tools', description: 'Erstellung von Präsentationen.'
    }),
    defineEntry({
        slug: 'python', name: 'Python', logo: Assets.Python,
        category: 'tools', description: 'Programmierung und experimentelle Datenauswertung.'
    }),
    defineEntry({
        slug: 'latex', name: 'LaTeX', logo: Assets.FileText,
        category: 'tools', monochromeIcon: true, description: 'Wissenschaftlicher Textsatz und Dokumentation.'
    }),
    defineEntry({
        slug: 'git', name: 'Git', logo: Assets.Git,
        category: 'tools', description: 'Versionsverwaltung eigener Softwareprojekte.'
    })
];

export const title = 'nav.skillset';

// Preserve the interface used by projects, experiences and global search.
export const getSkills = (...slugs: string[]): Skill[] =>
    items.filter((item) => slugs.includes(item.slug));

export const groupByCategory = (query = '') => {
    const normalized = query.trim().toLocaleLowerCase('de-DE');
    return categories.map((category) => ({
        category,
        items: items.filter((item) => item.category.slug === category.slug &&
            (!normalized || [item.name, item.description, item.context ?? '', category.name, ...(item.topics ?? [])]
                .some((value) => value.toLocaleLowerCase('de-DE').includes(normalized))))
    })).filter((group) => group.items.length > 0);
};
