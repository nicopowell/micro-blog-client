import { useState, useEffect } from "react";
import clienteAxios from "../helpers/clienteAxios";

const HomePage = () => {
	const [posts, setPosts] = useState([]);

	const obtenerPosts = async () => {
		try {
			const result = await clienteAxios.get("/posts");
			setPosts(result.data.posts);
		} catch (error) {
			console.error("Error al obtener posts: ", error);
		}
	};

	useEffect(() => {
		obtenerPosts();
	}, []);

	return (
		<>
			<h1>Home Page</h1>
			<hr />
			{posts.map((post) => (
				<div key={post._id}>
					<h2>{post.titulo}</h2>
					<p>{post.contenido}</p>
				</div>
			))}
		</>
	);
};

export default HomePage;
