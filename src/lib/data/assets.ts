import type { Asset } from '$lib/types';
import { theme } from '$lib/stores/theme';
import { base } from '$app/paths';
import { derived } from 'svelte/store';

const gh = (file: string) => `${base}/logos/${file}`;

const a = (light: string, dark?: string): Asset =>
	dark ? { dark: gh(dark), light: gh(light) } : gh(light);

const Assets = {
	AWS: a('aws.svg'),
	Bootstrap: a('bootstrap.svg'),
	C: a('c.svg'),
	Cpp: a('cpp.svg'),
	Celery: a('celery.svg'),
	Django: a('django.svg'),
	FastApi: a('fastapi'),
	Flask: a('flask.svg'),
	Go: a('go.svg'),
	Kafka: a('kafka.svg'),
	Neo4j: a('neo4j.svg'),
	Nginx: a('nginx.svg'),
	Numpy: a('numpy.svg'),
	Pandas: a('pandas.svg'),
	RabbitMQ: a('rabbitmq.svg'),
	Rust: a('rust.svg', 'rust-dark.png'),
	Scrapy: a('scrapy.png'),
	Selenium: a('selenium.svg'),
	Docker: a('docker.svg'),
	Kubernetes: a('kubernetes-icon.svg'),
	Csharp: a('csharp.svg'),
	Xamarin: a('xamarin.svg'),
	TypeScript: a('ts.png'),
	VueJs: a('vue.png'),
	ReactJs: a('react.svg'),
	Dart: a('dart.png'),
	Kotlin: a('kotlin.png'),
	Python: a('python.svg'),
	NodeJs: a('node.png'),
	Deno: a('deno.png', 'deno-dark.png'),
	Svelte: a('svelte.png'),
	ExpressJs: a('express.png'),
	JavaScript: a('js.png'),
	Fastify: a('fastify.svg', 'fastify-dark.png'),
	NestJs: a('nest.svg'),
	Quasar: a('quasar.svg'),
	SolidJs: a('solid.svg'),
	Electron: a('electron.png'),
	Flutter: a('flutter.svg'),
	Java: a('java.png'),
	AdonisJs: a('adonis.png'),
	Android: a('android.png'),
	Angular: a('angular.png'),
	PostgreSQL: a('postgres.png'),
	Firebase: a('firebase.png'),
	Sass: a('sass.png'),
	Unknown: a('no-img.svg'),
	MongoDB: a('mongodb.svg'),
	Redis: a('redis.svg'),
	Tailwind: a('tailwind.svg'),
	HTML: a('html.svg'),
	Premiere: a('premiere.svg'),
	Photoshop: a('photoshop.svg'),
	CSS: a('css.svg'),
	AfterEffects: a('after-effects.svg'),
	Illustrator: a('illustrator.svg'),
	Nuxt: a('nuxt.png'),
	Vite: a('vite.png'),
	Vitest: a('vitest.svg'),
	Jest: a('jest.png'),
	Unocss: a('unocss.svg'),
	Ruvy: a('ruvy.svg'),
	Postcss: a('postcss.svg'),
	Spring: a('springio.svg'),
	MySQL: a('mysql.svg'),
	DasShept: a('DasShept.png'),
	GymKoe: a('GymKoe.png'),
	JUtils: a('jutils.png'),
	JSON: a('json.svg'),
	GetMad: a('getmad.png'),
	Yaml: a('yaml.svg'),
	NoRisk: a('norisk.png'),
	Ktor: a('ktor.svg'),
	Bash: a('gnu_bash-icon.svg'),
	Git: a('git-scm-icon.svg'),
	Jenkins: a('jenkins-icon.svg'),
	Linux: a('linux-ar21.svg'),
	Postman: a('getpostman-icon.svg'),
	NMap: a('Nmap.svg'),
	Maven: a('apache_maven-icon.svg'),
	Gradle: a('gradle-icon.svg'),
	MdBook: a('mdbook-dark.png', 'mdbook.png'),
	None: a('no-img.svg'),
	German: a('germany.png'),
	English: a('britain.png'),
	Report: a('report.png'),
	Analysis: a('code-analysis.svg'),
	Logic: a('critical-thinking.svg'),
	Interpretation: a('graph.svg'),
	Excel: a('excel.svg'),
	PowerPoint: a('powerpoint.svg'),
	API: a('api.svg'),
	NYIF: a('nyif.png'),
	MIT: a('mit-d.svg', 'mit-l.svg'),
	DeutscheBank: a('db.svg'),
	VR: a('vr.svg'),
	FileText: a('file-text.svg'),
	BarChart: a('bar-chart-rounded.svg'),
	Users: a('users.svg'),
	Building: a('building.svg'),
	Coins: a('coins.svg'),
	HorizontalSliders: a('sliders-horizontal.svg'),
	Calculator: a('calculator.svg'),
	Shuffle: a('shuffle.svg'),
	Newspaper: a('newspaper.svg'),
	Scale: a('scale.svg'),
	Search: a('search.svg'),
	Brain: a('brain.svg'),
	Police: a('police.svg'),
	Jugend_Debattiert: a('Jugend_debattiert.svg'),
	IIMB: a('IIM_Bangalore_Logo.svg')
};

export default Assets;

// let currentTheme: boolean;
//
// theme.subscribe((v) => (currentTheme = v));
//
// export const getAssetURL = (asset: Asset): string => {
// 	return typeof asset === 'string' ? asset : currentTheme ? asset.dark : asset.light;
// };
export const isDark = derived(theme, ($t) => $t);

/**
 * Pure resolver function (NO store here)
 */
export const resolveAsset = (asset: Asset, dark: boolean): string => {
	return typeof asset === 'string' ? asset : dark ? asset.dark : asset.light;
};