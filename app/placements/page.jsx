import { Cta, PageHero } from '../../components/Blocks';
import Envelope from '../../components/Envelope';
import { placements } from '../../components/content';
import { Lines, Picture, Reveal } from '../../components/motion';
import { photo } from '../../components/photos';

export const metadata = {
  title: 'Placements',
  description: 'NexCon scholars and the universities that accepted them.',
};

const initials = (name) => name.split(' ').map((w) => w[0]).join('');

export default function Placements() {
  return (
    <>
      <PageHero label="Placements" lines={[<>Where our students <em>got in.</em></>]}
        lede="NexCon scholars, and the universities that accepted them." />
      <section className="placements">
        <div className="wrap">
          {placements.map((s) => (
            <article key={s.file} className="placement">
              <div className="placement-head">
                <div className="placement-photo">
                  <Picture className="round" src={photo('placements', s.file)} alt={s.name} drift={0}
                    art={<span className="initials" aria-hidden="true">{initials(s.name)}</span>} />
                </div>
                <div>
                  <Lines lines={[s.name]} />
                  <Reveal as="p" className="placement-year" delay={0.15}>{s.school}{s.cohort && <span>{s.cohort} cohort</span>}</Reveal>
                </div>
              </div>
              <Envelope cohort={s.cohort} acceptances={s.acceptances} />
            </article>
          ))}
        </div>
      </section>
      <Cta title={['Your letter', <>could be <em>next.</em></>]} text="Tell us where you want to study and we will plan the way there with you." />
    </>
  );
}
