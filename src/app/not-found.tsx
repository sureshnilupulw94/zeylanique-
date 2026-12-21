import { MediaFrame } from '@/components/ui/MediaFrame';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <section className="jhero" style={{ minHeight: '100svh', alignItems: 'center' }}>
      <MediaFrame media={{ alt: 'Misted hills at dawn', scene: 'tea' }} />
      <div className="container stack">
        <h1 className="display">A little off <em>the beaten path.</em></h1>
        <p className="lead" style={{ color: 'var(--ivory-200)' }}>The page you’re looking for may have moved. Let’s guide you back.</p>
        <Button href="/" variant="premium">Return home</Button>
      </div>
    </section>
  );
}
