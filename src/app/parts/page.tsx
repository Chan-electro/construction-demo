"use client";

import { useState } from "react";
import { parts } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { motion } from "framer-motion";
import { Search, LayoutGrid, List, CheckCircle2 } from "lucide-react";

export default function PartsCatalogClient() {
    const [view, setView] = useState<"grid" | "list">("grid");
    const [search, setSearch] = useState("");

    const filteredParts = parts.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

    return (
        <div className="min-h-screen bg-white pt-24 pb-12">
            <div className="container mx-auto px-6">

                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div>
                        <h1 className="text-4xl font-display font-black text-black uppercase mb-2">Original Parts</h1>
                        <p className="text-neutral-500">Genuine components for maximum durability.</p>
                    </div>
                    <div className="flex gap-4 items-center w-full md:w-auto">
                        <div className="relative flex-1 md:w-64">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                            <Input
                                placeholder="Search part ID..."
                                className="pl-10 bg-neutral-50 border-neutral-200 border"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                        <div className="flex bg-neutral-100 p-1 rounded-sm border border-neutral-200">
                            <Button
                                variant="ghost"
                                size="icon"
                                className={view === "grid" ? "bg-white shadow-sm text-black" : "text-gray-400"}
                                onClick={() => setView("grid")}
                            >
                                <LayoutGrid className="w-4 h-4" />
                            </Button>
                            <Button
                                variant="ghost"
                                size="icon"
                                className={view === "list" ? "bg-white shadow-sm text-black" : "text-gray-400"}
                                onClick={() => setView("list")}
                            >
                                <List className="w-4 h-4" />
                            </Button>
                        </div>
                    </div>
                </div>

                <motion.div
                    layout
                    className={view === "grid" ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" : "space-y-4"}
                >
                    {filteredParts.map((part) => (
                        <motion.div
                            key={part.id}
                            layout
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="group"
                        >
                            <Link href={`/parts/${part.id}`}>
                                {view === "grid" ? (
                                    // GRID CARD
                                    <Card className="bg-white border border-neutral-200 shadow-sm hover:shadow-lg transition-all duration-300 rounded-sm overflow-hidden h-full flex flex-col">
                                        <div className="aspect-square bg-neutral-50 p-6 flex items-center justify-center relative">
                                            <div className="w-20 h-20 rounded-full bg-neutral-200/50 flex items-center justify-center text-xs font-mono text-neutral-400">
                                                NO IMG
                                            </div>
                                            <div className="absolute top-2 right-2">
                                                <Badge variant="outline" className="text-[10px] uppercase font-bold border-primary text-primary bg-primary/10">OEM</Badge>
                                            </div>
                                        </div>
                                        <div className="p-5 flex-1 flex flex-col">
                                            <div className="text-xs text-neutral-400 font-mono mb-1">{part.id}</div>
                                            <h3 className="font-bold text-black text-lg mb-2 leading-tight group-hover:text-primary transition-colors">{part.name}</h3>
                                            <div className="mt-auto pt-4 border-t border-neutral-100 flex justify-between items-center">
                                                <span className="font-bold text-neutral-900">{part.price}</span>
                                                <Button size="sm" variant="ghost" className="h-8 text-primary hover:text-primary hover:bg-neutral-50">Details</Button>
                                            </div>
                                        </div>
                                    </Card>
                                ) : (
                                    // LIST CARD
                                    <Card className="flex flex-col md:flex-row items-center p-4 gap-6 hover:border-primary transition-colors group bg-white border-neutral-200">
                                        <div className="w-16 h-16 bg-neutral-100 rounded-sm flex-shrink-0" />
                                        <div className="flex-1 text-center md:text-left">
                                            <div className="text-xs text-neutral-400 font-mono mb-1">{part.id}</div>
                                            <h3 className="font-bold text-black text-lg group-hover:text-primary transition-colors">{part.name}</h3>
                                        </div>
                                        <div className="flex flex-col md:flex-row gap-4 md:gap-12 items-center w-full md:w-auto text-sm text-neutral-600">
                                            <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> In Stock</div>
                                            <span className="font-bold text-black text-lg">{part.price}</span>
                                            <Button className="w-full md:w-auto">View Part</Button>
                                        </div>
                                    </Card>
                                )}
                            </Link>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
}
