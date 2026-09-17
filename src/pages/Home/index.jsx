import { useEffect, useState } from "react";
import ApresentacaoCard from "../../components/ApresentacaoCard";
import style from "./style.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlay } from "@fortawesome/free-solid-svg-icons";
import TemplateModel from "../../components/TemplateModel";
import imgBack1 from "../../assets/background.png";
import imgBack2 from "../../assets/background2.png";
import { useContext } from "react";
import { UserContext } from "../../context/Context";
import tabela from '../../assets/Imagem3.png';

const slideConfig = [
  {
    index: 1,
    title: "",
    content: "LICITAÇÕES E CONTRATOS ATENDIMENTO AO CLIENTE",
  },
  {
    index: 2,
    title: "PREGÕES DA PRÓXIMA SEMANA",
    content: tabela,
  },
  {
    index: 3,
    title: "CHAMAMENTOS PÚBLICOS ABERTOS",
    content: [
      "Prefeitura de Coruripe/AL - Prazo: 18/09/2026",

      "Prefeitura de S. G. do Amarante/RN - Prazo: 31/12/2026",

      "Prefeitura de Vitória de S. Antão/PE - Prazo: 04/03/2027",
    ],
  },
  {
    index: 4,
    title: "CERTIDÕES PRÓXIMAS DO VENCIMENTO",
    content: [
      "Falência e Comarca - Vencimento: 30/09/2026",

      "Regularidade FGTS - Vencimento: 06/10/2026",

      "SICAF - Vencimento: 06/10/2026",
    ],
  },
  {
    index: 5,
    title: "CERTIDÕES PRÓXIMAS DAVISOS E LEMBRETES O VENCIMENTO",
    content: [
      "Envio de  Compliance Moderna - Prazo: 15/09/2026",

      "Férias - Marcelo Silveira - Volta: 21/09/2026",
    ],
  },
];

const Home = () => {
  const [index, setIndex] = useState(0);
  const [apresentando, setApresentando] = useState(true);
  const { templateSelect } = useContext(UserContext);
  const qtdSlide = slideConfig.length;

  useEffect(() => {
    if (!apresentando) return;

    let intervalo;

    intervalo = setInterval(() => {
      setIndex((prev) => (prev + 1) % qtdSlide);
    }, 6000);

    return () => {
      clearInterval(intervalo);
      setIndex(0);
    };
  }, [apresentando, qtdSlide]);

  const slideAtual = slideConfig[index];

  return (
    <>
      <main className={style.slideContainer}>
        <ApresentacaoCard
          key={index}
          index={slideAtual.index}
          content={slideAtual.content}
          title={slideAtual.title}
          view={apresentando}
          imgBack={templateSelect === 1 ? imgBack1 : imgBack2}
          close={() => setApresentando((estadoAtual) => !estadoAtual)}
        />
        <section
          className={`${style.container} ${apresentando ? style.containerHidden : ""}`}
        >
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
            <span className={style.slideCount}>
              {qtdSlide} slides · reprodução automática
            </span>
          </div>
        </section>

        <section
          className={`${style.container} ${apresentando ? style.containerHidden : ""}`}
        >
          <div className={style.templateContainer}>
            <TemplateModel img={imgBack1} index={1} />
            <TemplateModel img={imgBack2} index={2} />
          </div>
        </section>
      </main>
    </>
  );
};

export default Home;
