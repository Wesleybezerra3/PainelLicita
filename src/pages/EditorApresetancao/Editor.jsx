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

import { Link, useNavigate } from "react-router-dom";

import style from "./style.module.css";

import ApresentacaoCard from "../../templates/ApresentacaoCard";
import SortableSlide from "../../components/Sortable/SortablesSlide";

import { UserContext } from "../../context/Context";
import api from "../../services/api";

const Editor = () => {
  const { slidesInit, setApresentando } = useContext(UserContext);

  const navigate = useNavigate();


  /*
  |--------------------------------------------------------------------------
  | NORMALIZAÇÃO
  |--------------------------------------------------------------------------
  |
  | API:
  |
  | {
  |   id,
  |   indice,
  |   titulo,
  |   tipo,
  |   texto,
  |   lista,
  |   imagem
  | }
  |
  | Editor:
  |
  | {
  |   id,
  |   indice,
  |   title,
  |   type,
  |   content,
  |   imagem,
  |   file
  | }
  |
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

  const [slides, setSlides] = useState(normalizarSlides(slidesInit));

  const [selectedId, setSelectedId] = useState(slidesInit?.[0]?.id);

  const [savedMessage, setSavedMessage] = useState("");

  const [timeInfo, setTimeInfo] = useState(
    localStorage.getItem("time") || "15",
  );

  /*
  |--------------------------------------------------------------------------
  | SINCRONIZA SLIDES VINDOS DA API
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    const novosSlides = normalizarSlides(slidesInit);

    setSlides(novosSlides);

    if (novosSlides.length > 0) {
      setSelectedId((currentSelectedId) => {
        const existe = novosSlides.some(
          (slide) => slide.id === currentSelectedId,
        );

        return existe ? currentSelectedId : novosSlides[0].id;
      });
    }
  }, [slidesInit]);

  /*
  |--------------------------------------------------------------------------
  | SLIDE SELECIONADO
  |--------------------------------------------------------------------------
  */

  const selectedSlide = slides.find((slide) => slide.id === selectedId);

  /*
  |--------------------------------------------------------------------------
  | GARANTE QUE SEMPRE EXISTE UM SLIDE SELECIONADO
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    if (!selectedSlide && slides.length > 0) {
      setSelectedId(slides[0].id);
    }
  }, [selectedSlide, slides]);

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

      navigate("/informativo");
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
    if (!selectedSlide) return;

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

    if (!file) return;

    const previewUrl = URL.createObjectURL(file);

    updateSelectedSlide("file", file);

    updateSelectedSlide("imagem", previewUrl);
  };

  /*
  |--------------------------------------------------------------------------
  | ALTERAR TIPO DO SLIDE
  |--------------------------------------------------------------------------
  */

  const handleTypeChange = (type) => {
    if (!selectedSlide) return;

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
              imagem: null,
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
    if (!selectedSlide) return;

    const nextContent = [
      ...(Array.isArray(selectedSlide.content) ? selectedSlide.content : [""]),
    ];

    nextContent[itemIndex] = value;

    updateSelectedSlide("content", nextContent);
  };

  const addListItem = () => {
    if (!selectedSlide) return;

    const content = Array.isArray(selectedSlide.content)
      ? selectedSlide.content
      : [];

    if (content.length >= 4) return;

    updateSelectedSlide("content", [...content, ""]);
  };

  const removeListItem = (itemIndex) => {
    if (!selectedSlide) return;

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
      id: Date.now(),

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

      formData.append("nome", "Meu informativo");

      const slidesData = slides.map((slide, index) => ({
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

      slides.forEach((slide, index) => {
        if (slide.type === "imagem" && slide.file) {
          formData.append(`imagem_${index + 1}`, slide.file);
        }
      });

      const response = await api.post("/informativos", formData);

      console.log("Informativo salvo:", response.data);

      setSavedMessage("Alterações salvas!");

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
  | TEMPO DE EXIBIÇÃO
  |--------------------------------------------------------------------------
  */

  const handleTimeChange = (event) => {
    const value = event.target.value;

    setTimeInfo(value);

    localStorage.setItem("time", value);
  };

  /*
  |--------------------------------------------------------------------------
  | AGUARDA OS SLIDES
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
  console.log(selectedSlide)
  return (
    <main className={style.editor}>
      <header className={style.headerEditor}>
        <div className={style.headerIdentity}>
          <Link to="/" className={style.backButton} aria-label="Voltar">
            <FontAwesomeIcon icon={faArrowLeft} />
          </Link>

          <div>
            <span className={style.eyebrow}>Painel Informativo</span>

            <h1>Editor de Informativo</h1>

            <p>Organize os conteúdos que serão exibidos na TV.</p>
          </div>
        </div>
        <div>
          <p>
            
          </p>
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
        {/* =====================================================
            SIDEBAR
        ===================================================== */}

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

        {/* =====================================================
            WORKSPACE
        ===================================================== */}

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
                value={timeInfo}
                onChange={handleTimeChange}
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
            {/* =================================================
                FORMULÁRIO
            ================================================= */}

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

                  {/* IMAGEM */}

                  {selectedSlide.type === "imagem" ? (
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                    />
                  ) : selectedSlide.type === "lista" ||
                    selectedSlide.type === "aviso" ? (
                    /* LISTA */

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
                    /* TEXTO */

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

            {/* =================================================
                PREVIEW
            ================================================= */}

            <div className={style.previewCard}>
              <div className={style.previewTopbar}>
                <span>Prévia na tela</span>

                <span className={style.liveBadge}>Ao vivo</span>
              </div>

              <div className={style.templatePreview}>
                <ApresentacaoCard
                  index={selectedSlide?.indice}
                  content={
                    selectedSlide?.content ||
                    selectedSlide?.lista ||
                    selectedSlide?.imagem ||
                    selectedSlide?.texto
                  }
                  imagem={selectedSlide?.preview}
                  title={selectedSlide?.title}
                  type={selectedSlide?.type}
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
