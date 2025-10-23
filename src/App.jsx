import { Container } from "react-bootstrap";
import NavbarComponent from "./components/NavbarComponent";

const App = () => {
	return (
		<>
			<NavbarComponent />
			<Container>
				<h1>Micro-Blog Client</h1>
			</Container>
		</>
	);
};

export default App;
