import { Cta, PageHero, Quote } from '../../components/Blocks';
import { testimonials } from '../../components/content';

export const metadata = { title: 'Testimonials' };

export default function Testimonials() {
  return (
    <>
      <PageHero label="Testimonials" lines={['In their', <em key="e">own words.</em>]}
        lede="What students and parents say about working with NexCon." />
      <section className="pad flush">
        <div className="wrap quotes">{testimonials.map((t, i) => <Quote key={i} t={t} i={i} />)}</div>
      </section>
      <Cta title={['Write your own', <em key="e">next chapter.</em>]} />
    </>
  );
}
