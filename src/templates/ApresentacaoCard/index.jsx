import style from "./style.module.css";

import logo from "../../assets/logo.png";
import aviso from "../../assets/aviso.png";
import imgBack from "../../assets/background.png";

import SlideCanvas from "../../components/SlideCanvas.jsx";
import MenuApresentacao from "../../components/MenuApresentacao";

const ApresentacaoCard = ({
  index,
  content,
  imagem,
  title,
  previewImg,
  type,
  view,
  close,
  editorArea,
  proximoSlide,
  slideAnterior,
}) => {
  console.log(
    index,
    content,
    imagem,
    title,
    type,
    view,
    close,
    editorArea,
    proximoSlide,
    slideAnterior,
  );

  const fonteImagem =
    (typeof previewImg === "string" && previewImg) ||
    (typeof imagem === "string" && imagem) ||
    (typeof content === "string" && content) ||
    "";

  const imagemSrc = fonteImagem
    ? fonteImagem.startsWith("blob:") || /^https?:\/\//i.test(fonteImagem)
      ? fonteImagem
      : `http://192.168.88.122:3000${
          fonteImagem.startsWith("/") ? "" : "/"
        }${fonteImagem}`
    : null;

  return (
    <SlideCanvas editorArea={editorArea}>
      <div
        className={`${style.slide} ${
          view ? style.activeS : ""
        } ${editorArea ? style.editorPreview : ""}`}
      >
        <MenuApresentacao
          close={close}
          editorArea={editorArea}
          proximoSlide={proximoSlide}
          slideAnterior={slideAnterior}
        />

        <img src={imgBack} alt="" className={style.imgBack} />

        <div
          className={`${style.slideContent} ${
            view ? style.active : ""
          } ${type === "capa" ? style.coverContent : ""}`}
        >
          <header className={style.slideHeader}>
            <div
              className={style.containerLogo}
              style={{
                display: type === "aviso" ? "none" : "block",
              }}
            >
              <img src={logo} alt="Painel Licita" />
            </div>

            {type !== "capa" && (
              <p
                className={style.headerTitle}
                style={{
                  textAlign: type === "aviso" ? "start" : "",
                }}
              >
                {title}
              </p>
            )}

            <div
              className={style.containerLogo}
              style={{
                display: type === "aviso" ? "block" : "none",
              }}
            >
              <img src={aviso} alt="Aviso" />
            </div>
          </header>

          <div
            className={`${style.slideBody} ${
              type === "imagem" ? style.imageBody : ""
            }`}
          >
            {type === "capa" && <p className={style.slideTitle}>{title}</p>}

            {type === "imagem" ? (
              imagemSrc ? (
                <img
                  className={style.contentImage}
                  src={imagemSrc}
                  alt={title || `Conteúdo do slide ${index}`}
                />
              ) : (
                <p className={style.contentText}>
                  Adicione uma imagem ao slide
                </p>
              )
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
              <img
                src={logo}
                alt=""
                style={{
                  display: type === "aviso" ? "block" : "none",
                }}
              />
            </div>
          </footer>
        </div>
      </div>
    </SlideCanvas>
  );
};

export default ApresentacaoCard;
