import type { Screen } from '@/lib/content';

import LoopVideo from '@/components/LoopVideo';

import Image from 'next/image';

// One real screen from a project: a screenshot, a phone screen or a recording.
export default function ScreenPlate({
  screen,
  sizes,
  priority = false,
}: {
  screen: Screen;
  sizes: string;
  priority?: boolean;
}) {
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
