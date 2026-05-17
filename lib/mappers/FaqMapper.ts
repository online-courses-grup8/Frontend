import { FaqProps } from "@/types/faq/FaqProps";

/**
 * Maps and transforms raw FAQ API data into the FaqProps interface format.
 *
 * @param {any} apiData - The raw FAQ data object returned from the backend.
 * @returns {FaqProps} A formatted object ready to be used in the FAQ component.
 */
export const mapApiToFaqProps = (apiData: any): FaqProps => {
  return {
    id: apiData.id,
    question: apiData.question,
    answer: apiData.answer,
    isFeatured: apiData.is_featured,
  };
};
