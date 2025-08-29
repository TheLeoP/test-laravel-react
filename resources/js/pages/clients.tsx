import { Layout } from '@/layout';
import { Client } from '@/types';
import { useForm, usePage } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';

export function ClientCard({ client, currentPage }: { client: Client; currentPage: number }) {
    const {
        data,
        setData,
        put,
        delete: destroy,
        reset,
        clearErrors,
        errors,
    } = useForm({
        name: client.name || '',
        email: client.email || '',
        phone: client.phone || '',
    });
    const nameInput = useRef<null | HTMLInputElement>(null);
    const emailInput = useRef<null | HTMLInputElement>(null);
    const phoneInput = useRef<null | HTMLInputElement>(null);

    useEffect(() => {
        if (errors.name) {
            nameInput.current?.setCustomValidity(errors.name);
        }
        if (errors.email) {
            emailInput.current?.setCustomValidity(errors.email);
        }
        if (errors.phone) {
            phoneInput.current?.setCustomValidity(errors.phone);
        }
    }, [errors]);

    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                toast.promise(
                    new Promise<void>((res, rej) => {
                        put(`/clients/${client.id}?page=${currentPage}`, {
                            preserveScroll: true,
                            onSuccess: () => res(),
                            onError: () => rej(),
                            onCancel: () => rej(),
                        });
                    }),
                    {
                        loading: 'Cargando...',
                        success: `El cliente ${data.name} ha sido actualizado.`,
                        error: `Ha ocurrido un error actualizando el cliente ${data.name}.`,
                    },
                );
            }}
            className="flex h-56 w-80 flex-col space-y-1 rounded-md bg-blue-200 p-4"
        >
            <label className="flex">
                <div className="w-1/4">Nombre</div>
                <input
                    ref={nameInput}
                    required
                    name="name"
                    className="w-3/4 rounded-sm border bg-white p-1 invalid:border-red-400 invalid:text-red-500 focus:outline"
                    type="text"
                    value={data.name}
                    onChange={(e) => {
                        setData('name', e.target.value);
                        nameInput.current?.setCustomValidity('');
                        clearErrors();
                    }}
                />
            </label>
            <div className="h-8 text-sm leading-none">{nameInput.current?.validationMessage || errors.name}</div>

            <label className="flex">
                <div className="w-1/4">Email</div>
                <input
                    ref={emailInput}
                    name="email"
                    className="w-3/4 rounded-sm border bg-white p-1 invalid:border-red-400 invalid:text-red-500 focus:outline"
                    type="email"
                    value={data.email}
                    onChange={(e) => {
                        setData('email', e.target.value);
                        emailInput.current?.setCustomValidity('');
                        clearErrors();
                    }}
                />
            </label>
            <div className="h-8 text-sm leading-none">{emailInput.current?.validationMessage || errors.email}</div>

            <label className="flex">
                <div className="w-1/4">Teléfono</div>
                <input
                    ref={phoneInput}
                    name="phone"
                    className="w-3/4 rounded-sm border bg-white p-1 invalid:border-red-400 invalid:text-red-500 focus:outline"
                    type="text"
                    value={data.phone}
                    onChange={(e) => {
                        setData('phone', e.target.value);
                        phoneInput.current?.setCustomValidity('');
                        clearErrors();
                    }}
                />
            </label>
            <div className="h-8 text-sm leading-none">{phoneInput.current?.validationMessage || errors.phone}</div>

            <div className="flex space-x-1">
                <button
                    className="w-1/3 rounded-sm bg-orange-100 p-1 not-disabled:cursor-pointer hover:bg-orange-200 active:bg-orange-300 disabled:cursor-not-allowed disabled:border-gray-200 disabled:bg-gray-50 disabled:text-gray-500"
                    disabled={
                        !!phoneInput.current?.validationMessage ||
                        !!emailInput.current?.validationMessage ||
                        !!nameInput.current?.validationMessage ||
                        (data.name === client.name && data.phone === client.phone && data.email === client.email)
                    }
                    type="submit"
                >
                    Guardar
                </button>
                <button
                    className="w-1/3 rounded-sm bg-orange-100 p-1 not-disabled:cursor-pointer hover:bg-orange-200 active:bg-orange-300 disabled:cursor-not-allowed disabled:border-gray-200 disabled:bg-gray-50 disabled:text-gray-500"
                    type="button"
                    onClick={() => {
                        reset();
                        clearErrors();
                        nameInput.current?.setCustomValidity('');
                        emailInput.current?.setCustomValidity('');
                        phoneInput.current?.setCustomValidity('');
                    }}
                >
                    Cancelar
                </button>
                <button
                    className="w-1/3 cursor-pointer rounded-sm bg-red-600 p-1 text-white hover:bg-red-700 active:bg-red-800"
                    type="button"
                    onClick={(e) => {
                        e.preventDefault();

                        toast.promise(
                            new Promise<void>((res, rej) => {
                                destroy(`/clients/${client.id}`, {
                                    preserveScroll: true,
                                    onSuccess: () => res(),
                                    onError: () => rej(),
                                    onCancel: () => rej(),
                                });
                            }),
                            {
                                loading: 'Cargando...',
                                success: `El cliente ${data.name} ha sido eliminado.`,
                                error: `Ha ocurrido un error eliminando el cliente ${data.name}.`,
                            },
                        );
                    }}
                >
                    Borrar
                </button>
            </div>
        </form>
    );
}

