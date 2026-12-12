import Assets from './assets';
import { getSkills } from './skills';
import type { Project } from '../types';
import seminar from '@md/projects/Quantenkryptographie.de.md?raw';
import { base } from '$app/paths';

// Keep the existing Project interface compatible with global search and skills.
export type PortfolioProject = Project & {
    context?: string;
    topics?: string[];
};

export const items: PortfolioProject[] = [
	{
		slug: 'quantenkryptographisches-kommunikationssystem',
		name: 'Quantenkryptographisches Kommunikationssystem',
		type: 'Wissenschaftliche Arbeit',
		context: 'W-Seminar · Informatik',
		logo: Assets.Report,
		color: 'grey',
		period: { from: new Date(2026, 0, 1) },
		shortDescription:
			'Konzeption und experimentelle Untersuchung einer quantenoptischen Entropiequelle zur Generierung kryptographischer Schlüssel.',
		description: seminar,
		topics: ['Wissenschaftliches Arbeiten', 'Experimentelle Datenanalyse', 'Kryptographie'],
		skills: getSkills('scientific-research', 'data-analysis', 'research-documentation'),
		// Add the PDF or other documentation here only when ready for publication.
		links: [
			{
				// to: `${base}/pdf/Sichere_Kommunikation_in_eingebetteten_Systemen.pdf`,
				to: "/",
				label: 'Vollständige Seminararbeit (PDF)',
				newTab: true
			}
		]
	}
];

export const title = 'nav.projects';
