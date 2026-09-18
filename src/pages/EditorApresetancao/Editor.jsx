import { useEffect, useState } from "react";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faCheck,
  faFloppyDisk,
  faImage,
  faList,
  faPlus,
  faTrash,
  faWarning,
} from "@fortawesome/free-solid-svg-icons";

import { Link } from "react-router-dom";

import style from "./style.module.css";
import ApresentacaoCard from "../../templates/ApresentacaoCard";

const STORAGE_KEY = "painel-licita-apresentacao";

const initialSlides = [
  {
    id: 1,
    title: "TITULO",
    content: "",
    type: "capa",
  },
  {
    id: 2,
    title: "TITULO",
    content: "Adicione sua imagem aqui...",
    type: "imagem",
  },
  {
    id: 3,
    title: "TITULO",
    content: [
   'Item 1',
    ],
    type: "lista",
  },
  {
    id: 4,
    title: "TITULO",
    content: [
     'Item 1',
    ],
    type: "lista",
  },
  {
    id: 5,
    title: "TITULO",
    content: [
     'Item 1',
    ],
    type: "lista",
  },
];

const getInitialSlides = () => {
  try {
    const savedSlides = localStorage.getItem(STORAGE_KEY);

    if (!savedSlides) {
      return initialSlides;
    }

    const parsedSlides = JSON.parse(savedSlides);

    if (!Array.isArray(parsedSlides) || parsedSlides.length === 0) {
      return initialSlides;
    }

    return parsedSlides;
  } catch (error) {
    console.error("Erro ao carregar apresentação:", error);
    return initialSlides;
  }
};

const Editor = () => {

  const [slides, setSlides] = useState(getInitialSlides);
  const [selectedId, setSelectedId] = useState(() => {
    const savedSlides = getInitialSlides();
    return savedSlides[0]?.id;
  });
  const [savedMessage, setSavedMessage] = useState("");

  const selectedSlide = slides.find((slide) => slide.id === selectedId);

  useEffect(() => {
    console.log(selectedSlide)
    if (!selectedSlide && slides.length > 0) {
      setSelectedId(slides[0].id);
    }
  }, [selectedSlide, slides]);

  const updateSelectedSlide = (field, value) => {
    setSlides((currentSlides) =>
      currentSlides.map((slide) =>
        slide.id === selectedId ? { ...slide, [field]: value } : slide,
      ),
    );
  };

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

  const handleImageChange = (event) => {
    const [file] = event.target.files;

    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      updateSelectedSlide("content", reader.result);
    };

    reader.readAsDataURL(file);
  };

  const handleTypeChange = (type) => {
    if (!selectedSlide) return;

    let content = selectedSlide.content;

    if (type === "lista" && !Array.isArray(content)) {
      content = content ? [content] : [""];
    }

    if (type !== "lista" && Array.isArray(content)) {
      content = content.join(", ");
    }

    if (type === "capa") {
      content = "";
    }

    if(type === 'imagem'){
        content ='Adicione sua imagem aqui...'
    }
     if (type === "aviso" && !Array.isArray(content)) {
      content = content ? [content] : [""];
    }


    setSlides((currentSlides) =>
      currentSlides.map((slide) =>
        slide.id === selectedId
          ? {
              ...slide,
              type,
              content,
            }
          : slide,
      ),
    );
  };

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

  const addSlide = () => {
    const newSlide = {
      id: Date.now(),
      title: "NOVO SLIDE",
      content: "Escreva o conteúdo deste slide.",
      type: "texto",
    };

    setSlides((currentSlides) => [...currentSlides, newSlide]);

    setSelectedId(newSlide.id);
  };

  const removeSelectedSlide = () => {
    if (!selectedSlide || slides.length === 1) return;

    const selectedIndex = slides.findIndex((slide) => slide.id === selectedId);

    const nextSlides = slides.filter((slide) => slide.id !== selectedId);

    setSlides(nextSlides);

    const nextSelectedIndex = Math.max(0, selectedIndex - 1);

    setSelectedId(nextSlides[nextSelectedIndex].id);
  };

  const handleSave = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(slides));

      setSavedMessage("Alterações salvas!");

      setTimeout(() => {
        setSavedMessage("");
      }, 2500);
    } catch (error) {
      console.error("Erro ao salvar apresentação:", error);
      setSavedMessage("Erro ao salvar.");
    }
  };

  if (!selectedSlide) {
    return null;
  }

  return (
    <main className={style.editor}>
      <header className={style.headerEditor}>
        <div className={style.headerIdentity}>
          <Link
            to="/"
            className={style.backButton}
            aria-label="Voltar para a apresentação"
          >
            <FontAwesomeIcon icon={faArrowLeft} />
          </Link>

          <div>
            <span className={style.eyebrow}>Painel Licita</span>

            <h1>Editor de apresentação</h1>

            <p>Organize os conteúdos que serão exibidos na TV.</p>
          </div>
        </div>

        <button type="button" className={style.saveButton} onClick={handleSave}>
          <FontAwesomeIcon icon={faFloppyDisk} />

          {savedMessage || "Salvar alterações"}
        </button>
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

          <div className={style.slideList}>
            {slides.map((slide, slideIndex) => (
              <button
                type="button"
                className={`${style.slideItem} ${
                  slide.id === selectedId ? style.slideItemActive : ""
                }`}
                key={slide.id}
                onClick={() => setSelectedId(slide.id)}
              >
                <span className={style.slideNumber}>
                  {String(slideIndex + 1).padStart(2, "0")}
                </span>

                <span className={style.slideItemText}>
                  <strong>{slide.title?.split("\n")[0] || "Sem título"}</strong>

                  <small>
                    {slide.type === "capa"
                      ? "Capa"
                      : slide.type === "imagem"
                        ? "Imagem"
                        : slide.type === "lista"
                          ? "Lista"
                          : "Texto"}
                  </small>
                </span>

                {slide.id === selectedId && (
                  <FontAwesomeIcon
                    icon={faCheck}
                    className={style.selectedIcon}
                  />
                )}
              </button>
            ))}
          </div>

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
                    ["aviso", "Aviso", faWarning]
                  ].map(([type, label, icon]) => (
                    <label
                      className={`${style.typeOption} ${
                        selectedSlide.type === type
                          ? style.typeOptionActive
                          : ""
                      }`}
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
                <label className={style.field}>
                  <span>
                    {selectedSlide.type === "imagem"
                      ? "Imagem"
                      : selectedSlide.type === "lista"
                        ? "Itens da lista"
                        : "Conteúdo"}
                  </span>

                  {selectedSlide.type === "imagem" ? (
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                    />
                  ) : selectedSlide.type === "lista" || selectedSlide.type === "aviso" ? (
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

                      <button
                        type="button"
                        disabled={selectedSlide.content.length >= 4}
                        className={style.addListItem}
                        onClick={addListItem}
                      >
                        <FontAwesomeIcon icon={faPlus} />
                        Adicionar item
                      </button>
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
                </label>
              )}
            </form>

            <div className={style.previewCard}>
              <div className={style.previewTopbar}>
                <span>Prévia na tela</span>
                <span className={style.liveBadge}>Ao vivo</span>
              </div>

              <div className={style.templatePreview}>
                <ApresentacaoCard
                  index={selectedId}
                  content={selectedSlide.content}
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
