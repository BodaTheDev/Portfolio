export default function SchemaData() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Person",
                "@id": "https://almeshwady.vercel.app/#person",
                "name": "Abdelrahman Al-Meshwady",
                "alternateName": "Abdelrahman Al-Meshwady",
                "jobTitle": "Backend Engineer",
                "description": "Backend engineer working with Node.js and NestJS: payments and ledgers, real-time systems, and self-hosted infrastructure.",
                "url": "https://almeshwady.vercel.app/",
                "sameAs": [
                    "https://www.linkedin.com/in/abdelrahman-al-meshwady/",
                    "https://github.com/BodaTheDev"
                ],
                "address": {
                    "@type": "PostalAddress",
                    "addressLocality": "Alexandria",
                    "addressCountry": "Egypt"
                },
                "hasOccupation": [
                    {
                        "@type": "Occupation",
                        "name": "Backend Engineer",
                        "description": "Building secure, event-driven backends with NestJS and Node.js."
                    }
                ],
                "knowsAbout": [
                    "Node.js", "NestJS", "System Architecture", "PostgreSQL",
                    "Redis", "RabbitMQ",
                    "WebRTC", "Scalable Infrastructure", "Docker", "ACID Transactions"
                ]
            },
            {
                "@type": "ProfessionalService",
                "@id": "https://almeshwady.vercel.app/#service",
                "name": "Abdelrahman Al-Meshwady",
                "description": "Backend engineering and infrastructure services.",
                "areaServed": {
                    "@type": "Country",
                    "name": "Worldwide"
                },
                "location": {
                    "@type": "Place",
                    "name": "Alexandria, Egypt"
                },
                "geo": {
                    "@type": "GeoCoordinates",
                    "latitude": "31.2001",
                    "longitude": "29.9187"
                }
            }
        ]
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
    );
}
