import style from "./style.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPause } from "@fortawesome/free-solid-svg-icons";
import { useContext } from "react";
import { UserContext } from "../../context/Context";

const TemplateModel = ({ img,index = 1 }) => {
    const {setTemplateSelect} = useContext(UserContext);
  return (
    <>
      <div className={style.containerTemplate} onClick={()=>setTemplateSelect(index)}>
        <img src={img} alt="" />

        <div className={style.slideContent}>
          <header className={style.slideHeader}>
            <span className={style.brand}>PAINEL LICITA</span>
            <button
              className={style.pauseButton}
            //   onClick={close}
              aria-label="Pausar apresentação"
              title="Pausar apresentação"
            >
              <FontAwesomeIcon icon={faPause} />
            </button>
          </header>

          <div className={style.slideBody}>
            <span className={style.slideNumber}>
              SLIDE 1
            </span>
            <p className={style.slideTitle}>Texto 1</p>
          </div>
        </div> 
      </div>
    </>
  );
};
export default TemplateModel;
