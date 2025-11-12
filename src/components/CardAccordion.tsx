import React from "react";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "./ui/accordion";
import { Link } from "react-router-dom";
import type { CardAccordionProps } from "./interface";

const CardAccordion: React.FC<CardAccordionProps> = ({
  currentCards,
  getStatusStyles,
  getStatusIcon,
}) => {
  return (
    <Accordion
      type="single"
      collapsible
      className="card-accordion w-full space-y-3"
    >
      {currentCards.map((card) => (
        <AccordionItem
          key={card.id}
          value={`card-${card.id}`}
          className="card-accordion-item dark:bg-gray-800 dark:text-white"
        >
          <AccordionTrigger className="card-trigger text-left">
            <div className="flex items-center gap-5">
              <img
                src={card.frontImage}
                alt={card.cardType}
                className="w-16 h-10 object-cover rounded-md shadow-sm"
                onError={(e) => {
                  const img = e.currentTarget as HTMLImageElement;
                  img.onerror = null;
                  img.src =
                    "https://placehold.co/100x60/CCCCCC/888888?text=Card+Error";
                }}
              />
              <div>
                <div className="text-md font-medium text-gray-900 dark:text-white">
                  {card.cardType}
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400">
                  **** **** {card.cardNumberEnding}
                </div>
              </div>
            </div>

            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusStyles(
                card.status
              )}`}
            >
              {getStatusIcon(card.status)}
              {card.status}
            </span>
          </AccordionTrigger>

          <AccordionContent className="card-content dark:bg-gray-900">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Current Balance
                </p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">
                  $
                  {card.currentBalance.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Total Txn
                </p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">
                  $
                  {card.totalTxn.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </p>
              </div>

              <div className="flex items-center justify-end">
                <Link
                  to={`/cards/${card.id}`}
                  className="text-blue-600 dark:text-indigo-400 hover:underline text-sm font-medium"
                >
                  View Details
                </Link>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
};

export default CardAccordion;