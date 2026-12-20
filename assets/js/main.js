/*
	Big Picture by HTML5 UP
	html5up.net | @ajlkn
	Free for personal and commercial use under the CCA 3.0 license (html5up.net/license)
	Vanilla JavaScript rewrite: no jQuery or plugins.
*/

(() => {
	'use strict';

	const body = document.body;
	const header = document.getElementById('header');
	const smallScreen = window.matchMedia('(max-width: 736px)');
	const coarsePointer = window.matchMedia('(pointer: coarse)');
	const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

	// Play initial animations on page load.
	const finishPreload = () => {
		window.setTimeout(() => body.classList.remove('is-preload'), 100);
	};

	if (document.readyState === 'complete') {
		finishPreload();
	} else {
		window.addEventListener('load', finishPreload, { once: true });
	}

	// Touch mode: coarse pointers and small screens get scrollable
	// backgrounds instead of fixed ones (see the is-touch CSS rules).
	const updateTouchMode = () => {
		body.classList.toggle('is-touch', coarsePointer.matches || smallScreen.matches);
	};

	updateTouchMode();
	coarsePointer.addEventListener('change', updateTouchMode);
	smallScreen.addEventListener('change', updateTouchMode);

	// Section transitions: a section is inactive until it crosses the
	// middle of the viewport. Disabled on small screens and when the
	// user prefers reduced motion.
	const sections = document.querySelectorAll('.main.style1, .main.style2');
	let observer = null;

	const stopObserving = () => {
		if (observer) {
			observer.disconnect();
			observer = null;
		}
		sections.forEach((section) => section.classList.remove('inactive'));
	};

	const startObserving = () => {
		if (!('IntersectionObserver' in window) || reducedMotion.matches || smallScreen.matches) {
			stopObserving();
			return;
		}

		if (observer) {
			return;
		}

		sections.forEach((section) => section.classList.add('inactive'));

		observer = new IntersectionObserver((entries) => {
			entries.forEach((entry) => {
				entry.target.classList.toggle('inactive', !entry.isIntersecting);
			});
		}, { rootMargin: '-50% 0px -50% 0px', threshold: 0 });

		sections.forEach((section) => observer.observe(section));
	};

	startObserving();
	smallScreen.addEventListener('change', startObserving);
	reducedMotion.addEventListener('change', startObserving);

	// Smooth anchor scrolling, offset by the fixed header height.
	document.querySelectorAll('a[href^="#"]').forEach((link) => {
		link.addEventListener('click', (event) => {
			const id = link.getAttribute('href').slice(1);
			const target = id && document.getElementById(id);

			if (!target) {
				return;
			}

			event.preventDefault();

			const headerHeight = header ? header.offsetHeight - 1 : 0;
			const top = target.getBoundingClientRect().top + window.scrollY - headerHeight;

			window.scrollTo({
				top,
				behavior: reducedMotion.matches ? 'auto' : 'smooth',
			});
			window.history.pushState(null, '', `#${id}`);
		});
	});

	// Disable transitions while resizing, as the original template did.
	let resizeTimeout;

	window.addEventListener('resize', () => {
		body.classList.add('is-resizing');
		window.clearTimeout(resizeTimeout);
		resizeTimeout = window.setTimeout(() => {
			body.classList.remove('is-resizing');
		}, 100);
	});
})();
