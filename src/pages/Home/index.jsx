import { useEffect, useState, useContext } from "react";
import ApresentacaoCard from "../../templates/ApresentacaoCard";
import style from "./style.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlay } from "@fortawesome/free-solid-svg-icons";
import { UserContext } from "../../context/Context";

import imgBack1 from "../../assets/background.png";
import imgBack2 from "../../assets/background2.png";
import { Link } from "react-router-dom";
import tabela from "../../assets/imagem3.png";

const STORAGE_KEY = "painel-licita-apresentacao";
const slides = [
  {
    id: 1,
    title: "LICITAÇÕES E CONTRATOS \n ATENDIMENTO AO CLIENTE",
    content: "",
    type: "capa",
  },
  { id: 2, title: "PREGÕES DA PRÓXIMA SEMANA", type: "imagem",content: tabela },
  {
    id: 3,
    title: "CHAMAMENTOS PÚBLICOS ABERTOS",
    content: [
      "Prefeitura de Coruripe/AL - Prazo: 18/09/2026",
      "Prefeitura de S. G. do Amarante/RN - Prazo: 31/12/2026",
      "Prefeitura de Vitória de S. Antão/PE - Prazo: 04/03/2027",
    ],
    type: "lista",
  },
  {
    id: 4,
    title: "CERTIDÕES PRÓXIMAS DO VENCIMENTO",
    content: [
      "Falência e Comarca - Vencimento: 30/09/2026",
      "Regularidade FGTS - Vencimento: 06/10/2026",
      "SICAF - Vencimento: 06/10/2026",
    ],
    type: "aviso",
  },
  {
    id: 5,
    title: "AVISOS E LEMBRETES O VENCIMENTO",
    content: [
      "Envio de Compliance Moderna - Prazo: 15/09/2026",
      "Férias - Marcelo Silveira - Volta: 21/09/2026",
    ],
    type: "aviso",
  },
];

const Home = () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(slides));
  
  const [slideConfig, setSlideConfig] = useState([]);
  const [index, setIndex] = useState(0);
  const [apresentando, setApresentando] = useState(true);

  const { templateSelect } = useContext(UserContext);

  const qtdSlide = slideConfig.length;

  // Carrega os slides salvos
  useEffect(() => {
    try {
      const data = localStorage.getItem(STORAGE_KEY);

      if (!data) {
        console.log("Nenhum slide salvo.");
        setSlideConfig([]);
        return;
      }

      const slides = JSON.parse(data);

      if (!Array.isArray(slides)) {
        console.error("Os dados salvos não são uma lista de slides.");
        setSlideConfig([]);
        return;
      }

      setSlideConfig(slides);
    } catch (error) {
      console.error("Erro ao carregar os slides:", error);
      setSlideConfig([]);
    }
  }, []);

  // Garante que o índice continue válido
  useEffect(() => {
    if (qtdSlide === 0) {
      setIndex(0);
      return;
    }

    if (index >= qtdSlide) {
      setIndex(0);
    }
  }, [qtdSlide, index]);

  // Reprodução automática
  useEffect(() => {
    if (!apresentando || qtdSlide <= 1) return;

    const intervalo = setInterval(() => {
      setIndex((prev) => (prev + 1) % qtdSlide);
    }, 15000);

    return () => {
      clearInterval(intervalo);
      setIndex(0);
    };
  }, [apresentando, qtdSlide]);

  const slideAtual = slideConfig[index];

  // Enquanto não houver slides
  if (!slideAtual) {
    return (
      <main className={style.slideContainer}>
        <section className={style.container}>
          <div className={`${style.playPanel} ${style.emptyPanel}`}>
            <span className={style.eyebrow}>Painel Licita</span>

            <h1>Nenhum slide cadastrado</h1>
            <div className={style.containerActions}>
              <Link to={"/Editor"}>Abrir editor</Link>
            </div>
            <p className={style.emptyDescription}>
              Crie uma apresentação no editor para começar a exibir os avisos.
            </p>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className={style.slideContainer}>
      <ApresentacaoCard
        key={slideAtual.id ?? slideAtual.index}
        index={slideAtual.id ?? slideAtual.index}
        content={slideAtual.content}
        title={slideAtual.title}
        type={slideAtual.type}
        view={apresentando}
        imgBack={templateSelect === 1 ? imgBack1 : imgBack2}
        close={() => setApresentando((estadoAtual) => !estadoAtual)}
      />

      <section
        className={`${style.container} ${
          apresentando ? style.containerHidden : ""
        }`}
      >
        <div className={style.playPanel}>
          <span className={style.eyebrow}>Painel Licita</span>

          <h1>Apresentação de slide</h1>

          <div className={style.containerActions}>
            <button
              className={style.playButton}
              onClick={() => setApresentando(true)}
              aria-label="Iniciar apresentação"
            >
              <FontAwesomeIcon icon={faPlay} />
              <span>Iniciar apresentação</span>
            </button>
            <Link to={"/Editor"}> Editor</Link>
          </div>

          <span className={style.slideCount}>
            {qtdSlide} slides · reprodução automática
          </span>
        </div>
      </section>
    </main>
  );
};

export default Home;
