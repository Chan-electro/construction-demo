import MachineryCatalogClient from "@/components/sections/machinery-catalog-client";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Machinery Catalog | TitanX Earthmovers',
    description: 'Explore our range of heavy-duty excavators, loaders, and hydraulic drills.',
};

export default function MachineryCatalog() {
    return (
        <div className="min-h-screen pt-24 pb-12 bg-background">
            <div className="container mx-auto px-4">
                <h1 className="text-5xl font-display font-black text-white mb-8 uppercase">Machinery Catalog</h1>
                <MachineryCatalogClient />
            </div>
        </div>
    );
}
