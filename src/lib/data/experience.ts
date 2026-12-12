import Assets from './assets';
import type { Experience } from '../types';

export const items: Array<Experience> = [
	{
		slug: 'police-internship',

		company: 'Bayerische Polizei',
		name: 'Schülerpraktikum',
		type: 'Praktikum',

		period: {
			from: new Date(2023, 2, 27),
			to: new Date(2023, 2, 31),
			precision: 'day'
		},

		logo: Assets.Police,
		color: 'grey',

		shortDescription:
			'Einblicke in den beruflichen Alltag der Polizei ' +
			'und die organisatorischen Abläufe des Polizeidienstes.',

		description:
			'Im Rahmen eines Schülerpraktikums erhielt ich ' +
			'erste Einblicke in die Tätigkeit der Polizei ' +
			'und deren rechtliche sowie organisatorische ' +
			'Rahmenbedingungen.',

		metadata: [
			{
				label: 'Tätigkeitsbereich',
				value: 'Öffentlicher Dienst'
			}
		],

		topics: ['Öffentlicher Dienst', 'Rechtliche Rahmenbedingungen', 'Organisation'],

		skills: [],
		links: []
	},

	{
		slug: 'jugend-debattiert',

		company: 'Jugend debattiert',
		name: 'Schulsieg des Debattierwettbewerbs',
		type: 'Schülerwettbewerb',

		period: {
			from: new Date(2022, 11),
			precision: 'month'
		},

		logo: Assets.Jugend_Debattiert,
		color: 'grey',

		shortDescription:
			'Auseinandersetzung mit gesellschaftlichen ' +
			'Fragestellungen im Rahmen strukturierter Debatten.',

		description:
			'Im Rahmen von Jugend debattiert setzte ich mich ' +
			'mit gesellschaftlichen Fragestellungen und ' +
			'unterschiedlichen Standpunkten auseinander. ' +
			'Im Mittelpunkt standen die Entwicklung von ' +
			'Argumenten und die sachliche Diskussion.',

		topics: ['Argumentation', 'Rhetorik', 'Gesellschaftliche Fragestellungen'],

		skills: [],
		links: [
			{
				to: 'https://www.jugend-debattiert.de/',
				label: 'Über den Wettbewerb',
				newTab: true
			}
		]
	}
];

export const title = 'nav.experience';
