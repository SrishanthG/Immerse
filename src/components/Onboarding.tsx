import { useCallback, useState } from "react";
import type { ReactElement } from "react";
import { useNavigate } from "react-router";
import type { NavigateFunction } from "react-router";
import OnboardingQuestion from "./OnboardingQuestion";
import styles from "../styles/Onboarding.module.css";

const NAME_SEGMENTER = new Intl.Segmenter();

interface Answers {
  0: string;
  1: string;
  2: string[];
  3: string[];
  4: string[];
}

function meetsMinimumAge(birthday: string): boolean {
  const birthDate = new Date(`${birthday}T00:00:00`);
  const today = new Date();
  const yearDifference = today.getFullYear() - birthDate.getFullYear();
  const birthdayHasPassed = today.getMonth() > birthDate.getMonth()
    || (today.getMonth() === birthDate.getMonth() && today.getDate() >= birthDate.getDate());

  return yearDifference > 13 || (yearDifference === 13 && birthdayHasPassed);
}

function Onboarding(): ReactElement {
  const navigate: NavigateFunction = useNavigate();
  const [questionIndex, setQuestionIndex] = useState<number>(0);
  const [isValid, setIsValid] = useState<boolean>(false);
  const [isAtLeast13, setIsAtLeast13] = useState<boolean>(false);
  const [hasSubmitError, setHasSubmitError] = useState<boolean>(false);
  const [answers, setAnswers] = useState<Answers>({
    0: "",
    1: "",
    2: [],
    3: [],
    4: [],
  });
  const updateAnswers = useCallback((index: number, value: string | number | string[]): void => {
    setAnswers((previousAnswers) => ({ ...previousAnswers, [index]: value }));
    if (index === 0 && typeof value === "string") {
      setIsValid(value.trim().length > 0 && [...NAME_SEGMENTER.segment(value)].length <= 50);
    }
    if (index === 1 && typeof value === "string") {
      setIsValid(value !== "");
      setIsAtLeast13(meetsMinimumAge(value));
    }
  }, []);

  const isNextDisabled = (questionIndex === 0 && !isValid)
    || (questionIndex === 1 && !isValid)
    || (questionIndex === 2 && answers[2].length === 0)
    || (questionIndex === 3 && answers[3].length === 0)
    || (questionIndex === 4 && answers[4].length === 0);

  return (
    <div className={styles.page}>
      <h1>Onboarding Questionaire</h1>
      <span className={styles.progressLabel} id="onboarding-progress-label">
        Question {questionIndex + 1} of 5
      </span>
      <progress
        className={styles.progressBar}
        aria-labelledby="onboarding-progress-label"
        value={questionIndex + 1}
        max="5"
      />
      <OnboardingQuestion key={questionIndex} questionId={questionIndex} answers={answers} updateAnswers={updateAnswers} />
      {hasSubmitError && <p className={styles.submitError} role="alert">Could not create account</p>}
      <div className={styles.actions}>
        <button
          type="button"
          disabled={questionIndex === 0}
          onClick={(event) => {
            event.preventDefault();
            setHasSubmitError(false);
            if (questionIndex === 1) {
              const name = answers[0];
              setIsValid(name.trim().length > 0 && [...NAME_SEGMENTER.segment(name)].length <= 50);
            } else if (questionIndex === 2) {
              setIsValid(answers[1] !== "");
            }
            setQuestionIndex((index) => index - 1);
          }}
        >
          Back
        </button>
        <button
          className={styles.primaryAction}
          type="button"
          disabled={isNextDisabled}
          onClick={(event) => {
            event.preventDefault();
            if (questionIndex === 0) {
              setIsValid(answers[1] !== "");
            }
            if (questionIndex === 4) {
              if (!isAtLeast13) {
                setHasSubmitError(true);
                return;
              }
              console.log(answers);
              void navigate("/benchmark-test");
            }
            else {
              setQuestionIndex((index) => index + 1);
            }
          }}
        >
          {questionIndex === 4 ? "Submit" : "Next"}
        </button>
      </div>
    </div>
  );
}

export default Onboarding;
