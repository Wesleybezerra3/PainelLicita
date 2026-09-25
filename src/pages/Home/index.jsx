import { useEffect, useState, useContext } from "react";
import ApresentacaoCard from "../../templates/ApresentacaoCard";
import style from "./style.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlay } from "@fortawesome/free-solid-svg-icons";
import { UserContext } from "../../context/Context";
import logo from "../../assets/logo.png";

import tabela from "../../assets/imagem3.png";
import { Link, useNavigate } from "react-router-dom";
import { buscarInformativos } from "../../services/getInformativos";
import { useQuery } from "@tanstack/react-query";

const STORAGE_KEY = "painel-licita-apresentacao";

// const slidesInit = [
//   {
//     id: 1,
//     title: "LICITAÇÕES E CONTRATOS \n ATENDIMENTO AO CLIENTE",
//     content: "",
//     type: "capa",
//   },
//   {
//     id: 2,
//     title: "PREGÕES DA PRÓXIMA SEMANA",
//     type: "imagem",
//     content: tabela,
//   },
//   {
//     id: 3,
//     title: "CHAMAMENTOS PÚBLICOS ABERTOS",
//     content: [
//       "Prefeitura de Coruripe/AL - Prazo: 18/09/2026",
//       "Prefeitura de S. G. do Amarante/RN - Prazo: 31/12/2026",
//       "Prefeitura de Vitória de S. Antão/PE - Prazo: 04/03/2027",
//     ],
//     type: "lista",
//   },
//   {
//     id: 4,
//     title: "CERTIDÕES PRÓXIMAS DO VENCIMENTO",
//     content: [
//       "Falência e Comarca - Vencimento: 30/09/2026",
//       "Regularidade FGTS - Vencimento: 06/10/2026",
//       "SICAF - Vencimento: 06/10/2026",
//     ],
//     type: "aviso",
//   },
//   {
//     id: 5,
//     title: "AVISOS E LEMBRETES O VENCIMENTO",
//     content: [
//       "Envio de Compliance Moderna - Prazo: 15/09/2026",
//       "Férias - Marcelo Silveira - Volta: 21/09/2026",
//     ],
//     type: "aviso",
//   },
// ];

const Home = () => {

  const {setSlidesInit} = useContext(UserContext);
  

  const { apresentando, setApresentando } = useContext(UserContext);
  const navigate = useNavigate();

  // =========================
  // INICIAR APRESENTAÇÃO
  // =========================

 const iniciarApresentacao = async () => {
  try {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen();
    }

    setApresentando(true);
    navigate("/informativo");

  } catch (error) {
    console.error(
      "Não foi possível entrar em tela cheia:", 
      error
    );
  }
};

  // =========================
  // APRESENTAÇÃO
  // =========================

  return (
    <main className={style.slideContainer}>
      {/* <ApresentacaoCard
        index={slideAtual.id}
        content={slideAtual.content}
        title={slideAtual.title}
        type={slideAtual.type}
        view={apresentando}
        imgBack={
          templateSelect === 1
            ? imgBack1
            : imgBack2
        }
        close={sairDaApresentacao}
      /> */}

      <section className={style.container}>
        <div className={style.playPanel}>
          <div className={style.headerPainel}>
            <img src={logo} alt="" />
            <p className={style.eyebrow}>Painel Informativo</p>
          </div>

          <h1>Apresentação de Informativo</h1>

          <div className={style.containerActions}>
            <button
              className={style.playButton}
              onClick={iniciarApresentacao}
              aria-label="Iniciar Informativo"
            >
              <FontAwesomeIcon icon={faPlay} />
              <span>Iniciar Informativo</span>
            </button>

            <Link to="/Editor">Editor</Link>
          </div>

          <span className={style.slideCount}>
            {/* {qtdSlide} slides · reprodução automática */}
          </span>
        </div>
      </section>
    </main>
  );
};

export default Home;
