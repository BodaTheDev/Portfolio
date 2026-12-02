'use client';

import { ProjectLabCard } from './ProjectLabCard';
import { GlitchText } from './GlitchText';
import { useState } from 'react';
import dynamic from 'next/dynamic';

const Drawer = dynamic(() => import('./Drawer').then(mod => mod.Drawer), {
    ssr: false
});

const ProjectSpecs = dynamic(() => import('./ProjectSpecs').then(mod => mod.ProjectSpecs), {
    ssr: false,
    loading: () => <div className="h-screen bg-black animate-pulse" />
});

const CASE_STUDIES = "https://github.com/BodaTheDev/case-studies/tree/main";

const projectLogs = [
    {
        category: "MARKETPLACE / SPLIT PAYMENTS",
        title: "THEQA_ENGINE",
        caseStudy: `${CASE_STUDIES}/theqa`,
        description: "Designed and built the backend of a rental marketplace. Tenants negotiate lease terms through copy-on-write drafts without touching the public listing, and rent is paid through marketplace split payments recorded in an immutable ledger.",
        metrics: [
            { label: "ISOLATION", value: "Copy-on-Write Contracts" },
            { label: "PAYMENTS", value: "Split Payments + Ledger" },
            { label: "STACK", value: "Node.js / Express / MongoDB / Redis" }
        ],
        diagram: `graph TD
    A[Tenant starts negotiation] --> B[Copy default terms to draft]
    B --> C{Turn-based state machine}
    C -- counter / accept / reject --> C
    C -- accepted --> D[Split charge]
    D --> E[Ledger: initiated]
    E --> F[Provider webhook]
    F --> G[Verify charge with provider]
    G --> H[Ledger dedupe]
    H --> I[Activate contract, mark rented]`,
        specs: `> **Employer project.** Source code and real data are private. This page summarizes the design decisions. The full write-up is in the case study.

**Role:** Sole backend engineer. Code is private, case study available. [Read case study](${CASE_STUDIES}/theqa)

#### Engineering Trade-Offs
| Engineering Vector | Option Selected | Alternative Rejected | Core Trade-Off Rationale |
| :--- | :--- | :--- | :--- |
| **Contract Terms** | Copy-on-write draft per tenant | Editing the property record | One tenant's offer never changes what other visitors see. |
| **Payments** | Marketplace split payments | Internal wallet | No custody of customer funds, automatic payouts. |
| **Webhook Handling** | Verify the charge with the provider and dedupe in the ledger | Trusting the webhook alone | Spoofed or repeated notifications cannot activate a lease. |

#### Generic Illustration: Negotiation Drafts
\`\`\`typescript
// Copies the property's default terms into a new DRAFT contract.
// A partial unique index allows one open negotiation per tenant per property.
async function startNegotiation(propertyId: string, tenantId: string) {
  const property = await Property.findById(propertyId);
  return Contract.create({
    property: propertyId,
    tenant: tenantId,
    status: 'DRAFT',
    terms: { ...property.defaultTerms },
  });
}

ContractSchema.index(
  { property: 1, tenant: 1 },
  { unique: true, partialFilterExpression: { status: 'DRAFT' } }
);
\`\`\``
    },
    {
        category: "REAL-TIME / TRANSIT AND PAYMENTS",
        title: "WECARE_CORE",
        caseStudy: `${CASE_STUDIES}/wecare`,
        description: "Built the backend of a multi-school platform: real-time vehicle tracking over MQTT and WebSockets, NFC canteen wallets with transactional integrity, live onboard video, and strict data isolation between schools. Self-hosted the media engine and broker instead of paying for managed services (projected ~95% lower cost than managed-service pricing).",
        metrics: [
            { label: "COST (PROJECTED)", value: "~95% vs Managed Services" },
            { label: "PROTOCOL", value: "MQTT / WebSockets" },
            { label: "STACK", value: "NestJS / MongoDB / Redis" }
        ],
        diagram: `graph TD
    A[Vehicle app] --> B[MQTT broker]
    B --> C[API]
    C --> D[(Redis geo index of student homes)]
    D --> E[Approaching alert, once per family]
    E --> F[Push to parent]
    C --> G[School WebSocket room]`,
        specs: `> **Employer project.** Source code and real data are private. The full write-up is in the case study.

**Role:** Sole backend engineer. Code is private, case study available. [Read case study](${CASE_STUDIES}/wecare)

#### Engineering Trade-Offs
| Engineering Vector | Option Selected | Alternative Rejected | Core Trade-Off Rationale |
| :--- | :--- | :--- | :--- |
| **Proximity Alerts** | In-memory geo index loaded at trip start | Querying the database on every location update | Keeps the database out of the hot path. |
| **Infrastructure** | Self-hosted media engine and MQTT broker | Agora / VideoSDK / AWS Broadcast | Projected ~95% lower cost. This is an estimate from vendor pricing, not billed amounts. |
| **Ghost Trips** | Server-side sweeper | Mobile last-will messages | No dependence on app behavior. |

#### Generic Illustration: Location Update
\`\`\`typescript
// Accepts updates only for active trips, broadcasts to the school room,
// and searches the geo index with GEOSEARCH.
async function onLocationUpdate(tripId: string, lat: number, lng: number) {
  const trip = await getActiveTrip(tripId);
  if (!trip) return;
  io.to(\`school:\${trip.schoolId}\`).emit('location', { tripId, lat, lng });
  const nearby = await redis.geosearch(
    \`trip:\${tripId}:homes\`,
    'FROMLONLAT', lng, lat,
    'BYRADIUS', 500, 'm'
  );
  await notifyApproachingFamilies(trip, nearby);
}
\`\`\``
    },
    {
        category: "HEALTHCARE / CONCURRENCY-SAFE QUEUE",
        title: "RELIVE_PLATFORM",
        caseStudy: `${CASE_STUDIES}/relive-for-hospitals`,
        description: "Built the backend of a hospital platform: first-come first-served appointment tickets that cannot double-book, a live clinic queue over WebSockets, recurring doctor schedules across branches, and private delivery of medical documents. Running in production as an MVP.",
        metrics: [
            { label: "INTEGRITY", value: "Serializable Transactions" },
            { label: "REAL-TIME", value: "WebSocket Queue" },
            { label: "STACK", value: "NestJS / PostgreSQL / Prisma / Redis" }
        ],
        diagram: `graph TD
    A[Patient books] --> B[Role and ownership checks]
    B --> C[Serializable transaction]
    C --> D[Shift active, no existing booking, next ticket number, save]
    D --> E{Unique index}
    E -- loser --> F[Rejected as conflict]
    E -- winner --> G[Queue number broadcast over WebSocket]`,
        specs: `> **Employer project.** Source code and real data are private. The full write-up is in the case study.

**Role:** Sole backend engineer. Code is private, case study available. [Read case study](${CASE_STUDIES}/relive-for-hospitals)

#### Engineering Trade-Offs
| Engineering Vector | Option Selected | Alternative Rejected | Core Trade-Off Rationale |
| :--- | :--- | :--- | :--- |
| **Ticket Numbering** | One serializable transaction plus a compound unique index | Read the max number, then insert | No duplicate queue numbers under concurrent bookings. |
| **Medical Files** | Streamed through the backend | Direct storage links | Storage stays closed and every download is ownership-checked. |
| **Doctor Shifts** | Recurring shifts expanded into individual shifts | Recurrence rules at read time | Each shift can be booked or cancelled on its own. |

#### Generic Illustration: Ticket Booking
\`\`\`typescript
// Runs inside a Prisma transaction with Serializable isolation.
async function bookTicket(shiftId: string, patientId: string) {
  return prisma.$transaction(async (tx) => {
    const shift = await tx.shift.findFirstOrThrow({ where: { id: shiftId, active: true } });
    const existing = await tx.ticket.findFirst({ where: { shiftId, patientId } });
    if (existing) throw new ConflictException('ALREADY_BOOKED');
    const last = await tx.ticket.aggregate({ where: { shiftId }, _max: { number: true } });
    return tx.ticket.create({
      data: { shiftId, patientId, number: (last._max.number ?? 0) + 1 },
    });
  }, { isolationLevel: Prisma.TransactionIsolationLevel.Serializable });
}
\`\`\``
    },
    {
        category: "RIDE-HAILING / EVENT-DRIVEN",
        title: "TRIPSAWA_LOGIC",
        caseStudy: `${CASE_STUDIES}/tripsawa`,
        description: "Built the backend of a ride-hailing platform as the only backend contributor: five Node.js services, live driver matching over MQTT and a Redis geo index, a bidding flow for negotiated fares, and a prepaid driver credit wallet with verified payment webhooks, connected by RabbitMQ events.",
        metrics: [
            { label: "MESSAGING", value: "RabbitMQ / MQTT" },
            { label: "MATCHING", value: "Redis Geo Index" },
            { label: "STACK", value: "Node.js / Express / MongoDB" }
        ],
        diagram: `graph TD
    A[Apps] --> B[HTTPS: Auth / User / Ride]
    A --> C[MQTT: Location]
    C --> D[(Redis geo index)]
    D --> E[Matching worker]
    E --> F[Nearby drivers]
    B --> G[RabbitMQ events between services]`,
        specs: `> **Employer project.** Source code and real data are private. The full write-up is in the case study.

**Role:** Sole backend engineer. Code is private, case study available. [Read case study](${CASE_STUDIES}/tripsawa)

#### Engineering Trade-Offs
| Engineering Vector | Option Selected | Alternative Rejected | Core Trade-Off Rationale |
| :--- | :--- | :--- | :--- |
| **Driver Locations** | Redis geo index fed over MQTT | Writing every update to MongoDB | The database is not the bottleneck. |
| **Bidding** | Partial unique index on pending offers | A normal unique index | Drivers cannot flood a request, but can bid again after an offer expires or is rejected. |
| **Payments** | Signature-verified webhooks plus transactions | Trusting the webhook | A repeated webhook does nothing. |

#### Generic Illustration: One Pending Offer Per Driver
\`\`\`typescript
// A Mongoose partial unique index that applies only to offers with status PENDING.
OfferSchema.index(
  { ride: 1, driver: 1 },
  { unique: true, partialFilterExpression: { status: 'PENDING' } }
);
\`\`\``
    }
];

