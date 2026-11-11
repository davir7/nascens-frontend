export const NEED_LABELS: Record<string, string> = {
  FINANCEIRA: "Apoio financeiro",
  EMOCIONAL: "Apoio emocional",
  SAUDE: "Saúde",
  MORADIA: "Moradia",
  JURIDICA: "Orientação jurídica",
  VIOLENCIA: "Proteção e segurança",
  APOIO_FAMILIAR: "Apoio familiar",
};

export const needLabel = (n: string) => NEED_LABELS[n] ?? n;

export const UF_LIST = ["AC","AL","AP","AM","BA","CE","DF","ES","GO","MA","MT","MS","MG","PA","PB","PR","PE","PI","RJ","RN","RS","RO","RR","SC","SP","SE","TO"];
