import type { ReactElement } from "react";
import styles from "../styles/OnboardingQuestion.module.css";

const MEDIA_TYPES: string[] = ["Movies", "TV Shows", "Books"];
const GENRES: string[] = ["Action", "Romance", "Drama", "Thriller", "Horror", "Science Fiction", "Documentary"];
const MAX_OPTION_SELECTIONS: number = 3;

interface OnboardingQuestionProps {
  questionId: number;
  answers: {
    0: string;
    1: string;
    2: string[];
    3: string[];
    4: string[];
  };
  updateAnswers: (index: number, value: string | number | string[]) => void;
}

function OnboardingQuestion(props: OnboardingQuestionProps): ReactElement {
  const answers = props.answers;

  function toggleSelection(index: 2 | 3 | 4, option: string): void {
    const selections: string[] = answers[index];
    const updatedSelections = selections.includes(option)
      ? selections.filter((selection) => selection !== option)
      : [...selections, option];
    props.updateAnswers(index, updatedSelections);
  }

  switch (props.questionId) {
    case 0:
      return (
        <>
          <h3>What is your name? (This is what will be displayed on your account)</h3>
          <label className={styles.inputLabel}>
            Display Name:
            <input
              className={styles.onboardingInput}
              type="text"
              name="display-name"
              autoComplete="name"
              value={answers[0]}
              onChange={(event) => props.updateAnswers(props.questionId, event.currentTarget.value)}
            />
          </label>
        </>
      );
    case 1:
      return (
        <>
          <h3>When is your birthday?</h3>
          <label className={styles.inputLabel}>
            Birthday:
            <input
              className={styles.onboardingInput}
              type="date"
              name="bday"
              autoComplete="bday"
              value={answers[1]}
              onChange={(event) => props.updateAnswers(props.questionId, event.currentTarget.value)}
            />
          </label>
        </>
      );
    case 2:
      return (
        <>
          <h3>Which language(s) do you want to learn?</h3>
          <button
            type="button"
            className={styles.optionButton}
            aria-pressed={answers[2].includes("Japanese")}
            onClick={() => toggleSelection(2, "Japanese")}
          >
            Japanese
          </button>
          <h3 className={styles.description}>More coming soon...</h3>
        </>
      );
    case 3:
    case 4: {
      const index = props.questionId;
      const options = index === 3 ? MEDIA_TYPES : GENRES;
      const selections = answers[index];

      return (
        <>
          <h3>{index === 3 ? "Which type of media are you interested in?" : "Which genre of media do you enjoy?"}</h3>
          <div className={index === 4 ? styles.genreOptions : styles.options}>
            {options.map((option) => {
              const isSelected = selections.includes(option);

              return (
                <button
                  key={option}
                  type="button"
                  className={styles.optionButton}
                  aria-pressed={isSelected}
                  disabled={selections.length >= MAX_OPTION_SELECTIONS && !isSelected}
                  onClick={() => toggleSelection(index, option)}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </>
      );
    }
    default:
      return <p></p>;
  }
}

export default OnboardingQuestion;
