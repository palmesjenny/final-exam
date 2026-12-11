import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let pageContext;

function animatePage() {
	pageContext?.revert();

	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
		return;
	}

	const shell = document.querySelector('.site-shell');
	if (!shell) {
		return;
	}

	pageContext = gsap.context(() => {
		const heroContent = shell.querySelector('.hero-content');
		if (heroContent) {
			gsap.from(heroContent, {
				y: 22,
				autoAlpha: 0,
				duration: 0.75,
				ease: 'power2.out',
			});
			const heroDetails = Array.from(shell.querySelectorAll('.hero-caption, .hero-side-note'));
			if (heroDetails.length) {
				gsap.from(heroDetails, {
					y: 10,
					autoAlpha: 0,
					duration: 0.55,
					delay: 0.18,
					stagger: 0.08,
					ease: 'power2.out',
				});
			}
		}

		const pageHeaders = Array.from(shell.querySelectorAll('.page-header'));
		if (pageHeaders.length) {
			gsap.from(pageHeaders, {
				y: 18,
				autoAlpha: 0,
				duration: 0.7,
				ease: 'power2.out',
			});
		}

		const revealGroups = [
			['.place-grid, .landmarks-page-grid', '.place-card'],
			['.festival-list', '.festival-item'],
			['.visit-tip-grid', '.visit-tip'],
		];

		for (const [groupSelector, itemSelector] of revealGroups) {
			shell.querySelectorAll(groupSelector).forEach((group) => {
				const items = Array.from(group.querySelectorAll(itemSelector));
				if (!items.length) {
					return;
				}

				gsap.from(items, {
					y: 20,
					autoAlpha: 0,
					duration: 0.6,
					stagger: 0.1,
					ease: 'power2.out',
					scrollTrigger: {
						trigger: group,
						start: 'top 88%',
						once: true,
					},
				});
			});
		}

		const standaloneReveals = Array.from(
			shell.querySelectorAll('.festival-page-photo, .visit-contact'),
		);
		standaloneReveals.forEach((element) => {
			gsap.from(element, {
				y: 18,
				autoAlpha: 0,
				duration: 0.65,
				ease: 'power2.out',
				scrollTrigger: {
					trigger: element,
					start: 'top 88%',
					once: true,
				},
			});
		});
	}, shell);

	requestAnimationFrame(() => ScrollTrigger.refresh());
}

document.addEventListener('astro:page-load', animatePage);