import { createContext, useState, useEffect, useRef } from "react";
import tabela from "../../src/assets/imagem3.png";

export const UserContext = createContext();

export const AppProvider = ({ children }) => {
  const [templateSelect, setTemplateSelect] = useState(1);
  const [timeInfo, setTimeInfo] = useState(15);
  const [apresentando, setApresentando] = useState(true);
  const [pause, setPause] = useState(false);
  const [next, setNext] = useState(0);
  const [prev, setPrev] = useState(0);
  useEffect(() => {
    console.log("next:", next, "prev:", prev);
  }, [next, prev]);
  const slidesInit = [
    {
      id: 1,
      title: "LICITAÇÕES E CONTRATOS \n ATENDIMENTO AO CLIENTE",
      content: "",
      type: "capa",
    },
    {
      id: 2,
      title: "PREGÕES DA PRÓXIMA SEMANA",
      type: "imagem",
      content: tabela,
    },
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

  useEffect(() => {
    console.log(templateSelect);
  }, [templateSelect]);

  useEffect(() => {
    console.log(timeInfo);
  }, [timeInfo]);
  return (
    <UserContext.Provider
      value={{
        templateSelect,
        setTemplateSelect,
        timeInfo,
        setTimeInfo,
        apresentando,
        setApresentando,
        slidesInit,
        pause,
        setPause,
        next,
        setNext,
        prev,
        setPrev,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