export function NewClientCard({ onSuccess, currentPage }: { onSuccess?: () => void; currentPage: number }) {
    const { data, setData, post, reset } = useForm({
        name: '',
        email: '',
        phone: '',
    });
    const { errors } = usePage().props;
    const nameInput = useRef<null | HTMLInputElement>(null);
    const emailInput = useRef<null | HTMLInputElement>(null);
    const phoneInput = useRef<null | HTMLInputElement>(null);

    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                toast.promise(
                    new Promise<void>((res, rej) => {
                        post(`/clients?page=${currentPage}`, {
                            errorBag: 'create',
                            preserveScroll: true,
                            onSuccess: () => {
                                if (onSuccess) onSuccess();
                                res();
                            },
                            onError: () => rej(),
                            onCancel: () => rej(),
                        });
                    }),
                    {
                        loading: 'Cargando...',
                        success: `El cliente ${data.name} ha sido creado.`,
                        error: `Ha ocurrido un error creando el cliente ${data.name}.`,
                    },
                );
            }}
            className="flex h-56 w-80 flex-col space-y-1 rounded-md bg-blue-200 p-4"
        >
            <label className="flex">
                <div className="w-1/4">Nombre</div>
                <input
                    ref={nameInput}
                    required
                    name="name"
                    className="w-3/4 rounded-sm border bg-white p-1 invalid:border-red-400 invalid:text-red-500 focus:outline"
                    type="text"
                    value={data.name}
                    onChange={(e) => setData('name', e.target.value)}
                />
            </label>
            <div className="h-8 text-sm leading-none">{errors?.create?.name ?? nameInput.current?.validationMessage ?? ''}</div>

            <label className="flex">
                <div className="w-1/4">Email</div>
                <input
                    ref={emailInput}
                    name="email"
                    className="w-3/4 rounded-sm border bg-white p-1 invalid:border-red-400 invalid:text-red-500 focus:outline"
                    type="email"
                    value={data.email}
                    onChange={(e) => setData('email', e.target.value)}
                />
            </label>
            <div className="h-8 text-sm leading-none">{errors?.create?.email ?? emailInput.current?.validationMessage ?? ''}</div>

            <label className="flex">
                <div className="w-1/4">Teléfono</div>
                <input
                    ref={phoneInput}
                    name="phone"
                    className="w-3/4 rounded-sm border bg-white p-1 invalid:border-red-400 invalid:text-red-500 focus:outline"
                    type="text"
                    value={data.phone}
                    onChange={(e) => setData('phone', e.target.value)}
                />
            </label>
            <div className="h-8 text-sm leading-none">{errors?.create?.phone ?? phoneInput.current?.validationMessage ?? ''}</div>

            <div className="flex space-x-1">
                <button
                    className="w-1/2 rounded-sm bg-green-100 p-1 not-disabled:cursor-pointer hover:bg-green-200 active:bg-green-300 disabled:cursor-not-allowed disabled:border-gray-200 disabled:bg-gray-50 disabled:text-gray-500"
                    disabled={
                        !!phoneInput.current?.validationMessage ||
                        !!emailInput.current?.validationMessage ||
                        !!nameInput.current?.validationMessage ||
                        (data.name === '' && data.phone === '' && data.email === '')
                    }
                    type="submit"
                >
                    Crear
                </button>
                <button
                    className="w-1/2 rounded-sm bg-orange-100 p-1 not-disabled:cursor-pointer hover:bg-orange-200 active:bg-orange-300 disabled:cursor-not-allowed disabled:border-gray-200 disabled:bg-gray-50 disabled:text-gray-500"
                    type="button"
                    onClick={() => {
                        reset();
                        if (onSuccess) onSuccess();
                    }}
                >
                    Cancelar
                </button>
            </div>
        </form>
    );
}

