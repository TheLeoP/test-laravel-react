import { Head, Link, usePage } from '@inertiajs/react';
import { Toaster } from './components/ui/sonner';

export function Layout({ children, title }: { children: React.ReactNode; title: string }) {
    const { url } = usePage();
    return (
        <div className="min-h-dvh w-full bg-blue-50">
            <Head title={title}></Head>

            <div className="space-x-5 bg-blue-800 py-1 ps-1 text-gray-400">
                <Link data-active={url === '/' ? true : undefined} className="hover:underline data-active:text-white" href="/">
                    Bienvenido
                </Link>
                <Link data-active={url.startsWith('/clients') ? true : undefined} className="hover:underline data-active:text-white" href="/clients">
                    Clientes
                </Link>
            </div>

            <hr className="text-white" />

            <h1 className="mb-1 bg-blue-800 py-2 text-center text-4xl text-white md:text-6xl">{title}</h1>

            <main>{children}</main>
            <Toaster />
        </div>
    );
}
