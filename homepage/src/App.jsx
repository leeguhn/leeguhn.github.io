import { useEffect, useRef, useState } from 'react';
import './App.css';
import DetailArrow from './DetailArrow.jsx';
import modufoldImage from './assets/modufold.png';

const MODUFOLD_HASH = '#modufold';

function App() {
  const [showModuFold, setShowModuFold] = useState(
    () => window.location.hash === MODUFOLD_HASH,
  );

  // The panel stays on the page while it animates closed.
  const [panelPresent, setPanelPresent] = useState(showModuFold);

  const publicationsRef = useRef(null);
  const selectedRef = useRef(null);
  const headingRef = useRef(null);

  // Keep the address in step so the open panel can be shared as a link.
  const toggleModuFold = () => {
    const { pathname, search } = window.location;
    window.history.replaceState(
      null,
      '',
      pathname + search + (showModuFold ? '' : MODUFOLD_HASH),
    );
    setShowModuFold(!showModuFold);
    setPanelPresent(true);
  };

  useEffect(() => {
    if (showModuFold) return undefined;
    let reopened = false;
    // With reduced motion there is nothing to wait for.
    const closing = publicationsRef.current.getAnimations();
    Promise.allSettled(closing.map((animation) => animation.finished)).then(() => {
      if (!reopened) setPanelPresent(false);
    });
    return () => {
      reopened = true;
    };
  }, [showModuFold]);

  return (
    <main className="profile">
      <h1>Guhn Lee</h1>

      <p>
        I am a second-year master&apos;s student in the Department of
        Industrial Design at KAIST, advised by Prof. Andrea Bianchi at Make
        Lab.
      </p>

      <p>
        I am interested in designing interactive systems and tools that
        support creative practice. In particular, I am exploring how to:
      </p>

      <ol>
        <li>lower technical barriers to creative production;</li>
        <li>
          break down ways of working into layers of technique, perception, and
          judgment that can be studied and remixed;
        </li>
        <li>
          and reexamine how AI can be trained and designed to support the
          creative process more deeply.
        </li>
      </ol>

      <p>
        Prior to my current program, I received an MFA in Visual Arts from the
        University of Chicago and studied art, computer science, and
        linguistics at Grinnell College.
      </p>

      <p className="contact">
        <a href="mailto:leeguhn@kaist.ac.kr">leeguhn@kaist.ac.kr</a>
      </p>

      <section
        ref={publicationsRef}
        className={showModuFold ? 'publications showing-detail' : 'publications'}
        aria-labelledby="publications-heading"
      >
        <h2 id="publications-heading">Publications</h2>

        <button
          ref={selectedRef}
          type="button"
          className="publication-toggle"
          aria-expanded={showModuFold}
          aria-controls="modufold-detail"
          onClick={toggleModuFold}
        >
          <span className="publication">
            <strong>ModuFold: Semantic Authoring of Origamic Architecture</strong>{' '}
            (ACM SCF 2026 Demo){' '}
            <span className="toggle-label">
              {showModuFold ? '[close]' : '[details]'}
            </span>
          </span>
          <span className="publication-authors">
            Guhn Lee*, Jaewon You*, Haeri Kim, Andrea Bianchi
          </span>
        </button>

        <div
          id="modufold-detail"
          className="detail"
          hidden={!panelPresent}
          inert={!showModuFold}
        >
          <section className="detail-content" aria-labelledby="modufold-heading">
            <h2 id="modufold-heading" ref={headingRef}>
              ModuFold
            </h2>

            <a href="/modufold/" target="_blank" rel="noopener">
              <img
                src={modufoldImage}
                width="1760"
                height="588"
                alt="A house in ModuFold as a 3D model, as folded paper, and as a flat cut-and-fold template"
              />
            </a>

            <p className="detail-links">
              <a href="/modufold/" target="_blank" rel="noopener">[try it]</a>{' '}
              <a href="https://github.com/leeguhn/modufold" target="_blank" rel="noopener">[github]</a>{' '}
              <a href="https://dl.acm.org/doi/full/10.1145/3828643.3858022" target="_blank" rel="noopener">[paper]</a>
            </p>

            <p>
              Designing origamic architecture requires coordinating a
              three-dimensional form with its deployed panel structure and
              planar fabrication pattern. We present ModuFold, an authoring
              environment that connects these representations through a shared
              semantic design model. Makers compose parameterized architectural
              modules using familiar 3D interactions, while supported edits in
              the conventional modeling, deployed kirigami, and template views
              update the same underlying design. A Rhino-based geometry engine
              converts supported compositions into panels, hinges, openings,
              and an A4 cut-and-fold pattern. By preserving module identities
              and parameters across this process, ModuFold supports a
              continuous workflow from architectural construction to physical
              fabrication.
            </p>

            {panelPresent && (
              <DetailArrow part="head" sourceRef={selectedRef} targetRef={headingRef} />
            )}
          </section>
        </div>

        {/* Both parts come after the heading, which they measure on mounting. */}
        {panelPresent && (
          <DetailArrow part="tail" sourceRef={selectedRef} targetRef={headingRef} />
        )}

        <p className="publication">
          <strong>
            AdapTest: Supporting Designers in Authoring and Evaluating
            Environmentally Responsive User Interfaces for Extended Reality
          </strong>{' '}
          (ACM ISS 2026)
        </p>

        <p className="publication-authors">
          Jungwoo Rhee, Guhn Lee, Yumin Jung, Mustafa Doga Dogan, Justin Moon,
          Andrea Bianchi
        </p>

        <p className="publication">
          <strong>
            DioramaCraft: A Human-AI Workflow for Transforming Personal
            Photographs into Layered Paper Theater Dioramas
          </strong>{' '}
          (UIST 2026 Adjunct, forthcoming)
        </p>

        <p className="publication-authors">
          Guhn Lee, Heejin Kim, Jiyoon Lee, Donggun Lee, Tak Yeon Lee
        </p>

        <p className="publication">
          <strong>
            Ambient Witness: Repurposing the Language Barrier as a Covert Safety
            Net in Domestic and Workplace Conflicts
          </strong>{' '}
          (CHI 2026 Early Abstracts){' '}
          <a href="https://dl.acm.org/doi/10.1145/3772363.3798859" target="_blank" rel="noopener">
            [paper]
          </a>
        </p>

        <p className="publication-authors">
          Guhn Lee*, Dilnurakhon Tulanova*, Dongyeon Yang, Schein Baek, Junehwa Song
        </p>

        <p className="publication">
          <strong>
            Passthrough Interpretive Assistant: Revealing Hidden Intent and Bias
            in eXtended Reality with AI
          </strong>{' '}
          (HCI Korea 2026){' '}
          <a href="https://make.kaist.ac.kr/files/2026/LeeG_Bias_KHCI26.pdf" target="_blank" rel="noopener">
            [paper]
          </a>
        </p>

        <p className="publication-authors">
          Guhn Lee, Anam Ahmad Khan, Andrea Bianchi
        </p>
      </section>
    </main>
  );
}

export default App;
