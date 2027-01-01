import { useLayoutEffect, useRef, useState } from 'react';

const CORNER = 10;
const HEAD = 6;
const RULE = 7;
// Length of one side of the arrowhead, and of a rounded corner per unit of size.
const BARB = HEAD * Math.SQRT2;
const CORNER_LENGTH = 1.6232;
// How much of the upright each part covers.
const REACH = 0.75;

// The arrow from the selected publication to its details has two parts, each
// living with the thing it touches: the tail scrolls with the publication and
// the head stays with the panel. Scripts run a frame behind scrolling, so a
// single path would slip at one end. The parts overlap along the upright,
// where a late redraw cannot be seen. Each part knows how far along the whole
// arrow it starts (`from`), so both draw towards the same moving tip.
function connect(part, source, target, origin) {
  const point = (x, y) => `${x - origin.left} ${y - origin.top}`;

  // Stacked layout: one short arrow down.
  if (target.left < source.right) {
    if (part === 'tail') return null;
    const x = source.left + 32;
    const end = target.top - 6;
    return {
      from: 0,
      length: end - source.bottom,
      line: `M${point(x, source.bottom)}L${point(x, end)}`,
      head: `M${point(x - HEAD, end - HEAD)}L${point(x, end)}L${point(x + HEAD, end - HEAD)}`,
    };
  }

  const startX = source.right;
  const startY = (source.top + source.bottom) / 2;
  const endX = target.left - 10;
  // Aim at the heading's text, which sits above its padding and rule.
  const endY = (target.top + target.bottom - RULE) / 2;
  const middle = Math.round((startX + endX) / 2);
  const rise = endY - startY;
  const corner = Math.min(CORNER, Math.abs(rise) / 2);
  const turn = Math.sign(rise) * corner;
  const upright = rise - 2 * turn;
  const beforeUpright = middle - corner - startX + corner * CORNER_LENGTH;
  const afterUpright = corner * CORNER_LENGTH + endX - middle - corner;
  const length = beforeUpright + Math.abs(upright) + afterUpright;

  if (part === 'tail') {
    return {
      from: 0,
      length,
      line:
        `M${point(startX, startY)}L${point(middle - corner, startY)}` +
        `Q${point(middle, startY)} ${point(middle, startY + turn)}` +
        `L${point(middle, startY + turn + upright * REACH)}`,
    };
  }
  return {
    from: beforeUpright + Math.abs(upright) * (1 - REACH),
    length,
    line:
      `M${point(middle, endY - turn - upright * REACH)}L${point(middle, endY - turn)}` +
      `Q${point(middle, endY)} ${point(middle + corner, endY)}L${point(endX, endY)}`,
    head: `M${point(endX - HEAD, endY - HEAD)}L${point(endX, endY)}L${point(endX - HEAD, endY + HEAD)}`,
  };
}

function DetailArrow({ part, sourceRef, targetRef }) {
  const svgRef = useRef(null);
  const [paths, setPaths] = useState(null);

  useLayoutEffect(() => {
    const update = () => {
      setPaths(
        connect(
          part,
          sourceRef.current.getBoundingClientRect(),
          targetRef.current.getBoundingClientRect(),
          svgRef.current.getBoundingClientRect(),
        ),
      );
    };

    update();
    // Text reflows when the font arrives; the panel stays put while scrolling.
    const observer = new ResizeObserver(update);
    observer.observe(sourceRef.current);
    observer.observe(document.body);
    window.addEventListener('resize', update);
    window.addEventListener('scroll', update, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', update);
    };
  }, [part, sourceRef, targetRef]);

  return (
    <svg
      ref={svgRef}
      className={`detail-arrow detail-arrow-${part}`}
      style={paths && { '--from': paths.from, '--length': paths.length, '--barb': BARB }}
      aria-hidden="true"
    >
      {paths && (
        <>
          <path className="detail-arrow-line" d={paths.line} />
          {paths.head && <path className="detail-arrow-point" d={paths.head} />}
        </>
      )}
    </svg>
  );
}

export default DetailArrow;
