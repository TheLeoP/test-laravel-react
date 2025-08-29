import { Layout } from '@/layout';
import { Client } from '@/types';
import { useForm } from '@inertiajs/react';
import { useState } from 'react';

export function ClientCard({ client }: { client: Client }) {
    const {
        data,
        setData,
        put,
        delete: destroy,
    } = useForm({
        name: client.name,
        email: client.email,
        phone: client.phone,
    });

    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                put(`/clients/${client.id}`);
            }}
            className="flex h-44 w-64 flex-col space-y-1 rounded-md bg-blue-200 p-4 hover:bg-blue-300"
        >
            <input
                name="name"
                className="rounded-sm bg-white p-1 text-xl"
                type="text"
                value={data.name}
                onChange={(e) => setData('name', e.target.value)}
            />
            <input
                name="email"
                className="rounded-sm bg-white p-1"
                type="text"
                value={data.email}
                onChange={(e) => setData('email', e.target.value)}
            />
            <input
                name="phone"
                className="rounded-sm bg-white p-1"
                type="text"
                value={data.phone}
                onChange={(e) => setData('phone', e.target.value)}
            />

            <div className="flex space-x-1">
                <button
                    className="w-1/2 rounded-sm bg-orange-100 p-1 not-disabled:cursor-pointer hover:bg-orange-200 active:bg-orange-300 disabled:border-gray-200 disabled:bg-gray-50 disabled:text-gray-500"
                    disabled={data.name === client.name && data.phone === client.phone && data.email === client.email}
                    type="submit"
                >
                    Guardar
                </button>
                <button
                    className="w-1/2 cursor-pointer rounded-sm bg-red-600 p-1 text-white hover:bg-red-700 active:bg-red-800"
                    type="button"
                    onClick={(e) => {
                        e.preventDefault();
                        destroy(`/clients/${client.id}`);
                    }}
                >
                    Borrar
                </button>
            </div>
        </form>
    );
}

export function NewClientCard({ onClick }: { onClick?: () => void }) {
    const { data, setData, post, reset } = useForm({
        name: '',
        email: '',
        phone: '',
    });

    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                post('/clients/');
                if (onClick) onClick();
            }}
            className="flex h-44 w-64 flex-col space-y-1 rounded-md bg-blue-200 p-4 hover:bg-blue-300"
        >
            <input
                name="name"
                className="rounded-sm bg-white p-1 text-xl"
                type="text"
                value={data.name}
                onChange={(e) => setData('name', e.target.value)}
            />
            <input
                name="email"
                className="rounded-sm bg-white p-1"
                type="text"
                value={data.email}
                onChange={(e) => setData('email', e.target.value)}
            />
            <input
                name="phone"
                className="rounded-sm bg-white p-1"
                type="text"
                value={data.phone}
                onChange={(e) => setData('phone', e.target.value)}
            />

            <div className="flex space-x-1">
                <button
                    className="w-1/2 rounded-sm bg-green-100 p-1 not-disabled:cursor-pointer hover:bg-green-200 active:bg-green-300 disabled:border-gray-200 disabled:bg-gray-50 disabled:text-gray-500"
                    disabled={data.name === '' && data.phone === '' && data.email === ''}
                    type="submit"
                >
                    Crear
                </button>
                <button
                    className="w-1/2 rounded-sm bg-orange-100 p-1 not-disabled:cursor-pointer hover:bg-orange-200 active:bg-orange-300 disabled:border-gray-200 disabled:bg-gray-50 disabled:text-gray-500"
                    type="button"
                    onClick={() => {
                        reset();
                        if (onClick) onClick();
                    }}
                >
                    Cancelar
                </button>
            </div>
        </form>
    );
}

export default function ClientsPage({ clients }: { clients: Client[] }) {
    const [isCreatingNew, setIsCreatingNew] = useState(false);

    return (
        <>
            <div className="mx-1 flex flex-wrap space-y-1 space-x-1">
                <div className="flex h-44 w-64 items-center justify-center space-y-1 rounded-md bg-blue-200 p-4">
                    {!isCreatingNew ? (
                        <button
                            className="size-20 cursor-pointer rounded-sm bg-green-200 p-2 text-xl font-bold hover:bg-green-300 active:bg-green-400"
                            onClick={() => setIsCreatingNew(true)}
                        >
                            +
                        </button>
                    ) : (
                        <NewClientCard onClick={() => setIsCreatingNew(false)} />
                    )}
                </div>
                {clients.map((c) => (
                    <ClientCard client={c} key={c.id} />
                ))}
            </div>
        </>
    );
}

ClientsPage.layout = (page: React.ReactNode) => <Layout children={page} title="Clientes" />;
