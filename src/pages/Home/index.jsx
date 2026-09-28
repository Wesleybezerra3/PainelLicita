import { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPlay,
  faHouse,
  faDisplay,
  faPen,
  faPlus,
  faArrowRight,
  faLayerGroup,
  faFileLines,
  faBars,
} from "@fortawesome/free-solid-svg-icons";

import { UserContext } from "../../context/Context";
import ApresentacaoCard from "../../templates/ApresentacaoCard";
import style from "./style.module.css";
import logo from "../../assets/logo.png";
import { useQuery } from "@tanstack/react-query";
import { buscarInformativos } from "../../services/getInformativos";

const Home = () => {
    const {
    data = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["informativos"],
    queryFn: buscarInformativos,
    
  });
  

  const { informativos, setSlidesInit, setApresentando } =
    useContext(UserContext);

  const navigate = useNavigate();

  const [informativoAtivo, setInformativoAtivo] = useState(informativos[0]);
  const slidesAtivos = informativoAtivo?.slides || [];

  useEffect(() => {
    setInformativoAtivo(informativos[0] || null);
  }, [informativos]);

  // Converte os dados da API para o formato usado pela apresentação
  const prepararSlides = (informativo) => {
    return (informativo?.slides || []).map((slide) => ({
      id: slide.id,
      index: slide.indice,
      title: slide.titulo,
      type: slide.tipo,
      content:
        slide.content ?? slide.lista ?? slide.imagem ?? slide.texto ?? "",
      imagem: slide.imagem,
      lista: slide.lista,
      texto: slide.texto,
    }));
  };

  const iniciarApresentacao = async (informativo) => {
    if (!informativo?.slides?.length) return;

    setSlidesInit(prepararSlides(informativo));

    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      }
    } catch (error) {
      console.error("Não foi possível entrar em tela cheia:", error);
    }
    console.log("id:", informativo?.id);
    setApresentando(true);
    navigate(`/informativo/${informativo?.id}`);
  };

  const renderPreview = (informativo) => {
    const slide = informativo?.slides?.[0];

    if (!slide) {
      return (
        <div className={style.emptyPreview}>
          <FontAwesomeIcon icon={faFileLines} />
          <span>Sem slides cadastrados</span>
        </div>
      );
    }

    return (
      <div className={style.cardPreview}>
        <ApresentacaoCard
          index={slide.indice}
          content={
            slide.content ?? slide.lista ?? slide.imagem ?? slide.texto ?? ""
          }
          imagem={slide.imagem}
          title={slide.titulo}
          type={slide.tipo}
          view={true}
          editorArea={true}
        />
      </div>
    );
  };

  return (
    <div className={style.dashboard}>
      {/* SIDEBAR */}
      <aside className={style.sidebar}>
        <div className={style.brand}>
          <img src={logo} alt="Painel Licita" />
          <div className={style.brandText}>
            <strong>CDEL</strong>
            <span>Painel Informativo</span>
          </div>
        </div>

        <nav className={style.navigation}>
          <span className={style.navLabel}>MENU</span>

          <Link to="/" className={`${style.navItem} ${style.active}`}>
            <FontAwesomeIcon icon={faHouse} />
            <span>Início</span>
          </Link>

          <a href="#informativos" className={style.navItem}>
            <FontAwesomeIcon icon={faDisplay} />
            <span>Informativos</span>
          </a>

          <Link
            to={`/editor/${informativoAtivo?.id}`}
            className={style.navItem}
          >
            <FontAwesomeIcon icon={faPen} />
            <span>Editor</span>
          </Link>
        </nav>

        <div className={style.sidebarFooter}>
          <span className={style.onlineDot} />
          <span>Sistema online</span>
        </div>
      </aside>

      {/* CONTEÚDO PRINCIPAL */}
      <main className={style.main}>
        {/* <header className={style.topbar}>
          <div className={style.mobileBrand}>
            <img src={logo} alt="" />
            <strong>Painel Licita</strong>
          </div>

          <button
            type="button"
            className={style.mobileMenu}
            aria-label="Abrir menu"
            onClick={() => navigate("/")}
          >
            <FontAwesomeIcon icon={faBars} />
          </button>

          <div className={style.breadcrumb}>
            Painel <span>/</span> Início
          </div>

          <div className={style.profile}>
            <span>WB</span>
          </div>
        </header> */}

        <div className={style.content}>
          {/* TÍTULO E AÇÃO PRINCIPAL */}
          <section className={style.welcome}>
            <div>
              <span className={style.eyebrow}>PAINEL INFORMATIVO</span>
              <h1>Apresentação de Informativos</h1>
              <p>
                Gerencie seus conteúdos, visualize seus informativos e inicie
                uma apresentação em tela cheia.
              </p>
            </div>

            <button
              type="button"
              className={style.primaryButton}
              disabled={!slidesAtivos.length}
              onClick={() => iniciarApresentacao(informativoAtivo)}
            >
              <span className={style.playIcon}>
                <FontAwesomeIcon icon={faPlay} />
              </span>
              <span className={style.buttonText}>
                <strong>Iniciar apresentação</strong>
                <small>Tela cheia · Automático</small>
              </span>
            </button>
          </section>

          {/* INFORMATIVO EM DESTAQUE */}
          <section className={style.featured}>
            <div className={style.featuredPreview}>
              {informativoAtivo ? (
                renderPreview(informativoAtivo)
              ) : (
                <div className={style.emptyPreview}>
                  Nenhum informativo cadastrado
                </div>
              )}
            </div>

            <div className={style.featuredInfo}>
              <span className={style.status}>
                <span className={style.onlineDot} />
                EM DESTAQUE
              </span>

              <h2>{informativoAtivo?.nome || "Nenhum informativo"}</h2>

              <div className={style.featuredMeta}>
                <FontAwesomeIcon icon={faFileLines} />
                <span>
                  {slidesAtivos.length}{" "}
                  {slidesAtivos.length === 1 ? "slide" : "slides"}
                </span>
              </div>
              <p>
                Tempo de exibição:{" "}
                <span className={style.marketTime}>
                  {" "}
                  {informativoAtivo?.tempo_exibicao} Seg.
                </span>
              </p>
              <p>
                {informativoAtivo
                  ? "Visualize e reproduza este informativo na tela de apresentação."
                  : "Crie seu primeiro informativo para começar."}
              </p>

              {informativoAtivo && (
                <div className={style.containerBtnsDes}>
                  <button
                    type="button"
                    className={style.textButton}
                    onClick={() => iniciarApresentacao(informativoAtivo)}
                  >
                    Ver apresentação
                    <FontAwesomeIcon icon={faArrowRight} />
                  </button>
                  <Link
                    to={`/editor/${informativoAtivo?.id}`}
                    className={style.textButtonA}
                  >
                    Editar
                    <FontAwesomeIcon icon={faPen} />
                  </Link>
                </div>
              )}
            </div>
          </section>

          {/* LISTA DE INFORMATIVOS */}
          <section className={style.informativosSection} id="informativos">
            <div className={style.sectionHeader}>
              <div>
                <h2>Seus informativos</h2>
                <p>Gerencie os informativos cadastrados no sistema.</p>
              </div>

              <Link to={`/editor/${0}`} className={style.outlineButton}>
                <FontAwesomeIcon icon={faPlus} />
                Novo informativo
              </Link>
            </div>

            {informativos.length > 0 ? (
              <div className={style.informativosGrid}>
                {informativos.map((informativo, index) => (
                  <article
                    className={`${style.informativoCard} ${
                      informativoAtivo?.id === informativo.id
                        ? style.informativoCardActive
                        : ""
                    }`}
                    key={informativo.id}
                    onClick={() => setInformativoAtivo(informativo)}
                  >
                    <div className={style.informativoPreview}>
                      {renderPreview(informativo)}
                    </div>

                    <div className={style.informativoDetails}>
                      <div className={style.informativoTitle}>
                        <h3>{informativo.nome}</h3>

                        {informativoAtivo?.id === informativo.id && (
                          <span className={style.activeBadge}>Destaque</span>
                        )}
                      </div>

                      <span className={style.slideDescription}>
                        {informativo.slides?.length || 0}{" "}
                        {informativo.slides?.length === 1 ? "slide" : "slides"}
                      </span>

                      <div className={style.cardActions}>
                        <button
                          type="button"
                          className={style.cardPlay}
                          disabled={!informativo.slides?.length}
                          onClick={(event) => {
                            event.stopPropagation();
                            iniciarApresentacao(informativo);
                          }}
                        >
                          <FontAwesomeIcon icon={faPlay} />
                          Apresentar
                        </button>

                        <Link
                          to={`/editor/${informativo.id}`}
                          className={style.cardEdit}
                          aria-label={`Editar ${informativo.nome}`}
                          onClick={(event) => event.stopPropagation()}
                        >
                          <FontAwesomeIcon icon={faPen} />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className={style.emptyState}>
                <FontAwesomeIcon icon={faFileLines} />
                <h3>Nenhum informativo cadastrado</h3>
                <p>Crie seu primeiro informativo para exibi-lo no painel.</p>
                <Link to="/Editor" className={style.primaryButton}>
                  <FontAwesomeIcon icon={faPlus} />
                  Criar informativo
                </Link>
              </div>
            )}
          </section>
        </div>
      </main>

      {/* PAINEL LATERAL DIREITO */}
      <aside className={style.rightPanel}>
        {/* <section className={style.widget}>
          <h2>Resumo</h2>

          <div className={style.metric}>
            <div className={`${style.metricIcon} ${style.greenIcon}`}>
              <FontAwesomeIcon icon={faDisplay} />
            </div>
            <div className={style.metricText}>
              <span>Informativos cadastrados</span>
              <strong>{informativos.length}</strong>
            </div>
          </div>

          <div className={style.metric}>
            <div className={`${style.metricIcon} ${style.purpleIcon}`}>
              <FontAwesomeIcon icon={faLayerGroup} />
            </div>
            <div className={style.metricText}>
              <span>Total de slides</span>
              <strong>{totalSlides}</strong>
            </div>
          </div>

          <div className={style.metric}>
            <div className={`${style.metricIcon} ${style.blueIcon}`}>
              <FontAwesomeIcon icon={faFileLines} />
            </div>
            <div className={style.metricText}>
              <span>Slides no destaque</span>
              <strong>{slidesAtivos.length}</strong>
            </div>
          </div>
        </section> */}

        <section className={style.widget}>
          <h2>Ações rápidas</h2>

          <Link to={`/editor/${0}`} className={style.quickAction}>
            <FontAwesomeIcon icon={faPlus} />
            <span>Novo informativo</span>
          </Link>

          <Link to="/editor/0" className={style.quickAction}>
            <FontAwesomeIcon icon={faPen} />
            <span>Abrir editor</span>
          </Link>

          <a href="#informativos" className={style.quickAction}>
            <FontAwesomeIcon icon={faDisplay} />
            <span>Ver informativos</span>
          </a>
        </section>

        <section className={style.widget}>
          <div className={style.widgetHeader}>
            <h2>Últimos informativos</h2>
            <a href="#informativos">
              Ver todos <FontAwesomeIcon icon={faArrowRight} />
            </a>
          </div>
          <div className={style.recentList}>
            {informativos.map((informativo) => {
              const ativo = informativoAtivo?.id === informativo.id;

              return (
                <div
                  className={`${style.recentItem} ${
                    ativo ? style.recentItemActive : ""
                  }`}
                  key={informativo.id}
                  onClick={() => setInformativoAtivo(informativo)}
                >
                  <div className={style.recentThumb}>
                    <FontAwesomeIcon icon={faFileLines} />
                  </div>

                  <div className={style.recentText}>
                    <strong>{informativo.nome}</strong>

                    <span>
                      {informativo.slides?.length || 0}{" "}
                      {informativo.slides?.length === 1 ? "slide" : "slides"}
                    </span>
                  </div>

                  <span
                    className={`${style.recentDot} ${
                      ativo ? style.recentDotActive : ""
                    }`}
                  />
                </div>
              );
            })}

            {informativos.length === 0 && (
              <p className={style.noRecent}>Nenhum informativo disponível.</p>
            )}
          </div>
        </section>
      </aside>
    </div>
  );
};

export default Home;
