import { SectionTitle, ServiceCard } from '@senservices/ui';

const services = [
  { title: 'Plomberie', description: 'Réparation fuite, installation sanitaire', priceFrom: 10000 },
  { title: 'Électricité', description: 'Pannes électriques, installation tableau', priceFrom: 15000 },
  { title: 'Ménage', description: 'Nettoyage maison et bureaux', priceFrom: 8000 },
  { title: 'Climatisation', description: 'Installation et maintenance clim', priceFrom: 20000 }
];

export default function HomePage() {
  return (
    <div className="space-y-8">
      <SectionTitle
        title="Sen'Services"
        subtitle="Trouvez rapidement un prestataire fiable près de chez vous au Sénégal."
      />
      <section className="grid gap-4 md:grid-cols-2">
        {services.map((service) => (
          <ServiceCard key={service.title} {...service} />
        ))}
      </section>
    </div>
  );
}