const Projects = () => {
    const [selectedProject, setSelectedProject] = useState<null | typeof projectLogs[0]>(null);

    return (
        <section id="projects" className="py-24 bg-black border-t border-border-muted arch-grid relative overflow-hidden">
            {/* Background Decorative Element */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-orange/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="max-w-[1600px] mx-auto px-6 relative z-10">

                {/* Lab Header Section */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20">
                    <div className="lg:col-span-7">
                        <h2 className="text-[22vw] lg:text-[10vw] font-bold leading-[0.8] tracking-tighter uppercase mb-6 text-text-header">
                            Port- <br />
                            <GlitchText text="Folio" />
                        </h2>
                    </div>

                    <div className="lg:col-span-5 flex flex-col justify-end border-l border-border-muted pl-20 pb-25">
                        <div className="flex items-center gap-2 mb-4">
                            <span className="w-2 h-2 bg-brand-orange rounded-full animate-pulse" />
                            <p className="font-mono text-[10px] uppercase text-brand-orange tracking-widest">
                                // SYSTEM REPORT: ACTIVE DEPLOYMENTS
                            </p>
                        </div>
                        <p className="text-text-body text-sm font-medium leading-relaxed max-w-sm">
                            Backend systems I built as a backend engineer, with the design decisions and trade-offs behind each one.
                        </p>
                    </div>
                </div>

                {/* The Lab Grid Lounge */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {projectLogs.map((p, i) => (
                        <div key={i}
                            onClick={() => setSelectedProject(p)}
                            role="button"
                            aria-label={`View technical specifications and architecture for ${p.title}`}
                            className="cursor-pointer h-full"
                        >
                            <ProjectLabCard {...p} />
                        </div>
                    ))}

                    {/* Future Expansion Tile - Link Optimized for Conversion */}
                    <a
                        href="#contact"
                        aria-label="Inquire about a new project incubation"
                        className="incubation-tile-v1 p-8 flex flex-col items-center justify-center text-center group touch-manipulation no-underline"
                    >
                        {/* Wrapper Circle */}
                        <div className="plus-circle w-10 h-10 rounded-full flex items-center justify-center mb-4 transition-all duration-300">
                            <svg
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="#E95420"
                                strokeWidth="3"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="block"
                            >
                                <line x1="12" y1="5" x2="12" y2="19" />
                                <line x1="5" y1="12" x2="19" y2="12" />
                            </svg>
                        </div>

                        <p className="font-mono text-[10px] uppercase tracking-widest text-text-body">
                            Awaiting Next <br />
                            <span className="text-text-header group-hover:text-brand-orange transition-colors uppercase">Incubation</span>
                        </p>
                    </a>
                </div>
            </div>
            <Drawer
                isOpen={!!selectedProject}
                onClose={() => setSelectedProject(null)}
                title={selectedProject?.title + " // SYSTEM_SPEC"}
            >
                {selectedProject && (
                    <ProjectSpecs
                        content={selectedProject.specs}
                        diagram={selectedProject.diagram}
                    />
                )}
            </Drawer>
        </section>
    );
};

export default Projects;
