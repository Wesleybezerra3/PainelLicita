import { useEffect, useState } from "react";
import ApresentacaoCard from "../../components/ApresentacaoCard";
import style from './style.module.css'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlay } from "@fortawesome/free-solid-svg-icons";
import TemplateModel from "../../components/TemplateModel";
import imgBack1 from '../../assets/background.png';
import imgBack2 from '../../assets/background2.png';
import { useContext } from "react";
import { UserContext } from "../../context/Context";


const slideConfig = [
  {
    index: 1,
    text: "Texto1",
  },
  {
    index: 2,
    text: "Texto2",
  },
  {
    index: 3,
    text: "Texto3",
  },
];

const Home = () => {
  const [index, setIndex] = useState(0);
  const [apresentando, setApresentando] = useState(false);
  const {templateSelect} = useContext(UserContext)
  const qtdSlide = slideConfig.length;

  useEffect(() => {
    if (!apresentando) return;

    let intervalo;

   
      intervalo = setInterval(() => {
        setIndex((prev) => (prev + 1) % qtdSlide);
      }, 4000);
   
    return () => {
      clearInterval(intervalo);
    };
  }, [apresentando, qtdSlide]);

  const slideAtual = slideConfig[index];

  return (
    <><main className={style.slideContainer}>
          <ApresentacaoCard
              key={index}
              index={slideAtual.index}
              texto={slideAtual.text}
              view={apresentando}
              imgBack={templateSelect ===1 ?imgBack1:imgBack2}
              close={() => setApresentando((estadoAtual) => !estadoAtual)}
            />
          <section className={`${style.container} ${apresentando ? style.containerHidden : ""}`}>
            <div className={style.playPanel}>
              <span className={style.eyebrow}>Painel Licita</span>
              <h1>Apresentação de slide</h1>
              {/* <p className={style.description}>
                Uma visão rápida e organizada para acompanhar cada etapa.
              </p> */}
              <button
                className={style.playButton}
                onClick={() => setApresentando(true)}
                aria-label="Iniciar apresentação"
              >
                <FontAwesomeIcon icon={faPlay} />
                <span>Iniciar apresentação</span>
              </button>
              <span className={style.slideCount}>{qtdSlide} slides · reprodução automática</span>
            </div>
          </section>

          <section className={style.container} >
            <div className={style.templateContainer}>
                <TemplateModel img={imgBack1} index={1}/>
                <TemplateModel img={imgBack2} index={2}/>
            </div>
          </section>
    </main>
    </>
  );
};

export default Home;
