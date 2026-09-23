import style from "./style.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPause } from "@fortawesome/free-solid-svg-icons";
import logo from "../../assets/logo.png";
import aviso from "../../assets/aviso.png";
import imgBack from "../../assets/background.png";
import { useEffect } from "react";
import SlideCanvas from "../../components/SlideCanvas.jsx";
import MenuApresentacao from "../../components/MenuApresentacao";

const isImageContent = (content) => {
  return (
    typeof content === "string" &&
    (content.startsWith("data:image/") ||
      /\.(avif|gif|jpe?g|png|svg|webp)(\?.*)?$/i.test(content))
  );
};

const ApresentacaoCard = ({
  index,
  content,
  title,
  type,
  view,
  close,
  editorArea,
  proximoSlide,
  slideAnterior,
}) => {
  const contentIsImage = isImageContent(content);

  return (
    <SlideCanvas editorArea={editorArea}>
      <div
        className={`${style.slide} ${view ? style.activeS : ""} ${editorArea ? style.editorPreview : ""}`}
      >
        <MenuApresentacao
          close={close}
          editorArea={editorArea}
          proximoSlide={proximoSlide}
          slideAnterior={slideAnterior}
        />
        <img src={imgBack} alt="" className={style.imgBack} />
        <div
          className={`${style.slideContent} ${view ? style.active : ""} ${type === "capa" ? style.coverContent : ""}`}
        >
          <header className={style.slideHeader}>
            <div
              className={style.containerLogo}
              style={{ display: type === "aviso" ? "none" : "block" }}
            >
              <img src={logo} alt="Painel Licita" />
            </div>
            {type !== "capa" && (
              <p
                className={style.headerTitle}
                style={{ textAlign: type === "aviso" ? "start" : "" }}
              >
                {title}
              </p>
            )}
            {/* <button
              style={{
                opacity: editorArea || type === "aviso" ? 0 : 1,
                display: type === "capa" ? "block" : "none",
              }}
              className={style.pauseButton}
              onClick={close}
              aria-label="Pausar apresentação"
              title="Pausar apresentação"
            >
              <FontAwesomeIcon icon={faPause} />
            </button> */}
            <div
              className={style.containerLogo}
              style={{ display: type === "aviso" ? "block" : "none" }}
            >
              <img src={aviso} alt="Painel Licita" />
            </div>
          </header>

          <div
            className={`${style.slideBody} ${
              contentIsImage ? style.imageBody : ""
            }`}
          >
            {type === "capa" && <p className={style.slideTitle}>{title}</p>}

            {contentIsImage ? (
              <img
                className={style.contentImage}
                src={content}
                alt={title || `Conteúdo do slide ${index}`}
              />
            ) : type === "lista" || type === "aviso" ? (
              <ul className={style.contentList}>
                {(Array.isArray(content) ? content : [content]).map(
                  (item, itemIndex) => (
                    <li key={`${index}-${itemIndex}`}>{item}</li>
                  ),
                )}
              </ul>
            ) : (
              <p className={style.contentText}>{content}</p>
            )}
          </div>

          <footer>
            <div className={style.footerImg}>
              {/* <button
                style={{
                  opacity: editorArea ? 0 : 1,
                }}
                className={style.pauseButton}
                onClick={close}
                aria-label="Pausar apresentação"
                title="Pausar apresentação"
              >
                <FontAwesomeIcon icon={faPause} />
              </button> */}

              <img
                src={logo}
                alt=""
                style={{ display: type === "aviso" ? "block" : "none" }}
              />
            </div>
          </footer>
        </div>
      </div>
    </SlideCanvas>
  );
};

export default ApresentacaoCard;
