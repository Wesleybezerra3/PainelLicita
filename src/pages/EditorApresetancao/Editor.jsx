import { useContext, useEffect, useState } from "react";

import { DndContext, closestCenter } from "@dnd-kit/core";

import {
  SortableContext,
  verticalListSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";

import {
  restrictToVerticalAxis,
  restrictToParentElement,
} from "@dnd-kit/modifiers";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faArrowLeft,
  faCheck,
  faFloppyDisk,
  faImage,
  faList,
  faPlay,
  faPlus,
  faTrash,
  faWarning,
} from "@fortawesome/free-solid-svg-icons";

import { Link, useNavigate, useParams } from "react-router-dom";

import { useQuery } from "@tanstack/react-query";

import style from "./style.module.css";

import ApresentacaoCard from "../../templates/ApresentacaoCard";
import SortableSlide from "../../components/Sortable/SortablesSlide";

import { UserContext } from "../../context/Context";
import api from "../../services/api";
import { buscarInformativosById } from "../../services/getInformativoById";

/*
|--------------------------------------------------------------------------
| MOCK DO NOVO INFORMATIVO
|--------------------------------------------------------------------------
*/

const MOCK_NOVO_INFORMATIVO = {
  id: 0,

  nome: "Novo informativo",

  tempo_exibicao: 15,

  slides: [
    {
      id: "new-1",

      indice: 1,

      titulo: "LICITAÇÕES E CONTRATOS",

      tipo: "capa",

      texto: "",

      lista: null,

      imagem: null,
    },

    {
      id: "new-2",

      indice: 2,

      titulo: "PREGÕES DA PRÓXIMA SEMANA",

      tipo: "lista",

      texto: null,

      lista: [
        "Pregão eletrônico",
        "Contratações públicas",
        "Novas oportunidades",
      ],

      imagem: null,
    },

    {
      id: "new-3",

      indice: 3,

      titulo: "AVISO",

      tipo: "aviso",

      texto: null,

      lista: ["Acompanhe os novos editais"],

      imagem: null,
    },
  ],
};

const Editor = () => {
  const { setApresentando } = useContext(UserContext);

  const navigate = useNavigate();

  const { id } = useParams();

  /*
  |--------------------------------------------------------------------------
  | MODO
  |--------------------------------------------------------------------------
  */

  const isNovoInformativo = String(id) === "0";

  /*
  |--------------------------------------------------------------------------
  | BUSCAR INFORMATIVO
  |--------------------------------------------------------------------------
  */

  const {
    data: informativoApi,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["informativo", id],

    queryFn: () => buscarInformativosById(id),

    enabled: !!id && !isNovoInformativo,
  });

  /*
  |--------------------------------------------------------------------------
  | INFORMATIVO ATUAL
  |--------------------------------------------------------------------------
  */

  const informativo = isNovoInformativo
    ? MOCK_NOVO_INFORMATIVO
    : informativoApi;

  /*
  |--------------------------------------------------------------------------
  | NORMALIZAÇÃO
  |--------------------------------------------------------------------------
  */

  const normalizarSlides = (slides) => {
    return (slides || []).map((slide) => ({
      id: slide.id,

      indice: slide.indice,

      title: slide.titulo || "",

      type: slide.tipo || "texto",

      content:
        slide.tipo === "lista" || slide.tipo === "aviso"
          ? slide.lista || []
          : slide.texto || "",

      imagem: slide.imagem || null,

      file: null,
    }));
  };

  /*
  |--------------------------------------------------------------------------
  | ESTADO
  |--------------------------------------------------------------------------
  */

  const [slides, setSlides] = useState([]);

  const [selectedId, setSelectedId] = useState(null);

  const [savedMessage, setSavedMessage] = useState("");

  const [timeInfo, setTimeInfo] = useState("15");
  console.log(timeInfo)

  /*
  |--------------------------------------------------------------------------
  | CARREGAR DADOS
  |--------------------------------------------------------------------------
  */

