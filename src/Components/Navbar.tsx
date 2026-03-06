import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { navLinks } from '../../constants/index';

const Navbar = () => {
	useGSAP(() => {
		// 1. Initialize a Timeline linked to ScrollTrigger
		// Instead of playing on page load, this timeline's playback
		// is controlled by the user's scroll position.
		const navTween = gsap.timeline({
			scrollTrigger: {
				trigger: 'nav', // The element that 'activates' the animation
				start: 'bottom top', // FORMAT: "Element-Point Viewport-Point"
				// Trigger when the BOTTOM of <nav> hits the TOP of the screen.
				toggleActions: 'play none none reverse', // Optional: plays forward on scroll down, reverses on scroll up
			},
		});

		// 2. Define the Animation (From State -> To State)
		navTween.fromTo(
			'nav', // Target the <nav> element
			{
				// STARTING STATE:
				backgroundColor: 'transparent',
			},
			{
				// ENDING STATE:
				backgroundColor: '#00000050', // 50% opacity black

				/* CRITICAL NOTE: Use 'backdropFilter' (camelCase) in GSAP. 
               'backgroundFilter' is not a valid CSS property and will be ignored.
            */
				backdropFilter: 'blur(10px)',

				duration: 1, // Animation takes 1 second to complete
				ease: 'power1.inOut', // Smooth acceleration/deceleration
			},
		);
	});

	return (
		<nav>
			<div className="flex justify-between px-36">
				<a href="#home" className="flex items-center gap-2">
					<img src="/images/logo.png" alt="logo" />
					<p>Velvet Pour</p>
				</a>

				<ul className="flex gap-4">
					{navLinks.map((nav) => (
						<li key={nav.id}>
							{' '}
							<a href={`#${nav.id}`}>{nav.title}</a>{' '}
						</li>
					))}
				</ul>
			</div>
		</nav>
	);
};

export default Navbar;
