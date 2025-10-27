import { useState, useEffect } from "react";
import clienteAxios from "../helpers/clienteAxios";
import { Alert, Button, Spinner } from "react-bootstrap";
import useAuthStore from "../store/authStore";
import { Link } from "react-router-dom";

const HomePage = () => {
	const [posts, setPosts] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	const { userId, token, isAuthenticated } = useAuthStore();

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

	if (error) {
		return <Alert variant="danger">Error al cargar los posts: {error}</Alert>;
	}

	const handlerDelete = async (postId) => {
		if (!window.confirm("Estas seguro de que quieres borrar este post?")) {
			return;
		}
		try {
			await clienteAxios.delete(`/posts/${postId}`, {
				headers: { Authorization: `Bearer ${token}` },
			});
			setPosts((postsActuales) => postsActuales.filter((p) => p._id !== postId));
			alert("Post eliminado");
		} catch (error) {
			console.error("Error al borrar post:", error);
			alert(error.response?.data?.msg || "No se pudo borrar el post");
		}
	};

    if (loading) {
		return (
			<div className="text-center">
				<Spinner animation="border" role="status">
					<span className="visually-hidden">Cargando...</span>
				</Spinner>
			</div>
		);
	}

	return (
		<>
			<h1>Home Page</h1>
			<hr />
			{posts.map((post) => (
				<div key={post._id} className="mb-4 border p-3 rounded">
					<h2>{post.titulo}</h2>
					<p>{post.contenido}</p>
					<p className="text-muted small">
						Por: {post.autor ? post.autor.nombre : "Usuario desconocido"}
					</p>
					{isAuthenticated && post.autor?._id === userId && (
						<>
							<Button
								variant="danger"
								size="sm"
								onClick={() => handlerDelete(post._id)}
                                className="px-3 py-2"
							>
								Borrar
							</Button>
							<Button
								variant="warning"
								size="sm"
								as={Link}
                                to={`/edit-post/${post._id}`}
                                className="px-3 py-2 ms-3"
							>
								Editar
							</Button>
						</>
					)}
				</div>
			))}
		</>
	);
};

export default HomePage;
