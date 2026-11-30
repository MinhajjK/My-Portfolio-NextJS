import type { Screen } from '@/lib/content';

import Image from 'next/image';

// One real screen from a project: a screenshot or a phone screen.
export default function ScreenPlate({
  screen,
  sizes,
  priority = false,
}: {
  screen: Screen;
  sizes: string;
  priority?: boolean;
}) {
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