export default function ClientsPage({
    clientsPaginated,
}: {
    clientsPaginated: {
        current_page: number;
        data: Client[];
        first_page_url: string;
        last_page_url: string;
        prev_page_url: string | null;
        first_page: number;
        last_page: number;
        path: string;
        per_page: number;
        from: number;
        to: number;
        total: number;
        links: {
            active: boolean;
            label: string;
            page: string | null;
            url: string | null;
        }[];
    };
}) {
    const [isCreatingNew, setIsCreatingNew] = useState(false);
    const [query, setQuery] = useState('');
    const queryRegex = new RegExp(query.replaceAll(' ', '.*'), 'i');
    const clients = clientsPaginated.data;

    return (
        <>
            <div className="flex flex-col justify-center">
                <label className="mx-5 my-2 flex">
                    Buscar
                    <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} className="ms-2 w-full bg-white" />
                </label>
                <div className="text-center">
                    Resultados [{clientsPaginated.from} - {clientsPaginated.to}] / {clientsPaginated.total}
                </div>
            </div>
            <div className="mx-1 flex flex-wrap justify-center space-y-1 space-x-1">
                {!isCreatingNew ? (
                    <div className="flex h-56 w-80 items-center justify-center space-y-1 rounded-md bg-blue-200 p-4">
                        <button
                            className="size-20 cursor-pointer rounded-sm bg-green-200 p-2 text-xl font-bold hover:bg-green-300 active:bg-green-400"
                            onClick={() => setIsCreatingNew(true)}
                        >
                            +
                        </button>
                    </div>
                ) : (
                    <NewClientCard onSuccess={() => setIsCreatingNew(false)} currentPage={clientsPaginated.current_page} />
                )}
                {clients.length ? (
                    clients
                        .filter((c) => {
                            return queryRegex.test(c.name) || queryRegex.test(c.email) || queryRegex.test(c.phone);
                        })
                        .map((c) => <ClientCard client={c} key={c.id} currentPage={clientsPaginated.current_page} />)
                ) : (
                    <div className="flex h-56 w-80 items-center justify-center space-y-1 rounded-md bg-blue-200 p-4">
                        <p>
                            Actualmente, no hay ningún cliente registrado. Puede registrar nuevos clientes con el botón{' '}
                            <span className="bg-green-200">"+"</span> en esta página.
                        </p>
                    </div>
                )}
            </div>
            <div className="flex justify-center space-x-1 bg-blue-800 text-xl text-gray-400">
                {clientsPaginated.links
                    .filter((link) => link.url)
                    .map((link, i) => (
                        <a
                            key={i}
                            data-active={link.active ? true : undefined}
                            className="hover:underline data-active:text-white"
                            href={link.url as string}
                            dangerouslySetInnerHTML={{ __html: link.label }}
                        ></a>
                    ))}
            </div>
        </>
    );
}

ClientsPage.layout = (page: React.ReactNode) => <Layout children={page} title="Clientes" />;
