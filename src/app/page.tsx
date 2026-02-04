import Header from "../components/Header";
import Front from "../components/Front";
import Summit from "../components/Summit";
import Speakers from "../components/Speakers";
import Headquarters from "../components/Headquarters";
import Tickets from "../components/Tickets";
import Faqs from "../components/Faqs";
import Footer from "../components/Footer";
import MenuMobile from "../components/MenuMobile";
import BuyTickets from "../components/BuyTickets";
import SummitText from "../components/SummitText";

export default function Home() {
	return (
		<div className="min-h-screen text-white ">
			<Header />
			<MenuMobile />
			<Front />
			<div className="bg-[url('/images/background-general.png')] bg-cover bg-center bg-no-repeat">
				<Summit />
				<Speakers />
				<Headquarters />
				<Tickets />
				<Faqs />
				<BuyTickets />
				<SummitText />
				<Footer />
			</div>
		</div>
	);
}
