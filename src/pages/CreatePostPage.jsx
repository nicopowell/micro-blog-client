import { useState } from "react";
import { Form, Button, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import clienteAxios from "../helpers/clienteAxios";
import useAuthStore from "../store/authStore";

const CreatePostPage = () => {
	const { token } = useAuthStore();
	const navigate = useNavigate();

	const [formData, setFormData] = useState({ titulo: "", contenido: "" });
	const [errors, setErrors] = useState({});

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
			await clienteAxios.post("/posts", formData, {
				headers: { Authorization: `Bearer ${token}` },
			});
			alert("Post creado");
			navigate("/");
		} catch (apiError) {
			const apiMsg = apiError.response?.data?.msg || "Error al crear el post";
			setErrors({ form: apiMsg });
			console.error(apiError);
		}
	};

	return (
		<div>
			<h1>Crear post</h1>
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
					/>
					<Form.Control.Feedback type="invalid">{errors.contenido}</Form.Control.Feedback>
				</Form.Group>
				{errors.form && (
					<Alert variant="danger" className="mt-2">
						{errors.form}
					</Alert>
				)}
				<Button variant="primary" type="submit" className="py-2 mt-3">
					Crear post
				</Button>
			</Form>
		</div>
	);
};

export default CreatePostPage;
