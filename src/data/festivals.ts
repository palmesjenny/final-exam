export interface Festival {
	number: string;
	city: string;
	name: string;
	highlight: string;
	description: string;
	detail: string;
	image: {
		src: string;
		alt: string;
	};
}

export const festivals: Festival[] = [
	{
		number: '01',
		city: 'Sagay City',
		name: 'Sinigayan',
		highlight: 'Festival',
		description: 'A lively celebration of Sagay’s community, culture, and sense of place.',
		detail: 'Meet the city in celebration',
		image: {
			src: '/sinigayan-festival.png',
			alt: 'Performers in colorful costumes celebrating Sinigayan Festival',
		},
	},
	{
		number: '02',
		city: 'Sipalay City',
		name: 'Margaha',
		highlight: 'Festival',
		description: 'A colorful celebration of Sipalay’s coastal culture and community.',
		detail: 'Feel the coast come alive',
		image: {
			src: '/margaha-festival.png',
			alt: 'Dancers in colorful costumes performing at Margaha Festival',
		},
	},
];

export const festivalFeaturePhotos = [
	{
		src: '/sinigayan-festival.png',
		alt: 'Performers in colorful costumes celebrating Sinigayan Festival',
		caption: 'Sinigayan Festival · Sagay City',
	},
];
