import Assets from './assets';
import type { Education } from '../types';

export const iimbCourse: Education = {
	slug: 'financial-accounting',
	name: 'Financial Accounting and Analysis',
	degree: 'Financial Accounting and Analysis',
	organization: 'Indian Institute of Management Bangalore',
	classification: 'Online-Weiterbildung',
	location: 'Online · edX',
	logo: Assets.IIMB,
	period: {
		from: new Date(2026, 11),
		expected: new Date(2027, 2),
		precision: 'month'
	},
	status: 'in-progress',
	shortDescription:
		'Englischsprachiger Onlinekurs zu den Grundlagen des Rechnungswesens, dem Aufbau von Jahresabschlüssen und deren finanzwirtschaftlicher Analyse.',
	description: '',
	subjects: ['Rechnungswesen', 'Jahresabschlüsse', 'Finanzanalyse'],
	// links: [
	// 	{
	// 		to: 'https://www.edx.org/learn/financial-accounting/indian-institute-of-management-bangalore-financial-accounting-and-analysis',
	// 		label: 'Informationen zum Kurs',
	// 		newTab: true
	// 	}
	// ]
	primaryLink: {
		to: 'https://www.edx.org/learn/financial-accounting/indian-institute-of-management-bangalore-financial-accounting-and-analysis',
		label: 'Informationen zum Kurs',
		newTab: true
	}
};

export const items: Education[] = [
	{
		slug: 'a-level',
		name: 'Allgemeine Hochschulreife',
		degree: 'Allgemeine Hochschulreife',
		organization: 'Gymnasium Königsbrunn',
		classification: 'Schulbildung',
		location: 'Königsbrunn, Deutschland',
		logo: Assets.GymKoe,
		period: {
			expected: new Date(2027, 5),
			precision: 'year'
		},
		shortDescription: '',
		description: '',
		subjects: ['Mathematik', 'Deutsch', 'Englisch', 'Informatik', 'Wirtschaft und Recht']
	},

	iimbCourse,

	{
		slug: 'nyif',
		name: 'Essential Career Skills for Investment Banking and Finance',
		degree: 'Essential Career Skills for Investment Banking and Finance',
		organization: 'New York Institute of Finance',
		classification: 'Kurszertifikat',
		location: 'Online · edX',
		logo: Assets.NYIF,
		period: {
			to: new Date(2026, 4),
			precision: 'month'
		},
		status: 'completed',
		shortDescription: '',
		description: '',
		subjects: ['Investment Banking', 'Finance'],
		links: [
			{
				to: 'https://courses.edx.org/certificates/d2adcf935601453f91a3d6fbc556a3e0',
				label: 'Zertifikat verifizieren',
				newTab: true
			}
		]
	}
];

export const title = 'nav.education';
