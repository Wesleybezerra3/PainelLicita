import {
  faCaretLeft,
  faCaretRight,
  faGear,
  faPause,
  faPlay,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import style from "./style.module.css";
import { useContext } from "react";
import { UserContext } from "../../context/Context";

const MenuApresentacao = ({ close, editorArea, proximoSlide, slideAnterior}) => {
  const { pause, setPause, next, setNext } = useContext(UserContext);

  // const handlePause = ()=>{

  // }



  // const slideAnterior = () => {
  //   slideAtual((atual) => (atual === 0 ? slides.length - 1 : atual - 1));
  // };
  return (
    <>
      {editorArea ? null : (
        <div className={style.menuApresentacao}>
          <div className={style.containerBtns}>
            <button
              // style={{
              //   opacity: editorArea ? 0 : 1,
              // }}
              className={style.actionButton}
              onClick={close}
              aria-label="Pausar apresentação"
              title="Pausar apresentação"
            >
              <FontAwesomeIcon icon={faGear} />
            </button>

            <button
              // style={{
              //   opacity: editorArea ? 0 : 1,
              // }}
              className={style.actionButton}
              onClick={slideAnterior}
              aria-label="Pausar apresentação"
              title="Pausar apresentação"
            >
              <FontAwesomeIcon icon={faCaretLeft} />
            </button>

            <button
              // style={{
              //   opacity: editorArea ? 0 : 1,
              // }}
              className={style.actionButton}
              onClick={() => setPause((prev) => !prev)}
              aria-label="Pausar apresentação"
              title="Pausar apresentação"
            >
              <FontAwesomeIcon icon={pause ? faPlay : faPause} />
            </button>

            <button
              // style={{
              //   opacity: editorArea ? 0 : 1,
              // }}
              className={style.actionButton}
              onClick={proximoSlide}
              aria-label="Pausar apresentação"
              title="Pausar apresentação"
            >
              <FontAwesomeIcon icon={faCaretRight} />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default MenuApresentacao;
