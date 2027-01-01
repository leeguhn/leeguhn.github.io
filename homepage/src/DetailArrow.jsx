import { useLayoutEffect, useRef, useState } from 'react';

const CORNER = 10;
const HEAD = 6;
const RULE = 7;

// From the selected publication's border to its details: a bent line across
// the gutter when they sit side by side, a short one down when they stack.
function connect(source, target, origin) {
  const at = (x, y) => [x - origin.left, y - origin.top];

  if (target.left < source.right) {
    const [x, y] = at(source.left + 32, source.bottom);
    const end = target.top - origin.top - 6;
    return {
      line: `M${x} ${y}V${end}`,
      head: `M${x - HEAD} ${end - HEAD}L${x} ${end}L${x + HEAD} ${end - HEAD}`,
    };
  }

  const [x, y] = at(source.right, (source.top + source.bottom) / 2);
  // Aim at the heading's text, which sits above its padding and rule.
  const [endX, endY] = at(target.left - 10, (target.top + target.bottom - RULE) / 2);
  const middle = (x + endX) / 2;
  const rise = endY - y;
  const corner = Math.min(CORNER, Math.abs(rise) / 2, (endX - x) / 2);
  const turn = Math.sign(rise) * corner;
  return {
    line:
      `M${x} ${y}H${middle - corner}Q${middle} ${y} ${middle} ${y + turn}` +
      `V${endY - turn}Q${middle} ${endY} ${middle + corner} ${endY}H${endX}`,
    head: `M${endX - HEAD} ${endY - HEAD}L${endX} ${endY}L${endX - HEAD} ${endY + HEAD}`,
  };
}

function DetailArrow({ sourceRef, targetRef }) {
  const svgRef = useRef(null);
  const [paths, setPaths] = useState(null);

  useLayoutEffect(() => {
    const update = () => {
      setPaths(
        connect(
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
  }, [sourceRef, targetRef]);

  return (
    <svg ref={svgRef} className="detail-arrow" aria-hidden="true">
      {paths && (
        <>
          <path className="detail-arrow-line" d={paths.line} pathLength="1" />
          <path className="detail-arrow-head" d={paths.head} />
        </>
      )}
    </svg>
  );
}

export default DetailArrow;
