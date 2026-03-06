import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { SplitText } from 'gsap/all';
import { useRef } from 'react';
import { useMediaQuery } from 'react-responsive';

const Hero = () => {
	const videoRef = useRef<HTMLVideoElement>(null);

	const isMobile = useMediaQuery({ maxWidth: 767 });

	useGSAP(() => {
		// 1. SAFETY CHECK
		// If the video hasn't rendered yet, stop the function to prevent errors.
		if (!videoRef.current) return;

		// 2. TEXT SPLITTING (The "Reveal" Effect)
		// Breaks the .title into individual characters and .subtitle into lines.
		const heroSplit = new SplitText('.title', { type: 'chars, words' });
		const paragraphSplit = new SplitText('.subtitle', { type: 'lines' });

		// Applies a CSS gradient class to every single character individually.
		heroSplit.chars.forEach((char) => char.classList.add('text-gradient'));

		// 3. INITIAL LOAD ANIMATIONS (Intro)
		// Animates characters sliding up from 'nowhere' (yPercent: 100).
		gsap.from(heroSplit.chars, {
			yPercent: 100,
			stagger: 0.06, // Each letter starts 0.06s after the previous one
			duration: 1.8,
			ease: 'expo.out', // A very smooth, "premium" feel deceleration
		});

		// Animates the subtitle lines with a 1-second delay so the title finishes first.
		gsap.from(paragraphSplit.lines, {
			opacity: 0,
			yPercent: 100,
			duration: 1.8,
			ease: 'expo.out',
			delay: 1,
			stagger: 0.06,
		});

		// 4. PARALLAX EFFECTS (Scroll-triggered)
		// Moves decor elements (leaves/arrows) at different speeds as you scroll.
		gsap.timeline({
			scrollTrigger: {
				trigger: '#hero',
				start: 'top top',
				end: 'bottom top',
				scrub: true, // Smoothly links the movement to the scrollbar
			},
		})
			.to('.right-leaf', { y: 200 }, 0) // The '0' means these happen simultaneously
			.to('.left-leaf', { y: -200 }, 0)
			.to('.arrow', { y: 100 }, 0);

		// 5. RESPONSIVE VIDEO SCRUBBING
		// Adjusts where the video animation starts/ends based on screen size.
		const startValue = isMobile ? 'top 50%' : 'center 60%';
		const endValue = isMobile ? '120% top' : 'bottom top';

		let tl = gsap.timeline({
			scrollTrigger: {
				trigger: 'video',
				start: startValue,
				end: endValue,
				scrub: true,
				pin: true, // "Sticks" the video to the screen while it plays
			},
		});

		// Links the Video's playback time to the Scrollbar progress.
		videoRef.current.onloadedmetadata = () => {
			tl.to(videoRef.current, {
				currentTime: videoRef?.current?.duration, // End of scroll = End of video
			});
		};
	}, []);

	return (
		<>
			<section id="hero" className="noisy">
				<h1 className="title">MOJITO</h1>

				<img src="/images/hero-left-leaf.png" alt="left-leaf" className="left-leaf" />
				<img src="/images/hero-right-leaf.png" alt="right-leaf" className="right-leaf" />

				<div className="body">
					{/* <img src="/images/arrow.png" alt="arrow" className="arrow" /> */}

					<div className="content">
						<div className="space-y-5 hidden md:block">
							<p>Cool. Crisp. Classic.</p>
							<p className="subtitle">
								Sip the Spirit <br /> of Summer
							</p>
						</div>

						<div className="view-cocktails">
							<p className="subtitle">
								Every cocktail on our menu is a blend of premium ingredients, creative flair, and
								timeless recipes — designed to delight your senses.
							</p>
							<a href="#cocktails">View cocktails</a>
						</div>
					</div>
				</div>
			</section>

			<div className="video absolute inset-0">
				<video ref={videoRef} muted playsInline preload="auto" src="/videos/output.mp4" />
			</div>
		</>
	);
};

export default Hero;
