import PageShell from '../../../components/PageShell';
import TrackChairs from '../../../components/TrackChairs';

const TITLE = 'IEEE Workshop on Agentic AI for VIS';

export const metadata = { title: `${TITLE} — PacificVis 2027` };

const WORKSHOP_CHAIRS = [
  {
    name: 'Kwan-Liu Ma',
    affiliation: 'University of California, Davis',
    photo: '/images/committee/kwan-liu-ma.jpg',
  },
  {
    name: 'Chaoli Wang',
    affiliation: 'University of Notre Dame',
    photo: '/images/committee/chaoli-wang.jpg',
  },
];

const PAPER_CHAIRS = [
  {
    name: 'Jun Han',
    affiliation: 'Hong Kong University of Science and Technology',
    photo: '/images/committee/jun-han.png',
    photoPosition: 'top',
  },
  {
    name: 'Shusen Liu',
    affiliation: 'Lawrence Livermore National Laboratory',
    photo: '/images/committee/shusen-liu.jpg',
  },
];

export default function Page() {
  return (
    <PageShell eyebrow="Workshops" title={TITLE}>
      <section>
        <h2 className="h2">Motivation and Goals</h2>
        <div className="mt-4 space-y-4">
          <p className="lead">
            The Agentic AI for VIS workshop aims to showcase emerging research
            and establish a long-term agenda for agentic AI in visualization.
            To achieve this goal, the workshop will combine peer-reviewed
            research, vision, and position papers with invited talks and panel
            discussions from leading researchers and practitioners.
          </p>
          <p className="lead">
            The workshop focuses on autonomous AI agents as collaborators
            throughout the visualization lifecycle. It examines how planning,
            reasoning, memory, tool use, multi-agent collaboration, and
            human-agent interaction fundamentally reshape visualization
            systems, analytical workflows, and scientific discovery.
          </p>
        </div>
      </section>

      <TrackChairs title="Workshop Chairs" people={WORKSHOP_CHAIRS} />
      <TrackChairs title="Paper Chairs" people={PAPER_CHAIRS} />
    </PageShell>
  );
}
