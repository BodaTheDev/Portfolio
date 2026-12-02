'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, Target, Cpu } from 'lucide-react';
import { WeightHover } from './WeightHover';
import { SpecPull } from './KineticIcons';
import dynamic from 'next/dynamic';

const Drawer = dynamic(() => import('./Drawer').then(mod => mod.Drawer), {
    ssr: false
});

const ResumeView = dynamic(() => import('./ResumeView').then(mod => mod.ResumeView), {
    ssr: false,
    loading: () => <div className="h-screen bg-black animate-pulse" />
});

const coreSteps = [
    {
        num: "01",
        title: "TECHNICAL DELIVERY",
        sub: "Bridging Vision & Execution",
        copy: "Earlier in my career I worked as a technical project manager between stakeholders and engineering teams. I translate business requirements into architectural plans and technical roadmaps, and I keep delivery aligned with your goals."
    },
    {
        num: "02",
        title: "SYSTEM ARCHITECTURE",
        sub: "Backend Core Engines",
        copy: "I design and build the backend engines that power your application. Specializing in modular NestJS and Express ecosystems, I build secure, event-driven backends for high concurrency and complex transactional logic."
    },
    {
        num: "03",
        title: "PERFORMANCE AND SECURITY AUDITS",
        sub: "Performance & Efficiency",
        copy: "I specialize in auditing legacy infrastructures to eliminate performance bottlenecks, patch security vulnerabilities, and optimize query pathways. I replace fragile third-party dependencies with self-hosted alternatives."
    }
];

const pillars = [
    {
        title: "FINANCIAL PRECISION",
        description: "Transactional and ledger-based systems built on strict ACID transactions and double-entry bookkeeping, using database-level locks to prevent race conditions and keep balances consistent.",
        icon: Shield
    },
    {
        title: "HIGH-FREQUENCY SCALE",
        description: "Built for real-time tracking at scale using Redis, MQTT brokers, and asynchronous event-driven architectures.",
        icon: Zap
    },
    {
        title: "DEFENSE IN DEPTH",
        description: "Security applied at each layer: JWT-based role isolation (RBAC), input schema validation, and secrets management.",
        icon: Target
    },
    {
        title: "SOVEREIGN INFRASTRUCTURE",
        description: "Drastically reducing reliance on expensive third-party platforms. I build containerized, self-hosted environments with Docker and Nginx instead of relying on expensive third-party platforms, keeping control of the infrastructure.",
        icon: Cpu
    }
];

const Capabilities = () => {
    const [isResumeOpen, setIsResumeOpen] = useState(false);

    return (
        <section id="capabilities" className="py-24 px-6 border-t border-border-muted bg-black relative overflow-hidden">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

                {/* Left Column: Core Identity Hierarchy */}
                <div className="space-y-16">
                    <div>
                        <h2 className="text-sm font-mono text-brand-orange tracking-[0.3em] mb-12 uppercase">
                            // Core Capabilities
                        </h2>

                        <div className="space-y-12">
                            {coreSteps.map((step, i) => (
                                <div key={i} className="group relative">
                                    <div className="flex items-start gap-6">
                                        <span className="text-3xl font-mono text-[#6A6A6A] group-hover:text-brand-orange transition-colors pt-1">
                                            {step.num}
                                        </span>
                                        <div className="space-y-3">
                                            <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-text-header">
                                                {step.title}
                                            </h3>
                                            <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-brand-orange/80">
                                                [ {step.sub} ]
                                            </p>
                                            <p className="text-text-body text-sm leading-relaxed max-w-lg opacity-70 group-hover:opacity-100 transition-opacity">
                                                {step.copy}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Primary Specification Action (Pure Kinetic Frame) */}
                        <div className="mt-16 pt-8 border-t border-border-muted/30">
                            <p className="text-[10px] font-mono text-text-body uppercase tracking-[0.2em] mb-6">
                                [ Manual Data Extraction ]
                            </p>

                            {/* The Targeting Reticle Container - Removed pl-5 padding */}
                            <div className="relative inline-flex p-2 group/reticle cursor-pointer">

                                {/* 4 Surgical Corner Brackets (Top-left grows to cover button) */}
                                <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-brand-orange/40 transition-all duration-300 group-hover/reticle:border-brand-orange group-hover/reticle:w-full group-hover/reticle:h-full group-hover/reticle:opacity-10 z-0" />
                                <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-brand-orange/40 transition-colors duration-300 group-hover/reticle:border-brand-orange z-0" />
                                <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-brand-orange/40 transition-colors duration-300 group-hover/reticle:border-brand-orange z-0" />
                                <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-brand-orange/40 transition-colors duration-300 group-hover/reticle:border-brand-orange z-0" />

                                {/* Inner Command Block - High Contrast */}
                                <div className="relative z-10 bg-black border border-border-muted">
                                    <WeightHover
                                        label="VIEW FULL SPECIFICATION"
                                        onClick={() => setIsResumeOpen(true)}
                                        icon={<SpecPull />}
                                        className="text-white hover:text-brand-orange hover:bg-brand-orange/5 transition-all uppercase text-[11px] tracking-[0.3em] px-8 py-5 group"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="p-8 bg-surface border border-border-muted relative hidden md:block">
                        <div className="absolute top-0 right-0 p-2 font-mono text-[10px] text-border-muted">STRICT_AUTH_v2</div>
                        <p className="text-text-body leading-relaxed italic text-sm">
                            "I don't just write code; I design backend systems for real-world load and financial complexity."
                        </p>
                    </div>
                </div>

                {/* Right Column: Methodology Grid */}
                <div className="relative">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {pillars.map((pillar, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0.5, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.1 }}
                                transition={{ delay: index * 0.1 }}
                                className="p-8 bg-surface border border-border-muted hover:border-brand-orange/50 transition-all duration-500 group relative overflow-hidden"
                            >
                                {/* Decorative BG Number */}
                                <span className="absolute -right-2 -bottom-4 text-7xl font-black text-white/[0.02] pointer-events-none select-none">
                                    0{index + 1}
                                </span>

                                <pillar.icon className="w-6 h-6 text-brand-orange mb-6 group-hover:scale-110 transition-transform" />
                                <h4 className="text-sm font-bold mb-4 text-text-header group-hover:text-brand-orange transition-colors uppercase tracking-widest leading-tight">
                                    {pillar.title}
                                </h4>
                                <p className="text-[13px] text-text-body leading-relaxed font-medium">
                                    {pillar.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>

                    {/* Visual Vertical line decoration */}
                    <div className="absolute -left-12 top-0 bottom-0 w-px bg-border-muted/30 hidden lg:block" />
                </div>
            </div>

            {/* Side Drawer for Resume - File Name Updated */}
            <Drawer
                isOpen={isResumeOpen}
                onClose={() => setIsResumeOpen(false)}
                title="AlMeshwady_Resume.PDF"
                downloadUrl="/documents/abdelrahman_al-meshwady_resume.pdf"
            >
                <ResumeView />
            </Drawer>
        </section>
    );
};

export default Capabilities;
