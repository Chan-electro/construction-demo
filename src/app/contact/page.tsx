import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { MapPin, Phone, Mail } from "lucide-react";
import WorldMap from "@/components/ui/world-map";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Contact Us | TitanX Earthmovers',
    description: 'Get in touch with our global team for sales, support, and inquiries.',
};

export default function ContactPage() {
    return (
        <div className="min-h-screen pt-24 pb-12 bg-neutral-50">
            <div className="container mx-auto px-6">

                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h1 className="text-5xl font-display font-black text-black mb-6 uppercase">Contact Us</h1>
                    <p className="text-neutral-500 text-lg">
                        Ready to upgrade your fleet? Our engineering consultants are standing by.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
                    {/* Info Card */}
                    <div className="space-y-8">
                        <Card className="p-8 border-none shadow-lg bg-white">
                            <h3 className="text-xl font-bold text-black mb-6">Global Headquarters</h3>
                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 bg-neutral-100 rounded-sm flex items-center justify-center shrink-0 text-primary">
                                        <MapPin className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <span className="block font-bold text-black">TitanX Earthmovers Pvt. Ltd.</span>
                                        <span className="text-neutral-500">
                                            1200 Industrial Blvd.<br />
                                            Steel City, PA 15001<br />
                                            United States
                                        </span>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-neutral-100 rounded-sm flex items-center justify-center shrink-0 text-primary">
                                        <Phone className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <span className="block font-bold text-black">24/7 Hotline</span>
                                        <span className="text-neutral-500">+1 (800) 555-TITAN</span>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-neutral-100 rounded-sm flex items-center justify-center shrink-0 text-primary">
                                        <Mail className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <span className="block font-bold text-black">Sales & Support</span>
                                        <span className="text-neutral-500">support@titanx.com</span>
                                    </div>
                                </div>
                            </div>
                        </Card>

                        {/* Map Section */}
                        <div className="overflow-hidden rounded-lg shadow-sm border border-neutral-200 bg-white p-1">
                            <WorldMap />
                        </div>
                    </div>

                    {/* Form */}
                    <Card className="p-8 border-none shadow-lg bg-white">
                        <h2 className="text-2xl font-display font-black text-black mb-6 uppercase">Send an Inquiry</h2>
                        <form className="space-y-6">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-neutral-500 uppercase">First Name</label>
                                    <Input placeholder="John" className="bg-neutral-50 border-neutral-200 focus:border-primary h-12" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-neutral-500 uppercase">Last Name</label>
                                    <Input placeholder="Doe" className="bg-neutral-50 border-neutral-200 focus:border-primary h-12" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-neutral-500 uppercase">Email Address</label>
                                <Input type="email" placeholder="john@company.com" className="bg-neutral-50 border-neutral-200 focus:border-primary h-12" />
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-neutral-500 uppercase">Company / Organization</label>
                                <Input placeholder="Acme Construction" className="bg-neutral-50 border-neutral-200 focus:border-primary h-12" />
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-neutral-500 uppercase">Message</label>
                                <Textarea placeholder="I'm interested in the TX-9000..." className="bg-neutral-50 border-neutral-200 focus:border-primary min-h-[150px]" />
                            </div>

                            <Button className="w-full h-12 bg-primary text-black font-bold uppercase tracking-wider hover:bg-primary/90">
                                Send Message
                            </Button>
                        </form>
                    </Card>
                </div>
            </div>
        </div>
    );
}
