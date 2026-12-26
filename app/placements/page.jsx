import { Cta, PageHero } from '../../components/Blocks';
import Envelope from '../../components/Envelope';
import { placements } from '../../components/content';
import { Lines, Picture, Reveal } from '../../components/motion';
import { photo } from '../../components/photos';

export const metadata = {
  title: 'Placements',
  description: 'NexCon students and the universities that accepted them.',
};

export default function Placements() {
  return (
    <>
      <PageHero label="Placements" lines={['Where our', <>students <em>got in.</em></>]}
        lede="NexCon students, and the universities that accepted them." />
      {placements.map((s, i) => (
        <section key={s.file} className={`placement ${i % 2 ? 'flip' : ''}`}>
          <div className="wrap">
            <div className="placement-photo">
              <Picture src={photo('placements', s.file)} alt={s.name} label={s.name} slot="Photo coming soon" person
                tone={i % 2 ? 'sand' : 'navy'} drift={4} />
            </div>
            <div>
              <Lines lines={[s.name]} />
              <Reveal as="p" className="placement-year" delay={0.15}>{s.school}{s.cohort && <span>{s.cohort} cohort</span>}</Reveal>
              <Envelope cohort={s.cohort} acceptances={s.acceptances} />
            </div>
          </div>
        </section>
      ))}
      <Cta title={['Your letter', <>could be <em>next.</em></>]} text="Tell us where you want to study and we will plan the way there with you." />
    </>
  );
}
