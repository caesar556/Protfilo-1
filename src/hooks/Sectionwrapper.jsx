import { styles } from '../utils/styles';

const Sectionwrapper = (Component, idName) =>
  function SectionWrapperHoc() {
    return (
      <section
        id={idName || undefined}
        className={`${styles.padding} max-w-7xl mx-auto relative z-0 scroll-mt-20`}
      >
        <Component />
      </section>
    );
  };

export default Sectionwrapper;
