/**
 * Ultra Roofing Services Rosenberg — site content
 * -------------------------------------------------
 * Edit this file for copy, SEO/AEO phrasing, contact, and service areas.
 * Sync `site.url` with astro.config.mjs, public/sitemap.xml, and robots.txt when live.
 *
 * Note: Texas does not issue a statewide “roofer license.” We describe insurance,
 * workmanship, and local experience accurately—update any credentials to match your file.
 */

export const site = {
	name: 'Ultra Roofing Services Rosenberg',

	/** <title> — include primary locale + services (under ~65 chars when possible) */
	pageTitle: 'Rosenberg Roofing Contractor | Repairs, Replacement & Storm Claims',

	/** Meta description — entity + location + intent keywords for snippets & AI overviews */
	description:
		'Rosenberg & Fort Bend County roofing company for roof leak repair, shingle replacement, hail and wind insurance claims, and roof inspections. Free estimates. Insured, local crew serving Richmond, Sugar Land, Missouri City, and nearby.',

	tagline: 'Residential & commercial roofing in Rosenberg and Fort Bend County—built for Gulf Coast heat, hail, and wind.',

	url: 'https://ultra-roofing-rosenberg.example.com',

	phoneE164: '+18325550100',
	phoneDisplay: '(832) 555-0100',
	email: 'info@ultraroofingrosenberg.com',

	googleMapsUrl:
		'https://www.google.com/maps/place/Ultra+Roofing+Services+Rosenberg/@29.5548698,-95.8023621,17z/data=!4m17!1m10!3m9!1s0x8640c349c45c71bb:0x51fe2c9077ea8b7d!2sUltra+Roofing+Services+Rosenberg!8m2!3d29.5548046!4d-95.8021281!10e5!14m1!1BCgIgARICCAI!16s%2Fg%2F11hbkl0dy_!3m5!1s0x8640c349c45c71bb:0x51fe2c9077ea8b7d!8m2!3d29.5548046!4d-95.8021281!16s%2Fg%2F11hbkl0dy_',

	geo: {
		latitude: 29.5548046,
		longitude: -95.8021281,
	},

	address: {
		streetAddress: '',
		addressLocality: 'Rosenberg',
		addressRegion: 'TX',
		postalCode: '77471',
		addressCountry: 'US',
	},

	hours: [
		'Monday – Friday: 7:00 a.m. – 6:00 p.m.',
		'Saturday: 8:00 a.m. – 2:00 p.m.',
		'Sunday: Emergency calls only',
	],

	serviceAreas: [
		'Rosenberg',
		'Richmond',
		'Sugar Land',
		'Missouri City',
		'Stafford',
		'Needville',
		'East Bernard',
		'Fort Bend County',
	],

	/** Topics we answer questions about — used in RoofingContractor JSON-LD */
	knowsAbout: [
		'Emergency roof leak repair',
		'Shingle roof replacement',
		'Hail damage roof inspection',
		'Wind damage roofing',
		'Roof insurance claim documentation',
		'Roof vents and attic ventilation',
		'Gutters with roofing projects',
		'Commercial flat and low-slope roofing consultation',
	],

	sectionCopy: {
		services: {
			eyebrow: 'Roofing services near Rosenberg, TX',
			heading: 'Roof repair, replacement, storm help & inspections',
			lead: 'Whether you are searching for “emergency roof leak repair near me,” a full shingle replacement before listing your home, or a documented inspection after hail, our team focuses on clear scopes, photo reports, and options you can compare.',
		},
		serviceArea: {
			eyebrow: 'Local coverage',
			heading: 'Roofing company serving Rosenberg, Richmond, Sugar Land & Fort Bend County',
			lead: 'We answer calls from homeowners and property managers who need a Rosenberg-area roofer with fast response after storms and honest guidance on repair versus replacement. Confirm same-week availability for your address when you call.',
		},
		testimonials: {
			eyebrow: 'Customer feedback',
			heading: 'What Fort Bend homeowners say about our roofing work',
			lead: 'Below are sample reviews for layout; swap in your verified Google Business Profile quotes or link visitors to your listing once you publish live reviews.',
		},
		contact: {
			eyebrow: 'Free estimate',
			heading: 'Call a Rosenberg roofing contractor for a roof inspection or quote',
			lead: 'Prefer to talk to a person? Call or email for roof leak triage, replacement pricing, or insurance paperwork questions. We respond during business hours and can outline next steps for your roof in Fort Bend County.',
		},
		whyUs: {
			eyebrow: 'Why homeowners hire us',
			heading: 'Straight answers from a Fort Bend County roofing team',
		},
		faq: {
			eyebrow: 'Roofing Q&A for Texas homeowners',
			heading: 'Frequently asked questions about roof repair, replacement & insurance',
			lead: 'These answers reflect common Fort Bend County situations—your roof, policy, and municipality may differ. Use them as a starting point; we confirm specifics on-site or on the phone.',
		},
	},

	hero: {
		headline: 'Rosenberg, TX roofing for leaks, replacements, and storm damage',
		subhead:
			'Ultra Roofing Services Rosenberg helps when you need a roof repair contractor near Fort Bend County, a full roof replacement estimate, or help documenting hail and wind losses for your insurance claim—all with straightforward communication.',
		primaryCta: 'Call for a free roof estimate',
		secondaryCta: 'See roofing services',
	},

	services: [
		{
			title: 'Roof leak repair & emergency tarping',
			description:
				'Stop water entry fast: we troubleshoot skylights, wall flashing, pipe boots, and wind-lifted shingles. If you are dealing with a ceiling stain after rain or a “roof leaking in heavy storm” situation, we isolate the failure and quote repair before rot spreads.',
		},
		{
			title: 'Roof replacement & re-roofing',
			description:
				'Full tear-off and re-roof projects for aging asphalt shingles, poor ventilation, or repeated repairs. We explain shingle vs. impact-rated options, ridge venting, and timeline so you know what “new roof cost factors in Texas” typically include before you sign.',
		},
		{
			title: 'Insurance claims for hail, wind & storm roofs',
			description:
				'Photo-based inspections, dated notes, and meeting adjusters when it helps your claim. We do not guarantee coverage—that is your carrier—but we help homeowners understand “what to expect when a roofer meets the insurance adjuster” and the scope on your paperwork.',
		},
		{
			title: 'Roof inspections & maintenance',
			description:
				'Pre-purchase, pre-warranty-expiration, and post-storm checkups. Ideal if you searched “roof inspection before buying a house in Texas” or want seasonal debris and flashing reviews to extend roof life in heat and UV.',
		},
	],

	whyUs: {
		intro:
			'Choosing a roofing company in Rosenberg or Richmond means balancing speed after weather events with workmanship that holds up. We emphasize insured crews, written scopes, and local project experience—not high-pressure sales.',
		points: [
			{
				title: 'Insured with clear documentation',
				text: 'General liability and workers’ compensation for roofing work—ask for certificates before we start. We also spell out warranty terms on workmanship and manufacturer systems in writing.',
			},
			{
				title: 'Fort Bend County weather experience',
				text: 'From wind-driven rain to hail sweeps across Sugar Land and Missouri City, we plan details like decking checks, underlayment, and ventilation so installs match what Gulf Coast roofs actually face.',
			},
			{
				title: 'Written estimates & no mystery add-ons',
				text: 'Your proposal lists layers to remove, materials by brand line where chosen, and cleanup expectations—so “roof estimate vs final invoice” stays aligned unless you approve change orders.',
			},
		],
		steps: {
			title: 'How hiring us usually works',
			items: [
				{
					title: 'Inspect',
					text: 'On-site review, photos, and discussion of repair vs. replace. We answer common questions like “do I need a new roof or just shingles replaced?” based on what we see.',
				},
				{
					title: 'Propose',
					text: 'Scope, calendar window, and pricing in one document. If insurance is involved, we compare their summary to our findings so you can ask informed questions.',
				},
				{
					title: 'Build & walk-through',
					text: 'Protected landscaping, daily magnet sweeps for fasteners where applicable, and a final walk-through so you know what was installed and how warranties activate.',
				},
			],
		},
	},

	testimonials: [
		{
			quote:
				'They found hail damage our insurer initially missed. The crew was professional, fast, and our new roof looks incredible.',
			author: 'Maria G.',
			context: 'Roof replacement — Richmond',
		},
		{
			quote:
				'Honest assessment, fair price, and they actually showed up when they said they would. Rare in this industry.',
			author: 'James T.',
			context: 'Leak repair — Rosenberg',
		},
		{
			quote:
				'Clear communication from inspection to final walkthrough. We recommend Ultra Roofing to our neighbors.',
			author: 'The Patel family',
			context: 'Storm restoration — Sugar Land',
		},
		{
			quote:
				'We needed a full replacement before selling. They coordinated everything on time, the clean-up was spotless, and the buyers’ inspector had zero issues with the roof.',
			author: 'Daniel R.',
			context: 'Roof replacement — Missouri City',
		},
	],

	faq: [
		{
			q: 'How do I know if my roof needs repair or replacement?',
			a: 'Common signals include interior ceiling stains, missing or creased shingles, granules in gutters, daylight visible from the attic, decks that feel spongy, and roofs past roughly 20–25 years on many asphalt systems. We combine a physical inspection with photos so you can decide whether spot repairs or a full replacement is the better investment.',
		},
		{
			q: 'Do you work with roof insurance claims in Fort Bend County?',
			a: 'Yes. We provide dated photo reports, meet adjusters when it supports your claim, and compare scopes of work to our findings. Coverage and deductibles are always determined by your policy and adjuster—we help you document damage and understand the roofer’s line items, not promise a payout outcome.',
		},
		{
			q: 'What areas near Rosenberg do you serve for roofing?',
			a: 'We routinely work in Rosenberg, Richmond, Sugar Land, Missouri City, Stafford, Needville, East Bernard, and other Fort Bend County communities. Rural or outlying addresses may need a quick routing check—call with your ZIP code.',
		},
		{
			q: 'What warranties come with a new roof?',
			a: 'Most projects pair a manufacturer material warranty—often tied to registered installs and specific product lines—with our workmanship guarantee on labor details spelled out in your contract. Exact length and transfer rules vary by brand and tier; we will match paperwork to the system you select.',
		},
		{
			q: 'How long does a residential roof replacement take?',
			a: 'Many single-family homes in our area finish in one to three days once materials arrive, depending on square footage, pitch, layers to tear off, and weather. Steeper or more complex roofs, custom metal, or decking repairs can extend that window—we bake realistic timing into your estimate.',
		},
		{
			q: 'What does hail damage on a roof look like?',
			a: 'Hail may bruise shingles (soft spots where granules are displaced), fracture the mat, dent metal flashing or vents, or crack ridge caps. Not every bruise requires replacement, but a trained inspection helps separate cosmetic marks from breaches that can leak months later—especially after Fort Bend County spring storms.',
		},
		{
			q: 'How much does roof replacement cost in Texas?',
			a: 'Total cost depends on measured area, pitch, code-required layers removed, decking repairs, ventilation upgrades, and material choice (architectural shingle, impact-rated, designer profile, metal, etc.). We provide itemized estimates after a site visit—online “average cost” figures rarely match a specific roof without measurements.',
		},
		{
			q: 'Do I need a permit for roof work in Rosenberg or Fort Bend County?',
			a: 'Permitting varies by municipality and project scope. When a permit is required, we coordinate submissions and inspections as outlined in your contract. Always ask any contractor how local codes and windstorm or building department rules apply to your job.',
		},
		{
			q: 'How often should I schedule a roof inspection in Texas?',
			a: 'Many homeowners inspect or hire a pro after major hail or wind events, every few years as the roof ages, and before real estate transactions. Heat and UV along the Gulf Coast accelerate wear—proactive checks catch lifted flashing or failing sealant before interior damage appears.',
		},
		{
			q: 'Are roofers licensed in Texas?',
			a: 'Texas does not license residential roofing contractors at the state level the way some trades do. Instead, vet insurance (liability and workers’ comp), local reputation, written scopes, manufacturer certifications, and how permits are handled. We are transparent about coverage documents and references on request.',
		},
	],

	nav: [
		{ label: 'Services', href: '#services' },
		{ label: 'Why us', href: '/why-us' },
		{ label: 'Areas', href: '#service-area' },
		{ label: 'Reviews', href: '#testimonials' },
		{ label: 'FAQ', href: '#faq' },
		{ label: 'Contact', href: '#contact' },
	],
} as const;
