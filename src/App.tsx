import gsap from 'gsap';
import { ScrollTrigger, SplitText } from 'gsap/all';
import About from './Components/About';
import Art from './Components/Art';
import Cocktails from './Components/Cocktail';
import Hero from './Components/Hero';
import Menu from './Components/Menu';
import Navbar from './Components/Navbar';

gsap.registerPlugin(ScrollTrigger, SplitText);

function App() {
	return (
		<main>
			<Navbar />
			<Hero />
			<Cocktails />
			<About />
			<Art />
			<Menu />
		</main>
	);
}

export default App;
