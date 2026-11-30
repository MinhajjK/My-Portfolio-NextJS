import type { Screen } from '@/lib/content';

import LoopVideo from '@/components/LoopVideo';

import Image from 'next/image';

// One real screen from a project: a screenshot, a phone screen, a recording, or, where the part has
// no public screen, a diagram drawn from its real architecture.
export default function ScreenPlate({
  screen,
  sizes,
  priority = false,
}: {
  screen: Screen;
  sizes: string;
  priority?: boolean;
}) {
  if (screen.diagram) {
    return (
      <div
        className="plate plate--diagram"
        role="img"
        aria-label={`${screen.name}: ${screen.diagram
          .map((d) => d.name)
          .join(', then ')}`}
      >
        <ol className="diagram">
          {screen.diagram.map((d) => (
            <li key={d.name}>
              <span className="diagram__name">{d.name}</span>
              <span className="diagram__note">{d.note}</span>
            </li>
          ))}
        </ol>
      </div>
    );
  }

  if (screen.video) {
    return (
      <div className="plate plate--stage">
        <LoopVideo
          className="phone phone--video"
          src={screen.video}
          poster={screen.poster ?? ''}
          label={`${screen.name}: a screen recording`}
        />
      </div>
    );
  }

  if (screen.phone && screen.img) {
    return (
      <div className="plate plate--stage">
        <div className="phone">
          <Image
            src={screen.img}
            alt={screen.alt ?? ''}
            fill
            sizes="300px"
            priority={priority}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="plate">
      {screen.img && (
        <Image
          src={screen.img}
          alt={screen.alt ?? ''}
          fill
          sizes={sizes}
          priority={priority}
        />
      )}
    </div>
  );
}