useEffect(() => {
  if (!informativo) {
    return;
  }

  console.log("Informativo:", informativo);

  const slidesApi =
    informativo?.informativoById?.slides ||
    informativo?.slides ||
    [];

  const novosSlides = normalizarSlides(slidesApi);

  setSlides(novosSlides);

  if (novosSlides.length > 0) {
    setSelectedId(novosSlides[0].id);
  }

  const tempo =
    informativo?.informativoById?.tempo_exibicao ??
    informativo?.tempo_exibicao ??
    15;

  setTimeInfo(String(tempo));
}, [informativo]);

  /*
  |--------------------------------------------------------------------------
  | SLIDE SELECIONADO
  |--------------------------------------------------------------------------
  */

  const selectedSlide = slides.find((slide) => slide.id === selectedId);

  /*
  |--------------------------------------------------------------------------
  | GARANTIR SLIDE SELECIONADO
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    if (slides.length > 0 && !slides.some((slide) => slide.id === selectedId)) {
      setSelectedId(slides[0].id);
    }
  }, [slides, selectedId]);

  /*
  |--------------------------------------------------------------------------
  | INICIAR APRESENTAÇÃO
  |--------------------------------------------------------------------------
  */

  const iniciarApresentacao = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      }

      setApresentando(true);

      navigate(`/informativo/${id}`);
    } catch (error) {
      console.error("Não foi possível entrar em tela cheia:", error);
    }
  };

  /*
  |--------------------------------------------------------------------------
  | ATUALIZAR SLIDE
  |--------------------------------------------------------------------------
  */

  const updateSelectedSlide = (field, value) => {
    setSlides((currentSlides) =>
      currentSlides.map((slide) =>
        slide.id === selectedId
          ? {
              ...slide,
              [field]: value,
            }
          : slide,
      ),
    );
  };

  /*
  |--------------------------------------------------------------------------
  | ATUALIZAR CONTEÚDO
  |--------------------------------------------------------------------------
  */

  const updateContent = (value) => {
    if (!selectedSlide) {
      return;
    }

    updateSelectedSlide(
      "content",

      selectedSlide.type === "lista"
        ? value
            .split(",")
            .map((item) => item.trim())
            .filter(Boolean)
        : value,
    );
  };

  /*
  |--------------------------------------------------------------------------
  | IMAGEM
  |--------------------------------------------------------------------------
  */

  const handleImageChange = (event) => {
    const [file] = event.target.files;

    if (!file) {
      return;
    }

    const previewUrl = URL.createObjectURL(file);

    setSlides((currentSlides) =>
      currentSlides.map((slide) =>
        slide.id === selectedId
          ? {
              ...slide,
              file,
              imagem: previewUrl,
            }
          : slide,
      ),
    );
  };

  /*
  |--------------------------------------------------------------------------
  | ALTERAR TIPO
  |--------------------------------------------------------------------------
  */

  const handleTypeChange = (type) => {
    if (!selectedSlide) {
      return;
    }

    let content = "";

    if (type === "texto") {
      content = "Escreva o conteúdo deste slide.";
    }

    if (type === "lista") {
      content = ["Adicione os itens da lista..."];
    }

    if (type === "capa") {
      content = "";
    }

    if (type === "imagem") {
      content = "";
    }

    if (type === "aviso") {
      content = ["Adicione os itens do aviso..."];
    }

    setSlides((currentSlides) =>
      currentSlides.map((slide) =>
        slide.id === selectedId
          ? {
              ...slide,

              type,

              content,

              file: null,

              imagem: type === "imagem" ? slide.imagem : null,
            }
          : slide,
      ),
    );
  };

  /*
  |--------------------------------------------------------------------------
  | LISTA
  |--------------------------------------------------------------------------
  */

  const updateListItem = (itemIndex, value) => {
    if (!selectedSlide) {
      return;
    }

    const nextContent = [
      ...(Array.isArray(selectedSlide.content) ? selectedSlide.content : [""]),
    ];

    nextContent[itemIndex] = value;

    updateSelectedSlide("content", nextContent);
  };

  const addListItem = () => {
    if (!selectedSlide) {
      return;
    }

    const content = Array.isArray(selectedSlide.content)
      ? selectedSlide.content
      : [];

    if (content.length >= 4) {
      return;
    }

    updateSelectedSlide("content", [...content, ""]);
  };

  const removeListItem = (itemIndex) => {
    if (!selectedSlide) {
      return;
    }

    const content = Array.isArray(selectedSlide.content)
      ? selectedSlide.content
      : [];

    if (content.length <= 1) {
      updateSelectedSlide("content", [""]);

      return;
    }

    updateSelectedSlide(
      "content",

      content.filter((_, index) => index !== itemIndex),
    );
  };

  /*
  |--------------------------------------------------------------------------
  | ADICIONAR SLIDE
  |--------------------------------------------------------------------------
  */

  const addSlide = () => {
    const newSlide = {
      id: `new-${Date.now()}`,

      indice: slides.length + 1,

      title: "NOVO SLIDE",

      content: "Escreva o conteúdo deste slide.",

      type: "texto",

      imagem: null,

      file: null,
    };

    setSlides((currentSlides) => [...currentSlides, newSlide]);

    setSelectedId(newSlide.id);
  };

  /*
  |--------------------------------------------------------------------------
  | EXCLUIR SLIDE
  |--------------------------------------------------------------------------
  */

  const removeSelectedSlide = () => {
    if (!selectedSlide || slides.length === 1) {
      return;
    }

    const selectedIndex = slides.findIndex((slide) => slide.id === selectedId);

    const nextSlides = slides.filter((slide) => slide.id !== selectedId);

    setSlides(nextSlides);

    const nextSelectedIndex = Math.max(0, selectedIndex - 1);

    setSelectedId(nextSlides[nextSelectedIndex].id);
  };

  /*
  |--------------------------------------------------------------------------
  | DRAG AND DROP
  |--------------------------------------------------------------------------
  */

  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (!over || active.id === over.id) {
      return;
    }

    setSlides((currentSlides) => {
      const oldIndex = currentSlides.findIndex(
        (slide) => slide.id === active.id,
      );

      const newIndex = currentSlides.findIndex((slide) => slide.id === over.id);

      if (oldIndex === -1 || newIndex === -1) {
        return currentSlides;
      }

      return arrayMove(currentSlides, oldIndex, newIndex);
    });
  };

  /*
  |--------------------------------------------------------------------------
  | SALVAR
  |--------------------------------------------------------------------------
  */

  const handleSave = async () => {
    try {
      const formData = new FormData();

      /*
        |--------------------------------------------------------------
        | INFORMATIVO
        |--------------------------------------------------------------
        */

      // if (!isNovoInformativo) {
      //   formData.append("id", String(id));
      // }

      formData.append("nome", informativo?.nome || "Meu informativo");

      formData.append("tempo_exibicao", String(timeInfo));

      /*
        |--------------------------------------------------------------
        | SLIDES
        |--------------------------------------------------------------
        */

      const slidesData = slides.map((slide, index) => ({
        id: typeof slide.id === "number" ? slide.id : null,

        indice: index + 1,

        titulo: slide.title,

        tipo: slide.type,

        texto: slide.type === "texto" ? slide.content : null,

        lista:
          slide.type === "lista" || slide.type === "aviso"
            ? slide.content
            : null,
      }));

      formData.append("slides", JSON.stringify(slidesData));

      /*
        |--------------------------------------------------------------
        | IMAGENS
        |--------------------------------------------------------------
        */

      slides.forEach((slide, index) => {
        if (slide.type === "imagem" && slide.file) {
          formData.append(`imagem_${index + 1}`, slide.file);
        }
      });

      /*
        |--------------------------------------------------------------
        | DEBUG
        |--------------------------------------------------------------
        */

      for (const [key, value] of formData.entries()) {
        console.log(key, value);
      }

      /*
        |--------------------------------------------------------------
        | CRIAÇÃO
        |--------------------------------------------------------------
        */

      if (isNovoInformativo) {
        const response = await api.post("/informativo", formData);

        console.log("Novo informativo criado:", response.data);

        setSavedMessage("Informativo criado!");
        navigate(`/editor/${response.data.id}`);
      } else {
        /*
        |--------------------------------------------------------------
        | ATUALIZAÇÃO
        |--------------------------------------------------------------
        */
        const response = await api.put(`/informativo/${id}`, formData);

        console.log("Informativo atualizado:", response.data);

        setSavedMessage("Alterações salvas!");
      }

      setTimeout(() => {
        setSavedMessage("");
      }, 2500);
    } catch (error) {
      console.error(
        "Erro ao salvar apresentação:",
        error.response?.data || error,
      );

      setSavedMessage("Erro ao salvar.");
    }
  };

  /*
  |--------------------------------------------------------------------------
  | TEMPO
  |--------------------------------------------------------------------------
  */

  // const handleTimeChange = (event) => {
  //   const value = event.target.value;

  //   setTimeInfo(value);

  //   localStorage.setItem("time", value);
  // };

  /*
  |--------------------------------------------------------------------------
  | LOADING
  |--------------------------------------------------------------------------
  */

  if (isLoading && !isNovoInformativo) {
    return (
      <main className={style.editor}>
        <p>Carregando informativo...</p>
      </main>
    );
  }

  /*
  |--------------------------------------------------------------------------
  | ERRO
  |--------------------------------------------------------------------------
  */

  if (isError && !isNovoInformativo) {
    console.error(error);

    return (
      <main className={style.editor}>
        <p>Erro ao carregar o informativo.</p>

        <button type="button" onClick={() => navigate("/")}>
          Voltar
        </button>
      </main>
    );
  }

  /*
  |--------------------------------------------------------------------------
  | NENHUM SLIDE
  |--------------------------------------------------------------------------
  */

  if (!selectedSlide) {
    return (
      <main className={style.editor}>
        <p>Nenhum slide disponível.</p>
      </main>
    );
  }

  /*
  |--------------------------------------------------------------------------
  | RENDER
  |--------------------------------------------------------------------------
  */

  return (
    <main className={style.editor}>
      <header className={style.headerEditor}>
        <div className={style.headerIdentity}>
          <Link to="/" className={style.backButton} aria-label="Voltar">
            <FontAwesomeIcon icon={faArrowLeft} />
          </Link>

          <div>
            <span className={style.eyebrow}>Painel Informativo</span>

            <h1>{informativo?.nome || "Novo informativo"}</h1>

            <p>
              {isNovoInformativo
                ? "Crie um novo informativo para exibição na TV."
                : "Organize os conteúdos que serão exibidos na TV."}
            </p>
          </div>
        </div>

        <div className={style.containerBtnHeader}>
          <button
            type="button"
            className={style.saveButton}
            onClick={handleSave}
          >
            <FontAwesomeIcon icon={faFloppyDisk} />

            {savedMessage || "Salvar alterações"}
          </button>

          <button
            type="button"
            className={style.playButton}
            onClick={iniciarApresentacao}
          >
            <FontAwesomeIcon icon={faPlay} />

            <span>Iniciar Informativo</span>
          </button>
        </div>
      </header>

      <section className={style.editorLayout}>
        <aside className={style.slidePanel} aria-label="Lista de slides">
          <div className={style.panelHeading}>
            <div>
              <span className={style.panelKicker}>Roteiro</span>

              <h2>Seus slides</h2>
            </div>

            <span className={style.slideCounter}>{slides.length}</span>
          </div>

          <DndContext
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
            modifiers={[restrictToVerticalAxis, restrictToParentElement]}
          >
            <SortableContext
              items={slides.map((slide) => slide.id)}
              strategy={verticalListSortingStrategy}
            >
              <div className={style.slideList}>
                {slides.map((slide, slideIndex) => (
                  <SortableSlide
                    key={slide.id}
                    slide={slide}
                    slideIndex={slideIndex}
                    selectedId={selectedId}
                    setSelectedId={setSelectedId}
                  />
                ))}
              </div>
            </SortableContext>
          </DndContext>

          <button type="button" className={style.addButton} onClick={addSlide}>
            <FontAwesomeIcon icon={faPlus} />
            Adicionar slide
          </button>
        </aside>

        <section className={style.workspace}>
          <div className={style.workspaceHeading}>
            <div>
              <span className={style.panelKicker}>
                Slide{" "}
                {String(
                  slides.findIndex((slide) => slide.id === selectedId) + 1,
                ).padStart(2, "0")}
              </span>

              <h2>Editar conteúdo</h2>
            </div>

            <div className={style.fieldGroup}>
              <label htmlFor="timeInfo">Tempo de exibição</label>

              <select
                name="timeInfo"
                id="timeInfo"
                // defaultValue={informativo?.informativoById?.tempo_exibicao}
                value={timeInfo}
                onChange={(e)=>setTimeInfo(e.target.value)}
              >
                <option value="5">5 seg</option>

                <option value="15">15 seg</option>

                <option value="30">30 seg</option>

                <option value="60">1 min</option>
              </select>
            </div>

            <button
              type="button"
              className={style.deleteButton}
              onClick={removeSelectedSlide}
              disabled={slides.length === 1}
            >
              <FontAwesomeIcon icon={faTrash} />
              Excluir slide
            </button>
          </div>

          <div className={style.editorGrid}>
            <form
              className={style.formCard}
              onSubmit={(event) => event.preventDefault()}
            >
              <label className={style.field}>
                <span>Título do slide</span>

                <input
                  type="text"
                  value={selectedSlide.title}
                  onChange={(event) =>
                    updateSelectedSlide("title", event.target.value)
                  }
                  placeholder="Digite o título"
                />
              </label>

              <fieldset className={style.fieldset}>
                <legend>Formato do conteúdo</legend>

                <div className={style.typeOptions}>
                  {[
                    ["texto", "Texto", faList],
                    ["imagem", "Imagem", faImage],
                    ["lista", "Lista", faList],
                    ["capa", "Capa", faCheck],
                    ["aviso", "Aviso", faWarning],
                  ].map(([type, label, icon]) => (
                    <label
                      className={`
                          ${style.typeOption}
                          ${
                            selectedSlide.type === type
                              ? style.typeOptionActive
                              : ""
                          }
                        `}
                      key={type}
                    >
                      <input
                        type="radio"
                        name="slideType"
                        value={type}
                        checked={selectedSlide.type === type}
                        onChange={(event) =>
                          handleTypeChange(event.target.value)
                        }
                      />

                      <FontAwesomeIcon icon={icon} />

                      {label}
                    </label>
                  ))}
                </div>
              </fieldset>

              {selectedSlide.type !== "capa" && (
                <div className={style.field}>
                  <div className={style.containerBtnList}>
                    <span>
                      {selectedSlide.type === "imagem"
                        ? "Imagem"
                        : selectedSlide.type === "lista"
                          ? "Itens da lista"
                          : "Conteúdo"}
                    </span>

                    {(selectedSlide.type === "lista" ||
                      selectedSlide.type === "aviso") && (
                      <button
                        type="button"
                        disabled={selectedSlide.content.length >= 4}
                        className={style.addListItem}
                        onClick={addListItem}
                      >
                        <FontAwesomeIcon icon={faPlus} />
                        Adicionar item
                      </button>
                    )}
                  </div>

                  {selectedSlide.type === "imagem" ? (
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                    />
                  ) : selectedSlide.type === "lista" ||
                    selectedSlide.type === "aviso" ? (
                    <div className={style.listEditor}>
                      {(Array.isArray(selectedSlide.content)
                        ? selectedSlide.content
                        : [""]
                      ).map((item, itemIndex) => (
                        <div
                          className={style.listEditorRow}
                          key={`item-${itemIndex}`}
                        >
                          <span className={style.listEditorNumber}>
                            {itemIndex + 1}
                          </span>

                          <input
                            type="text"
                            className={style.contentInput}
                            value={item}
                            onChange={(event) =>
                              updateListItem(itemIndex, event.target.value)
                            }
                            placeholder={`Item ${itemIndex + 1}`}
                          />

                          <button
                            type="button"
                            className={style.listAction}
                            onClick={() => removeListItem(itemIndex)}
                            aria-label={`Remover item ${itemIndex + 1}`}
                          >
                            <FontAwesomeIcon icon={faTrash} />
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <input
                      type="text"
                      className={style.contentInput}
                      value={
                        Array.isArray(selectedSlide.content)
                          ? selectedSlide.content.join(", ")
                          : selectedSlide.content
                      }
                      onChange={(event) => updateContent(event.target.value)}
                      placeholder="Digite as informações que aparecerão no slide"
                    />
                  )}
                </div>
              )}
            </form>

            <div className={style.previewCard}>
              <div className={style.previewTopbar}>
                <span>Prévia na tela</span>

                <span className={style.liveBadge}>Ao vivo</span>
              </div>

              <div className={style.templatePreview}>
                <ApresentacaoCard
                  index={selectedSlide.indice}
                  content={selectedSlide.content}
                  imagem={selectedSlide.imagem}
                  title={selectedSlide.title}
                  type={selectedSlide.type}
                  view={true}
                  editorArea={true}
                  close={() => {}}
                />
              </div>
            </div>
          </div>
        </section>
      </section>
    </main>
  );
};

export default Editor;
