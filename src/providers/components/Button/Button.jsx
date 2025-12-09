import styles from './Button.module.scss';

export default function Button() {

  return  (
    <button
      className={styles.button}
      onClick={() => alert('Нажали!')}
      >
        Кликни
    </button>
  )
}