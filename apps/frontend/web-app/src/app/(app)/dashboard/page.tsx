import { PageHeader } from '@/components/page-header';
import { HealthCard } from '@/features/health';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@org/ui';

const CARDS = [
  { title: 'Card two', description: 'Swap this for real content later.' },
  { title: 'Card three', description: 'Dummy content for the layout demo.' },
];

/** Dashboard home (/dashboard) — the shell's landing route after login. */
export default function DashboardPage() {
  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Welcome back. This is your app shell home."
      />
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <HealthCard />
        {CARDS.map((card) => (
          <Card key={card.title} variant="elevated">
            <CardHeader>
              <CardTitle>{card.title}</CardTitle>
              <CardDescription>{card.description}</CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-text-secondary">
              Nothing here yet.
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  );
}
