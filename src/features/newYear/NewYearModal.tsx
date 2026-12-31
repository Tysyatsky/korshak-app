import { Modal } from '@mantine/core';
import LanguagePicker from '../../components/LanguagePicker';
import { useT } from '../../i18n/context';
import Fireworks from './Fireworks';
import PhotoCarousel from './PhotoCarousel';
import Snow from './Snow';
import { nyStrings, signatures } from './strings';
import styles from './NewYearModal.module.scss';

interface Props {
  opened: boolean;
  onClose: () => void;
}

export default function NewYearModal({ opened, onClose }: Props) {
  const { l } = useT();

  return (
    <Modal.Root
      opened={opened}
      onClose={onClose}
      centered
      size={1080}
      classNames={{ inner: styles.inner, content: styles.content }}
      padding={0}
      transitionProps={{ transition: 'fade', duration: 250 }}
    >
      <Modal.Overlay backgroundOpacity={0.6} color="#0B1250" />
      <Modal.Content radius={4}>
        <Modal.Body className={styles.body}>
          <PhotoCarousel />

          <div className={styles.panel}>
            <Fireworks className={styles.fireworks} />
            <Snow />

            <div className={styles.text}>
              <Modal.Title component="h2" className={styles.title}>{l(nyStrings.title)}</Modal.Title>
              <p className={styles.greeting}>{l(nyStrings.greeting)}</p>
              <p>{l(nyStrings.wish)}</p>
              <p>{l(nyStrings.closing)}</p>
              <p className={styles.signature}>
                <span>{l(nyStrings.regards)}</span>
                {signatures.map((name) => (
                  <span key={name.en} className={styles.name}>{l(name)}</span>
                ))}
              </p>
            </div>

            <button type="button" className={styles.thanks} onClick={onClose} data-autofocus>
              {l(nyStrings.button)}
            </button>
          </div>

          <LanguagePicker className={styles.languages} />

          <button type="button" className={styles.close} onClick={onClose} aria-label={l(nyStrings.close)}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </Modal.Body>
      </Modal.Content>
    </Modal.Root>
  );
}
