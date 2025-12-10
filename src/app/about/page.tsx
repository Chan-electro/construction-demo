import { Badge } from "@/components/ui/badge";
import { Users, Hammer, Globe, Trophy } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'About Us | TitanX Earthmovers',
    description: 'Building the future of heavy industry since 1986. Learn about our history and mission.',
};

export default function AboutPage() {
    return (
        <div className="bg-white min-h-screen">
            {/* Hero */}
            <section className="relative h-[60vh] flex items-center justify-center overflow-hidden pt-20">
                <img src="/images/factory-floor.png" alt="TitanX Factory" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-white/80" />
                <div className="relative z-10 text-center max-w-4xl px-4">
                    <Badge variant="outline" className="mb-4 text-black border-black font-bold uppercase tracking-widest bg-white/50 backdrop-blur-sm">Since 1986</Badge>
                    <h1 className="text-5xl md:text-7xl font-display font-black text-black uppercase mb-6 drop-shadow-sm">Building The Future</h1>
                    <p className="text-xl md:text-2xl text-neutral-600 font-medium">
                        From a small workshop in Stuttgart to a global powerhouse in heavy machinery.
                    </p>
                </div>
            </section>

            {/* Stats */}
            <section className="py-20 border-b border-neutral-100 bg-neutral-50">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { label: "Machines Deployed", value: "50k+", icon: Hammer },
                            { label: "Global Dealers", value: "150+", icon: Globe },
                            { label: "Engineering Patents", value: "200+", icon: Users },
                            { label: "Industry Awards", value: "35", icon: Trophy },
                        ].map((stat, i) => (
                            <div key={i} className="text-center">
                                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                                    <stat.icon className="w-6 h-6" />
                                </div>
                                <div className="text-4xl font-display font-black text-black mb-1">{stat.value}</div>
                                <div className="text-sm font-bold text-neutral-500 uppercase tracking-wide">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section className="py-24">
                <div className="container mx-auto px-6 max-w-4xl">
                    <h2 className="text-4xl font-display font-black text-black uppercase text-center mb-16">Our Journey</h2>

                    <div className="space-y-12 relative border-l-2 border-neutral-200 pl-8 ml-4 md:ml-0">
                        {[
                            { year: "1986", title: "The Foundation", desc: "TitanX is founded with a single mission: to build the most reliable hydraulic systems in Europe." },
                            { year: "1995", title: "Global Expansion", desc: "We opened our first overseas manufacturing plant in Pennsylvania, USA." },
                            { year: "2010", title: "The Hybrid Era", desc: "Launch of the EcoPower engine series, setting new standards for fuel efficiency." },
                            { year: "2024", title: "Autonomous Mining", desc: "Introduction of the TX-9000 Autonomous Series, revolutionizing safety in mining." },
                        ].map((item, i) => (
                            <div key={i} className="relative">
                                <div className="absolute -left-[41px] top-0 w-5 h-5 rounded-full bg-primary border-4 border-white shadow-sm" />
                                <span className="text-sm font-bold text-primary mb-2 block">{item.year}</span>
                                <h3 className="text-2xl font-bold text-black mb-2">{item.title}</h3>
                                <p className="text-neutral-500 leading-relaxed text-lg">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
