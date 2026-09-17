import style from './style.module.css'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPause } from "@fortawesome/free-solid-svg-icons";
import logo from '../../assets/logo.png'

const isImageContent = (content) => {
  return typeof content === "string" && (
    content.startsWith("data:image/") ||
    /\.(avif|gif|jpe?g|png|svg|webp)(\?.*)?$/i.test(content)
  );
};

const ApresentacaoCard = ({ index, content,title, view, close, imgBack}) => {
  const contentIsImage = isImageContent(content);

  return (
    <div className={`${style.slide} ${view ? style.activeS : ""}`}>
      <img src={imgBack} alt="" className={style.imgBack} />
      <div className={`${style.slideContent} ${view ? style.active : ""}`}>
        <header className={style.slideHeader}>
          <div className={style.containerLogo}>
            <img src={logo} alt="Painel Licita" />
          </div>
          <button
            className={style.pauseButton}
            onClick={close}
            aria-label="Pausar apresentação"
            title="Pausar apresentação"
          >
            <FontAwesomeIcon icon={faPause} />
          </button>
        </header>

        <div className={`${style.slideBody} ${contentIsImage ? style.imageBody : ""}`}>
          <span className={style.slideNumber}>SLIDE {String(index).padStart(2, "0")}</span>
          <p className={style.slideTitle}>{title}</p>
          {contentIsImage ? (
            <img className={style.contentImage} src={content} alt={title || `Conteúdo do slide ${index}`} />
          ) : Array.isArray(content) ? (
            <ul className={style.contentList}>
              {content.map((item, itemIndex) => (
                <li key={`${index}-${itemIndex}`}>{item}</li>
              ))}
            </ul>
          ) : (
            <p className={style.contentText}>{content}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ApresentacaoCard;
