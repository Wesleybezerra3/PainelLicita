import { useContext, useEffect, useState } from "react";
import { UserContext } from "../../context/Context";
import ApresentacaoCard from "../../templates/ApresentacaoCard";
import imgBack1 from "../../assets/background.png";
import style from "./style.module.css";
import { useNavigate } from "react-router-dom";

const STORAGE_KEY = "painel-licita-apresentacao";

const Apresentacao = () => {
  const { apresentando, setApresentando, slidesInit, pause, setPause } =
    useContext(UserContext);

  const navigate = useNavigate();

  const [slideConfig, setSlideConfig] = useState(slidesInit);
  const [index, setIndex] = useState(0);

  const qtdSlide = slideConfig.length;

  // =========================
  // CARREGAR SLIDES
  // =========================

  // useEffect(() => {
  //   try {
  //     const data = localStorage.getItem(STORAGE_KEY);

  //     if (!data) {
  //       localStorage.setItem(STORAGE_KEY, JSON.stringify(slidesInit));

  //       setSlideConfig(slidesInit);
  //       return;
  //     }

  //     const slides = JSON.parse(data);

  //     if (!Array.isArray(slides)) {
  //       console.error("Os dados salvos não são uma lista de slides.");
  //       setSlideConfig([]);
  //       return;
  //     }

  //     setSlideConfig(slides);
  //   } catch (error) {
  //     console.error("Erro ao carregar os slides:", error);
  //     setSlideConfig([]);
  //   }
  // }, [slidesInit]);

  // =========================
  // VALIDAR ÍNDICE
  // =========================

  useEffect(() => {
    if (qtdSlide === 0) {
      setIndex(0);
      return;
    }

    if (index >= qtdSlide) {
      setIndex(0);
    }
  }, [qtdSlide, index]);

  // =========================
  // SAIR DA APRESENTAÇÃO
  // =========================

  const sairDaApresentacao = async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      }

      setApresentando(false);
      setIndex(0);
      setPause(false);
      navigate("/Editor");
    } catch (error) {
      console.error("Não foi possível sair da tela cheia:", error);
    }
  };

  // =========================
  // PRÓXIMO SLIDE
  // =========================

  const proximoSlide = () => {
    setIndex((atual) => (atual === qtdSlide - 1 ? 0 : atual + 1));
  };

  const slideAnterior = () => {
    setIndex((atual) => (atual === 0 ? qtdSlide - 1 : atual - 1));
  };

  // =========================
  // REPRODUÇÃO AUTOMÁTICA
  // =========================

  useEffect(() => {
    const time = Number(localStorage.getItem("time")) || 15;

    if (!apresentando || qtdSlide <= 1 || pause) {
      return;
    }

    const intervalo = setInterval(() => {
      setIndex((prev) => (prev + 1) % qtdSlide);
    }, time * 1000);

    return () => {
      clearInterval(intervalo);
    };
  }, [apresentando, qtdSlide, pause]);

  // =========================
  // SLIDE ATUAL
  // =========================

  const slideAtual = slideConfig[index];
  console.log(slideAtual);

   useEffect(() => {
    if (!apresentando) {
      navigate("/");
    }
  }, [apresentando]);

  if (!slideAtual) {
    navigate("/");
    return null;
  }
 

  return (
    <div className={style.slideContainer}>
      <ApresentacaoCard
        index={slideAtual?.indice}
        content={
          slideAtual?.content ||
          slideAtual?.lista ||
          slideAtual?.imagem ||
          slideAtual?.texto
        }
        imagem={slideAtual?.preview}
        title={slideAtual?.titulo}
        type={slideAtual?.tipo}
        view={true}
        editorArea={false}
        close={sairDaApresentacao}
        proximoSlide={proximoSlide}
        slideAnterior={slideAnterior}
      />
    </div>
  );
};

export default Apresentacao;
