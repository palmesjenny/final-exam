export interface Landmark {
	number: string;
	indexLabel: string;
	category: string;
	title: string;
	image: string;
	imageAlt: string;
	description: string;
	layoutClass: string;
	href: string;
	actionLabel: string;
}

export const landmarks: Landmark[] = [
	{
		number: '01',
		indexLabel: '01 / SAGAY',
		category: 'The blue',
		title: 'Carbin Reef',
		image: '/carbin-reef.png',
		imageAlt: "Aerial view of Carbin Reef's white sandbar and turquoise water",
		description:
			'A pale sandbar meets the bright shallows of Sagay Marine Reserve. Come for the snorkeling, stay for the feeling of nowhere else to be.',
		layoutClass: 'place-card-featured',
		href: '/visit/',
		actionLabel: 'Plan a trip to Carbin Reef',
	},
	{
		number: '02',
		indexLabel: '02 / SAGAY',
		category: 'The green',
		title: 'Suyac Island',
		image: '/suyac-island.png',
		imageAlt: 'Mangrove eco-park huts and boardwalks beside green water',
		description:
			'Follow the mangrove paths at Suyac Island Mangrove Eco-Park, where the best plan is a slow walk and a little time to notice.',
		layoutClass: 'place-card-offset',
		href: '/visit/',
		actionLabel: 'Plan a visit to Suyac Island',
	},
	{
		number: '03',
		indexLabel: '03 / SILAY',
		category: 'The curious',
		title: 'Museo Sang Bata',
		image: '/museo-sang-bata.png',
		imageAlt: 'The Museo Sang Bata sa Negros building and garden',
		description:
			'A welcoming museum made with young minds in mind. Discover Museo Sang Bata sa Negros and make room for a different kind of island afternoon.',
		layoutClass: 'place-card-third',
		href: '/visit/',
		actionLabel: 'Discover Museo Sang Bata sa Negros',
	},
];
