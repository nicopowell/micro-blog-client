import { useEffect, useState } from "react";
import { Alert, Button, Form, Spinner } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import clienteAxios from "../helpers/clienteAxios";
import useAuthStore from "../store/authStore";

const EditPostPage = () => {
	const { idPost } = useParams();
	const { token } = useAuthStore();
	const navigate = useNavigate();
	const [formData, setFormData] = useState({ titulo: "", contenido: "" });
	const [errors, setErrors] = useState({});
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	const obtenerPostPorId = async () => {
		try {
			const result = await clienteAxios.get(`/posts/${idPost}`);
			setFormData(result.data);
		} catch (error) {
			setError(error.message);
		} finally {
			setLoading(false);
		}
	};

    useEffect(() => {
        obtenerPostPorId();
    }, []);

	const handlerChange = (e) => {
		setFormData({ ...formData, [e.target.name]: e.target.value });
		if (errors[e.target.name]) {
			setErrors((prevErrors) => ({
				...prevErrors,
				[e.target.name]: null,
			}));
		}
	};

	const handlerSubmit = async (e) => {
		e.preventDefault();
		setErrors({});

		const { titulo, contenido } = formData;
		const newErrors = {};

		// Titulo
		if (!titulo) {
			newErrors.titulo = "El titulo es obligatorio";
		} else if (titulo.length < 3) {
			newErrors.titulo = "El titulo debe tener al menos 3 caracteres";
		} else if (titulo.length > 75) {
			newErrors.titulo = "El titulo no puede exceder los 75 caracteres";
		}

		if (!contenido) {
			newErrors.contenido = "El contenido es obligatorio";
		} else if (contenido.length < 3) {
			newErrors.contenido = "El contenido debe tener al menos 3 caracteres";
		} else if (contenido.length > 500) {
			newErrors.contenido = "El contenido no puede exceder los 500 caracteres";
		}

		if (Object.keys(newErrors).length > 0) {
			setErrors(newErrors);
			return;
		}

		try {
			await clienteAxios.put(`/posts/${idPost}`, formData, {
				headers: { Authorization: `Bearer ${token}` },
			});
			alert("Post editado");
			navigate("/");
		} catch (apiError) {
			const apiMsg = apiError.response?.data?.msg || "Error al editar el post";
			setErrors({ form: apiMsg });
			console.error(apiError);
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

	if (error) {
		return (
			<div className="text-center">
				<Alert>Error al cargar los datos del post</Alert>
			</div>
		);
	}

	return (
		<div>
            <h1>Editar Post</h1>
            <hr />
			<Form onSubmit={handlerSubmit} className="d-flex flex-column gap-3">
				<Form.Group>
					<Form.Label>Titulo</Form.Label>
					<Form.Control
						type="text"
						placeholder="Ingrese el titulo del post"
						name="titulo"
						onChange={handlerChange}
						isInvalid={!!errors.titulo}
						value={formData.titulo}
					/>
					<Form.Control.Feedback type="invalid">{errors.titulo}</Form.Control.Feedback>
				</Form.Group>
				<Form.Group>
					<Form.Label>Contenido</Form.Label>
					<Form.Control
						as="textarea"
						type="text"
						placeholder="Ingrese el contenido del post"
						name="contenido"
						onChange={handlerChange}
						isInvalid={!!errors.contenido}
						value={formData.contenido}
					/>
					<Form.Control.Feedback type="invalid">{errors.contenido}</Form.Control.Feedback>
				</Form.Group>
				{errors.form && (
					<Alert variant="danger" className="mt-2">
						{errors.form}
					</Alert>
				)}
				<Button variant="primary" type="submit" className="py-2 mt-3">
					Guardar cambios
				</Button>
			</Form>
		</div>
	);
};

export default EditPostPage;
