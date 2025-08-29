import { Client } from '@/types';
import { Head } from '@inertiajs/react';
import { ClientCard } from './clients';

export default function ClientPage({ client }: { client: Client }) {
    return (
        <>
            <Head title="Home"></Head>
            <h1 className="text-center text-6xl">Cliente</h1>

            <div className="flex w-full flex-col items-center">
                <ClientCard client={client} />
            </div>
        </>
    );
}
