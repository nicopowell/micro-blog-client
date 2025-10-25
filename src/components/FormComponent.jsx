import { useState } from "react";
import { Button, Form } from "react-bootstrap";

const FormComponent = () => {
	const [formData, setFormData] = useState({});

    const handlerData = (e) => {
        setFormData({...formData, [e.target.name]: e.target.value})
    }

    const handlerSubmit = (e) => {
        e.preventDefault();

        console.log(formData)
    }

	return (
		<Form onSubmit={handlerSubmit} className="d-flex flex-column gap-3">
			<Form.Group>
				<Form.Label>Nombre de usuario</Form.Label>
				<Form.Control
					type="text"
					placeholder="Ingrese su nombre de usuario"
					name="nombre"
                    onChange={handlerData}
				/>
			</Form.Group>
			<Form.Group>
				<Form.Label>Email</Form.Label>
				<Form.Control
					type="email"
					placeholder="Ingrese su direccion de email"
					name="email"
                    onChange={handlerData}
				/>
			</Form.Group>
            <Form.Group>
				<Form.Label>Contraseña</Form.Label>
				<Form.Control
					type="password"
					placeholder="Ingrese su contraseña"
					name="password"
                    onChange={handlerData}
				/>
			</Form.Group>
            <Button variant="primary" type="submit" className="py-2 mt-3">Registrarse</Button>
		</Form>
	);
};

export default FormComponent;
