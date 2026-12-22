import PageShell from '../../components/PageShell';

export const metadata = {
  title: 'Reviewer Guidelines (Conference Paper Track) — PacificVis 2027',
};

const SECTION_HEADING =
  'font-serif text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl';
const BULLETS = 'list-disc space-y-2 pl-6';

export default function Page() {
  return (
    <PageShell
      eyebrow="Contribute"
      title="IEEE PacificVis 2027 Conference Paper Track: Reviewer Guidelines"
    >
      <div className="space-y-10 text-lg leading-8 text-slate-700 sm:space-y-12">
        <section className="space-y-4">
          <h2 className={SECTION_HEADING}>Purpose and scope</h2>
          <p>
            Peer review is what keeps the PacificVis Conference Paper Track
            rigorous and useful, and it is one of the most direct ways reviewers
            help colleagues improve their work. These guidelines apply to
            everyone who reviews for the track: International Program Committee
            (IPC) members serving as primary or secondary reviewers, and the
            external reviewers they invite.
          </p>
          <p>
            Depending on your role, reviewing may involve bidding on submissions,
            inviting external reviewers, writing reviews, joining the online
            discussion, writing a summary review, and checking revised papers in
            the second round.
          </p>
          <p>Four expectations run through everything below:</p>
          <ul className={BULLETS}>
            <li>
              <strong>On time:</strong> Meet every deadline in both review rounds.
            </li>
            <li>
              <strong>Respectful:</strong> Respect the authors, their ideas, and
              the confidentiality of their work.
            </li>
            <li>
              <strong>Concrete:</strong> Ensure every judgment comes with reasons
              and evidence.
            </li>
            <li>
              <strong>Constructive:</strong> Provide reviews that help the authors
              improve the work, whatever the decision.
            </li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className={SECTION_HEADING}>1. Meeting your commitments</h2>
          <p>
            The review schedule is tight, and one late review can hold up
            decisions on a whole batch of papers.
          </p>
          <ul className={BULLETS}>
            <li>
              Bid, declare conflicts, submit reviews, and take part in
              discussions by the dates the paper chairs set.
            </li>
            <li>
              The track has two review rounds. If you review a paper in round
              one, keep time free to check its revision in round two.
            </li>
            <li>
              If illness, travel, or anything else will make you late, tell the
              paper chairs right away. Early notice lets them reassign the work;
              silence does not.
            </li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className={SECTION_HEADING}>
            2. Writing reviews and recruiting external reviewers
          </h2>
          <p>
            <strong>Your review is your own.</strong> Write it yourself. Handing
            a review to a student, postdoc, or colleague needs the paper
            chairs&apos; approval in advance. Either way, you are ultimately
            responsible for the quality of every review submitted under your
            assignment.
          </p>
          <p>
            <strong>
              General suggestions to IPC members when recruiting external reviewers.
            </strong>
          </p>
          <ul className={BULLETS}>
            <li>
              Secure at least one qualified external reviewer for each paper you
              are asked to recruit for.
            </li>
            <li>
              Check expertise and conflicts before you send an invitation, not
              after. The PCS reviewer search is a good starting point, but
              confirm each candidate&apos;s background yourself.
            </li>
            <li>
              A qualified reviewer has usually published at relevant venues
              (e.g., IEEE VIS, PacificVis, EuroVis, or IEEE TVCG) and has at least
              the level of research experience of a senior PhD student in
              visualization.
            </li>
            <li>
              Follow up promptly to ensure that reviewer invitations are
              accepted, reviews arrive on time, and all reviews meet the
              standards in this document. If a review is thin, ask reviewers to
              improve it before the deadline.
            </li>
          </ul>
          <p>
            <strong>Resubmissions from the TVCG Journal Paper Track.</strong>{' '}
            Papers rejected from the PacificVis TVCG Journal Paper Track may be
            revised and resubmitted to this track, and authors may request
            reviewer continuity. If you reviewed the earlier version:
          </p>
          <ul className={BULLETS}>
            <li>
              Check how the revision responds to the earlier reviews, including
              any summary of changes the authors provide.
            </li>
            <li>
              Judge the paper against the conference track&apos;s standards, not
              as a second attempt at the journal decision.
            </li>
            <li>
              Do not reopen points the authors have convincingly resolved. Raise
              new issues only when they matter to the outcome.
            </li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className={SECTION_HEADING}>3. Keeping submissions confidential</h2>
          <p>
            A submission is unpublished work. It may contain ideas, data, or
            code that the authors or their employers treat as proprietary.
          </p>
          <ul className={BULLETS}>
            <li>
              Do not share the paper, its video, its supplemental material, or
              any part of them with anyone, including your students and
              colleagues, and do not upload any of it to or processed through a
              public platform, including public AI services (Section 5). Do not
              ask others to help you assess it, apart from an approved delegate
              (Section 2).
            </li>
            <li>
              Do not use what you learn from a submission in your own work, or
              develop its ideas further before they are published.
            </li>
            <li>
              When the review process ends, delete or destroy every copy you
              hold, along with any code, reimplementation, or results you
              produced while evaluating it.
            </li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className={SECTION_HEADING}>
            4. Protecting the integrity of the process
          </h2>
          <ul className={BULLETS}>
            <li>
              Keep everything about the review process private: who reviews
              which paper, review text, scores, and discussion comments. Share
              them only with the other reviewers of that paper and the paper
              chairs.
            </li>
            <li>
              Never contact the authors outside the review system, and never
              reveal your identity, or another reviewer&apos;s, to them. Any
              exchange with authors should go through PCS anonymously, and only
              in the ways the chairs allow.
            </li>
            <li>
              If anything arises that can compromise the fairness of the review
              process, please notify the paper chairs.
            </li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className={SECTION_HEADING}>5. Generative AI policy for paper review</h2>
          <p>The following policies apply to every review in this track.</p>
          <ol className="list-decimal space-y-2 pl-6">
            <li>
              <strong>Write the review yourself.</strong> Do not use generative
              AI tools to generate review text or content.
            </li>
            <li>
              <strong>Use AI only for language polishing.</strong> AI tools may
              be used only for limited language polishing or language editing,
              such as improving the grammar or clarity of text you have written
              yourself.
            </li>
            <li>
              <strong>Keep confidentiality at all times.</strong> Do not upload
              any material under review, in whole or in part, to a public
              platform, including public AI services, and do not process it
              through one. This covers the manuscript, supplementary material,
              videos, images, data, and code. The rule also applies when you use
              AI for polishing: what you paste must not include passages copied
              from the submission.
            </li>
            <li>
              <strong>Remain responsible.</strong> You are fully responsible for
              the content and accuracy of your review, including any text you
              polished with an AI tool.
            </li>
          </ol>
          <p>
            This policy will be reviewed annually as tools and community
            practices evolve.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className={SECTION_HEADING}>6. Conflicts of interest</h2>
          <p>
            If you have a conflict with a paper, return it and tell the paper
            chairs as soon as you notice, even if you are sure you could judge
            it fairly. The process must look impartial as well as be impartial.
          </p>
          <p>
            You have a conflict if any of the following conditions apply. The
            list is not exhaustive.
          </p>
          <ul className={BULLETS}>
            <li>Authorship: You are an author of the submission.</li>
            <li>
              Institution: You currently work at, or worked within the past 12
              months at, an author’s institution; consult for or advise that
              institution; have accepted or are negotiating a position there;
              serve on its board or governing committee; or are a student there.
            </li>
            <li>
              Involvement in the work: You contributed to the work and are
              credited, or served on the thesis committee for closely related
              work.
            </li>
            <li>
              Collaboration: You co-authored a paper or book, or shared a grant,
              with an author within the past three years.
            </li>
            <li>
              Advising: You are or were an author’s PhD advisor or advisee. This
              conflict is lifelong.
            </li>
            <li>
              Family and partners: An author is your spouse, partner, parent,
              child, sibling, or a relative living in your household. This also
              includes their employers.
            </li>
            <li>
              Personal relationship: You have a close friendship or strong
              antagonism with an author that could affect your judgment.
            </li>
            <li>
              Appearance of conflict: Any circumstance in which a reasonable
              observer might perceive a conflict, such as employment at an
              organization closely tied to an author.
            </li>
          </ul>
          <p>
            <strong>Check early.</strong> Look over your assignments as soon as
            you receive them. Even when author names are hidden, you may
            recognize the work or its authors. If you do and suspect a conflict,
            return the paper promptly. If you are unsure, ask the paper chairs
            or the person who assigned you, never the authors.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className={SECTION_HEADING}>7. Being concrete and thorough</h2>
          <p>
            A useful review is careful, objective, and scholarly, and it tells
            the authors exactly what would make the paper stronger. You are
            expected to avoid:
          </p>
          <ul className={BULLETS}>
            <li>Short or superficial reviews, and verdicts given without reasons.</li>
            <li>
              Claiming the work has been done before without giving full
              references to that prior work.
            </li>
            <li>
              Criticizing the organization or presentation without saying how
              to improve it.
            </li>
            <li>
              Dismissing an evaluation without naming what is wrong with it, such
              as a missing baseline or a study design that cannot support the
              claims.
            </li>
          </ul>
          <p>
            Careless or flippant reviews may be removed from the review process.
            If you cannot give a paper proper attention, decline when you receive
            the invitation, so that a replacement can be found in time.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className={SECTION_HEADING}>8. Being constructive and fair</h2>
          <ul className={BULLETS}>
            <li>
              Read with an open mind. If you hold a strong view for or against
              a type of approach, state it openly so the committee can weigh
              your review accordingly.
            </li>
            <li>
              Judge a paper by the standards of its kind of contribution. Do not
              reject a user study for having no new algorithm, or an algorithmic
              paper for having no user study when its claims do not need one.
            </li>
            <li>
              If part of a paper falls outside your expertise, say so and set
              your confidence score to match.
            </li>
            <li>
              Work within the authors&apos; research question. You may argue
              that their approach does not answer it, but do not ask them to
              answer a different question.
            </li>
          </ul>
          <p>
            <strong>Paper categories in this track.</strong> Authors choose a
            “paper type” in the PCS system when they submit. Evaluate each paper
            by the criteria for its category.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className={SECTION_HEADING}>9. Reviewing in two rounds</h2>
          <p>
            The track reviews papers in two rounds. After round one, a paper is
            rejected or conditionally accepted, and conditionally accepted
            papers are revised and then reviewed again in round two.
          </p>
          <ul className={BULLETS}>
            <li>
              <strong>Round one, conditional acceptance:</strong> list the
              required changes explicitly and keep them apart from optional
              suggestions. Keep the requirements achievable in the revision
              window.
            </li>
            <li>
              <strong>Round two:</strong> check whether each required change was
              made, including in the supplemental material. Do not add major
              new requirements unless the revision itself introduces a problem.
            </li>
            <li>
              <strong>Final recommendation:</strong> recommend acceptance when
              the revision meets the stated requirements and the paper meets the
              standards for publication and presentation.
            </li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className={SECTION_HEADING}>10. Recognizing strengths</h2>
          <p>
            Every review should say what the paper does well: a new technique,
            a compelling application, a careful evaluation, or an idea that
            opens up future work. Naming strengths helps the committee weigh
            the paper fairly and tells the authors what to keep.
          </p>
          <p>
            If the work is promising but a poor fit for this track, suggest a
            better home, such as the VisNotes short-paper track or another venue.
            Aim to encourage, even when you recommend rejection.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className={SECTION_HEADING}>11. Tone and courtesy</h2>
          <ul className={BULLETS}>
            <li>
              Avoid belittling, sarcastic, or scornful remarks. Your score
              already reflects the extent of your concerns about the paper.
            </li>
            <li>
              Before you submit your review, reread each criticism and ask
              yourself whether you would say it, in those words, to the authors
              in person. If not, rewrite it.
            </li>
            <li>
              Many authors are students or early-career researchers. A harsh
              review can push someone out of the field; a firm but kind one
              helps them grow.
            </li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className={SECTION_HEADING}>Closing note</h2>
          <p>
            Careful and ethical reviewing takes time. That time is what keeps
            PacificVis a venue where strong work is recognized, and where every
            author leaves with a better paper, whatever the decision.
          </p>
        </section>

        <section className="space-y-4">
          <h3 className="font-bold">Further reading</h3>
          <ul className={BULLETS}>
            <li>
              <a
                href="https://docs.google.com/presentation/d/1MH7ylrHFy3KlXAGJtDX2hQsyGkQN51PuXIVei-txUFI/edit?slide=id.g6223e55e72_0_2#slide=id.g6223e55e72_0_2"
                className="link underline"
              >
                B. Lee, P. Isenberg, J. Stasko, D. Weiskopf, and R. Maciejewski.
                Beyond Paper Types: How to Evaluate and Communicate VIS Research
                Contributions.
              </a>
            </li>
            <li>
              <a
                href="https://niklaselmqvist.medium.com/how-to-review-hci-visualization-papers-7e51141c3868"
                className="link underline"
              >
                N. Elmqvist: How to Review HCI/Visualization Papers.
              </a>
            </li>
            <li>
              <a
                href="https://web.archive.org/web/20180124233323/http://www.siggraph.org/s2008/submissions/juried/papers/review_writing.php"
                className="link underline"
              >
                G. Turk: Writing Technical Reviews.
              </a>
            </li>
          </ul>
        </section>

        <section className="space-y-4">
          <h3 className="font-bold">Questions.</h3>
          <p>
            Contact the Conference Paper Track chairs via{' '}
            <a href="mailto:pvis27-ct_chairs@googlegroups.com" className="link underline">
              pvis27-ct_chairs@googlegroups.com
            </a>
            : Giuseppe Liotta (University of Perugia), Bei Wang (University of
            Utah), and Yong Wang (Nanyang Technological University).
          </p>
          <p>
            <strong>Acknowledgment.</strong> Adapted, with changes for PacificVis,
            from the{' '}
            <a href="https://eurovis.org.uk/reviewer-guidelines/" className="link underline">
              EuroVis 2026 Reviewer Guidelines
            </a>
            .
          </p>
        </section>
      </div>
    </PageShell>
  );
}
