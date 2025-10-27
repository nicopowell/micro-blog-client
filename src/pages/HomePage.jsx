import { useState, useEffect } from "react";
import clienteAxios from "../helpers/clienteAxios";
import { Alert, Spinner } from "react-bootstrap";

const HomePage = () => {
	const [posts, setPosts] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	const obtenerPosts = async () => {
		try {
			const result = await clienteAxios.get("/posts");
			setPosts(result.data.posts);
		} catch (error) {
			setError(error.message);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		obtenerPosts();
	}, []);

	if (loading) {
		return (
			<div className="text-center">
				<Spinner animation="border" role="status">
					<span className="visually-hidden">Cargando...</span>
				</Spinner>
			</div>
		);
	}

	if (error) {
		return <Alert variant="danger">Error al cargar los posts: {error}</Alert>;
	}

	return (
		<>
			<h1>Home Page</h1>
			<hr />
			{posts.map((post) => (
				<div key={post._id}>
					<h2>{post.titulo}</h2>
					<p className="text-muted small">
						Por: {post.autor ? post.autor.nombre : "Usuario desconocido"}
					</p>
					<p>{post.contenido}</p>
				</div>
			))}
		</>
	);
};

export default HomePage;
