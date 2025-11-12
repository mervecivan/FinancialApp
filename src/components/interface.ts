import type { JSX } from "react";

export interface CardType {
  id: string;
  cardType: string;
  frontImage: string;
  cardNumberEnding: string;
  currentBalance: number;
  totalTxn: number;
  status: string;
}

export interface CardAccordionProps {
  currentCards: CardType[];
  getStatusStyles: (status: string) => string;
  getStatusIcon: (status: string) => JSX.Element;
}