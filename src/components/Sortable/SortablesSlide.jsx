import {
  DndContext,
  closestCenter,
} from "@dnd-kit/core";

import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";

import { CSS } from "@dnd-kit/utilities";
import { faCheck } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import style from './style.module.css'
import { faGripVertical } from "@fortawesome/free-solid-svg-icons/faGripVertical";

function SortableSlide({
  slide,
  slideIndex,
  selectedId,
  setSelectedId,
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({
    id: slide.id,
  });

  const itemStyle = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={itemStyle}
      className={`${style.slideItem} ${
        slide.id === selectedId ? style.slideItemActive : ""
      }`}
    >
      {/* HANDLE */}
      <button
        type="button"
        className={style.dragHandle}
        {...attributes}
        {...listeners}
      >
        <FontAwesomeIcon icon={faGripVertical}/>
      </button>

      {/* SELEÇÃO DO SLIDE */}
      <button
        type="button"
        className={style.slideItem}
        onClick={() => setSelectedId(slide.id)}
      >
        <span className={style.slideNumber}>
          {String(slideIndex + 1).padStart(2, "0")}
        </span>

        <span className={style.slideItemText}>
          <strong>
            {slide.title?.split("\n")[0] || "Sem título"}
          </strong>

          <small>
            {slide.type === "capa"
              ? "Capa"
              : slide.type === "imagem"
                ? "Imagem"
                : slide.type === "lista"
                  ? "Lista"
                  : slide.type === 'aviso'?'Aviso':'Texto'}
          </small>
        </span>

        {slide.id === selectedId && (
          <FontAwesomeIcon
            icon={faCheck}
            className={style.selectedIcon}
          />
        )}
      </button>
    </div>
  );
}
export default SortableSlide;