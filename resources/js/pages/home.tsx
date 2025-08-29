import { Layout } from '@/layout';

export default function Welcome() {
    return (
        <>
            <div className="mx-2 mt-8 text-xl">
                Bienvenidos.
                <br />
                <br />
                Soy Luis y esta es mi aplicación para la prueba técnica de Laravel + React.
                <br />
                <br />
                Espero sea de su agrado.
                <br />
                <br />
                Para visitar el CRUD de "Clientes", se debe de clicar el enlace "Clientes" en la barra de navegación, en la parte superior de la
                pantalla.
            </div>
        </>
    );
}
Welcome.layout = (page: React.ReactNode) => <Layout children={page} title="Ejercicio - Laravel + React" />;
