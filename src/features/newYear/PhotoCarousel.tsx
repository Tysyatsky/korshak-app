import { Carousel } from '@mantine/carousel';
import { useT } from '../../i18n/context';
import { asset } from '../../utils/asset';
import { newYearPhotos } from './config';
import { nyStrings } from './strings';
import styles from './PhotoCarousel.module.scss';

function Chevron({ d }: { d: string }) {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d={d} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function PhotoCarousel() {
  const { l } = useT();
  const several = newYearPhotos.length > 1;

  return (
    <Carousel
      aria-label={l(nyStrings.gallery)}
      classNames={{
        root: styles.root,
        viewport: styles.viewport,
        container: styles.container,
        slide: styles.slide,
        controls: styles.controls,
        control: styles.control,
      }}
      withControls={several}
      controlsOffset={0}
      emblaOptions={{ loop: true }}
      previousControlIcon={<Chevron d="m15 18-6-6 6-6" />}
      nextControlIcon={<Chevron d="m9 18 6-6-6-6" />}
      previousControlProps={{ 'aria-label': l(nyStrings.previous) }}
      nextControlProps={{ 'aria-label': l(nyStrings.next) }}
    >
      {newYearPhotos.map((photo) => (
        <Carousel.Slide key={photo.src}>
          <img
            src={asset(photo.src)}
            alt={l(photo.alt)}
            draggable={false}
            className={styles.photo}
            style={{ objectPosition: `50% ${photo.focusY}%` }}
          />
        </Carousel.Slide>
      ))}
    </Carousel>
  );
}
