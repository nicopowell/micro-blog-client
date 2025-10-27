import { useState } from "react";
import { Alert, Button, Form } from "react-bootstrap";
import clienteAxios from "../helpers/clienteAxios";
import { useNavigate } from "react-router-dom";
import useAuthStore from "../store/authStore";

const FormComponent = ({ idPage }) => {
	const navigate = useNavigate();
	const [formData, setFormData] = useState({});
	const [errors, setErrors] = useState({});

    const login = useAuthStore((state) => state.login)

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

		const { nombre, email, password } = formData;
		const newErrors = {};

		if (idPage !== "login") {
			if (!nombre) {
				newErrors.nombre = "El nombre es obligatorio";
			} else if (nombre.length < 3) {
				newErrors.nombre = "El nombre debe tener al menos 3 caracteres";
			} else if (nombre.length > 50) {
				newErrors.nombre = "El nombre no puede exceder los 50 caracteres";
			}
		}

		const emailRegex =
			/^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/;
		if (!email) {
			newErrors.email = "El email es obligatorio";
		} else if (!emailRegex.test(email)) {
			newErrors.email = "Ingrese un correo valido";
		}

		// Password
		if (!password) {
			newErrors.password = "La contraseña es obligatoria";
		} else if (password.length < 8) {
			newErrors.password = "La contraseña debe tener al menos 8 caracteres";
		} else if (password.length > 100) {
			newErrors.password = "La contraseña no puede exceder los 100 caracteres";
		}

		if (Object.keys(newErrors).length > 0) {
			setErrors(newErrors);
			return;
		}

		try {
			if (idPage === "login") {
				const result = await clienteAxios.post("/usuarios/login", { email, password });
				const token = result.data.token;

				login(token)

				navigate("/");
			} else {
				await clienteAxios.post("/usuarios/register", formData);
				navigate("/login");
			}
		} catch (apiError) {
			const apiMsg = apiError.response?.data?.msg || "Error al registrar usuario";
			if (apiMsg.includes("email ya se encuentra registrado")) {
				setErrors({ email: apiMsg });
			} else if (apiError.response?.data?.errors) {
				const apiValidationErrors = {};
				apiError.response.data.errors.forEach((err) => {
					if (err.param) apiValidationErrors[err.param] = err.msg;
					else apiValidationErrors.form = err;
				});
				setErrors(apiValidationErrors);
			} else {
				setErrors({ form: apiMsg });
			}
			console.error(apiError);
		}
	};

	return (
		<Form onSubmit={handlerSubmit} className="d-flex flex-column gap-3">
			{idPage !== "login" && (
				<Form.Group>
					<Form.Label>Nombre de usuario</Form.Label>
					<Form.Control
						type="text"
						placeholder="Ingrese su nombre de usuario"
						name="nombre"
						onChange={handlerChange}
						isInvalid={!!errors.nombre}
					/>
					<Form.Control.Feedback type="invalid">{errors.nombre}</Form.Control.Feedback>
				</Form.Group>
			)}

			<Form.Group>
				<Form.Label>Email</Form.Label>
				<Form.Control
					type="email"
					placeholder="Ingrese su direccion de email"
					name="email"
					onChange={handlerChange}
					isInvalid={!!errors.email}
				/>
				<Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
			</Form.Group>
			<Form.Group>
				<Form.Label>Contraseña</Form.Label>
				<Form.Control
					type="password"
					placeholder="Ingrese su contraseña"
					name="password"
					onChange={handlerChange}
					isInvalid={!!errors.password}
				/>
				{!errors.password && <Form.Text muted>Debe tener al menos 8 caracteres.</Form.Text>}
				<Form.Control.Feedback type="invalid">{errors.password}</Form.Control.Feedback>
			</Form.Group>
            {errors.form && (
                <Alert variant="danger" className="mt-2"> 
                    {errors.form}
                </Alert>
            )}
			<Button variant="primary" type="submit" className="py-2 mt-3">
				{idPage == "login" ? "Iniciar sesion" : "Registrarse"}
			</Button>
		</Form>
	);
};

export default FormComponent;
