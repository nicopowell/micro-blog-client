import { Navbar, Container, Nav } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import useAuthStore from "../store/authStore";

const NavbarComponent = () => {
    const { isAuthenticated, logout } = useAuthStore()
    const navigate = useNavigate()

    const handleLogout = () => {
        logout();
        navigate('/')
    }

	return (
		<Navbar expand="lg" bg="dark" data-bs-theme="dark">
			<Container>
				<Navbar.Brand as={Link} to="/">Micro Blog</Navbar.Brand>
				<Navbar.Toggle aria-controls="basic-navbar-nav" />
				<Navbar.Collapse id="basic-navbar-nav">
					<Nav className="me-auto">
						<Nav.Link as={Link} to="/">Home</Nav.Link>
                        {isAuthenticated && (
                            <Nav.Link as={Link} to="/create-post">Crear Post</Nav.Link>
                        )}
					</Nav>
					<Nav>
                        {isAuthenticated ? (
                            <Nav.Link onClick={handleLogout}>Logout</Nav.Link>
                        ) : (
                            <>
                                <Nav.Link as={Link} to="/login">Login</Nav.Link>
                                <Nav.Link as={Link} to="/register">Registro</Nav.Link>
                            </>
                        )}
					</Nav>
				</Navbar.Collapse>
			</Container>
		</Navbar>
	);
};

export default NavbarComponent;
