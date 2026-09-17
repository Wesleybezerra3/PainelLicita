import style from './style.module.css'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPause } from "@fortawesome/free-solid-svg-icons";

const ApresentacaoCard = ({ index, texto, view, close, imgBack}) => {
  return (
    <div className={`${style.slide} ${view ? style.active : ""}`}>
      <img src={imgBack} alt="" className={style.imgBack} />

      <div className={style.slideContent}>
        <header className={style.slideHeader}>
          <span className={style.brand}>PAINEL LICITA</span>
          <button
            className={style.pauseButton}
            onClick={close}
            aria-label="Pausar apresentação"
            title="Pausar apresentação"
          >
            <FontAwesomeIcon icon={faPause} />
          </button>
        </header>

        <div className={style.slideBody}>
          <span className={style.slideNumber}>SLIDE {String(index).padStart(2, "0")}</span>
          <p className={style.slideTitle}>{texto}</p>
        </div>

        <footer className={style.slideFooter}>
          {/* <span>Apresentação de propostas</span> */}
          {/* <span className={style.progressMark} aria-hidden="true" /> */}
        </footer>
      </div>
    </div>
  );
};

export default ApresentacaoCard;
