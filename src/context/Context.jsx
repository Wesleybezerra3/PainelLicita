import { createContext, useState, useEffect } from "react";

import { buscarInformativos } from "../services/getInformativos";

import { useQuery } from "@tanstack/react-query";

export const UserContext = createContext();

export const AppProvider = ({ children }) => {
  const [templateSelect, setTemplateSelect] = useState(1);

  const [timeInfo, setTimeInfo] = useState(15);

  const [apresentando, setApresentando] = useState(false);

  const [pause, setPause] = useState(false);

  const [next, setNext] = useState(0);

  const [prev, setPrev] = useState(0);

  /*
  |--------------------------------------------------------------------------
  | SLIDES
  |--------------------------------------------------------------------------
  */

  const [slidesInit, setSlidesInit] = useState([]);

  /*
  |--------------------------------------------------------------------------
  | BUSCAR INFORMATIVOS
  |--------------------------------------------------------------------------
  */

  const {
    data: informativos = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["informativos"],
    queryFn: buscarInformativos,
  });

  /*
  |--------------------------------------------------------------------------
  | CARREGAR PRIMEIRO INFORMATIVO
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    if (isLoading) {
      return;
    }

    if (isError) {
      console.error(
        "Erro ao carregar informativos:",
        error
      );

      setSlidesInit([]);

      return;
    }

    if (!informativos.length) {
      console.log(
        "Nenhum informativo encontrado."
      );

      setSlidesInit([]);

      return;
    }

    const informativo = informativos[0];

    console.log(
      "Informativo carregado:",
      informativo
    );

    console.log(
      "Slides carregados:",
      informativo.slides
    );

    setSlidesInit(
      informativo.slides || []
    );
  }, [
    informativos,
    isLoading,
    isError,
    error,
  ]);

  /*
  |--------------------------------------------------------------------------
  | DEBUG
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    console.log(
      "Template selecionado:",
      templateSelect
    );
  }, [templateSelect]);

  useEffect(() => {
    console.log(
      "Tempo:",
      timeInfo
    );
  }, [timeInfo]);

  useEffect(() => {
    console.log(
      "Navegação:",
      {
        next,
        prev,
      }
    );
  }, [next, prev]);

  /*
  |--------------------------------------------------------------------------
  | PROVIDER
  |--------------------------------------------------------------------------
  */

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
        setSlidesInit,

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