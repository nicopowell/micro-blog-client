import { Container } from "react-bootstrap";
import NavbarComponent from "./components/NavbarComponent";
import RoutesViews from "./routes/RoutesViews.jsx";

const App = () => {
	return (
		<>
            <NavbarComponent/>
            <Container className="pt-4">
                <RoutesViews/>
            </Container>
		</>
	);
};

export default App;
