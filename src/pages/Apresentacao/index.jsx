import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

import { UserContext } from "../../context/Context";
import ApresentacaoCard from "../../templates/ApresentacaoCard";
import { buscarInformativosById } from "../../services/getInformativoById";

import style from "./style.module.css";

const Apresentacao = () => {
  const { apresentando, setApresentando, pause, setPause } =
    useContext(UserContext);

  const navigate = useNavigate();

  /*
  |--------------------------------------------------------------------------
  | ID DA ROTA
  |--------------------------------------------------------------------------
  */

  const { id } = useParams();
  console.log(id);

  /*
  |--------------------------------------------------------------------------
  | BUSCAR INFORMATIVO
  |--------------------------------------------------------------------------
  */

  const {
    data: informativo,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["informativo", id],
    queryFn: () => buscarInformativosById(id),
    enabled: !!id,
  });

  /*
  |--------------------------------------------------------------------------
  | ESTADO
  |--------------------------------------------------------------------------
  */

  const [slideConfig, setSlideConfig] = useState([]);
  const [index, setIndex] = useState(0);

  /*
  |--------------------------------------------------------------------------
  | CARREGAR SLIDES DA API
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    if (!informativo) {
      return;
    }

    console.log("Informativo recebido:", informativo);

    const slides = (informativo?.informativoById.slides || []).map((slide) => ({
      id: slide.id,

      indice: slide.indice,

      titulo: slide.titulo || "",

      tipo: slide.tipo || "texto",

      texto: slide.texto || "",

      lista: slide.lista || [],

      imagem: slide.imagem || null,

      /*
       * Mantemos content para facilitar o uso
       * do ApresentacaoCard.
       */
      content:
        slide.tipo === "lista" || slide.tipo === "aviso"
          ? slide.lista || []
          : slide.texto || "",
    }));

    setSlideConfig(slides);
    setIndex(0);
  }, [informativo]);

  /*
  |--------------------------------------------------------------------------
  | QUANTIDADE DE SLIDES
  |--------------------------------------------------------------------------
  */

  const qtdSlide = slideConfig.length;

  /*
  |--------------------------------------------------------------------------
  | VALIDAR ÍNDICE
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    if (qtdSlide === 0) {
      setIndex(0);
      return;
    }

    if (index >= qtdSlide) {
      setIndex(0);
    }
  }, [qtdSlide, index]);

  /*
  |--------------------------------------------------------------------------
  | SAIR DA APRESENTAÇÃO
  |--------------------------------------------------------------------------
  */

  const sairDaApresentacao = async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      }

      // setApresentando(false);
      setIndex(0);
      setPause(false);

      /*
       * Volta para o editor DO MESMO informativo.
       */
      navigate(`/editor/${id}`);
    } catch (error) {
      console.error("Não foi possível sair da tela cheia:", error);
    }
  };

  /*
  |--------------------------------------------------------------------------
  | PRÓXIMO SLIDE
  |--------------------------------------------------------------------------
  */

  const proximoSlide = () => {
    if (qtdSlide === 0) {
      return;
    }

    setIndex((atual) => (atual === qtdSlide - 1 ? 0 : atual + 1));
  };

  /*
  |--------------------------------------------------------------------------
  | SLIDE ANTERIOR
  |--------------------------------------------------------------------------
  */

  const slideAnterior = () => {
    if (qtdSlide === 0) {
      return;
    }

    setIndex((atual) => (atual === 0 ? qtdSlide - 1 : atual - 1));
  };

  /*
  |--------------------------------------------------------------------------
  | REPRODUÇÃO AUTOMÁTICA
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    const time =
      Number(informativo?.tempo_exibicao) ||
      Number(localStorage.getItem("time")) ||
      15;

    if (!apresentando || qtdSlide <= 1 || pause) {
      return;
    }

    const intervalo = setInterval(() => {
      setIndex((prev) => (prev + 1) % qtdSlide);
    }, time * 100);

    return () => {
      clearInterval(intervalo);
    };
  }, [apresentando, qtdSlide, pause, informativo]);

  /*
  |--------------------------------------------------------------------------
  | REDIRECIONAR SE NÃO ESTIVER APRESENTANDO
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    if (!apresentando) {
      navigate("/");
    }
  }, [apresentando, navigate]);

  /*
  |--------------------------------------------------------------------------
  | LOADING
  |--------------------------------------------------------------------------
  */

  if (isLoading) {
    return (
      <div className={style.slideContainer}>
        <p>Carregando informativo...</p>
      </div>
    );
  }

  /*
  |--------------------------------------------------------------------------
  | ERRO
  |--------------------------------------------------------------------------
  */

  if (isError) {
    console.error("Erro ao carregar informativo:", error);

    return (
      <div className={style.slideContainer}>
        <p>Não foi possível carregar o informativo.</p>

        <button type="button" onClick={() => navigate("/")}>
          Voltar
        </button>
      </div>
    );
  }

  /*
  |--------------------------------------------------------------------------
  | SLIDE ATUAL
  |--------------------------------------------------------------------------
  */

  const slideAtual = slideConfig[index];

  /*
  |--------------------------------------------------------------------------
  | NENHUM SLIDE
  |--------------------------------------------------------------------------
  */

  if (!slideAtual) {
    return (
      <div className={style.slideContainer}>
        <p>Este informativo não possui slides.</p>

        <button type="button" onClick={() => navigate(`/editor/${id}`)}>
          Voltar para o editor
        </button>
      </div>
    );
  }

  /*
  |--------------------------------------------------------------------------
  | RENDER
  |--------------------------------------------------------------------------
  */

  return (
    <div className={style.slideContainer}>
      <ApresentacaoCard
        index={slideAtual.indice}
        content={slideAtual.content || slideAtual.imagem ||slideAtual.lista || slideAtual.texto}
        imagem={slideAtual.imagem}
        title={slideAtual.titulo}
        type={slideAtual.tipo}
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
