import { useState, useEffect } from "react";
import './App.css'
import Description from './components/Description/Description'
import Feedback from './components/Feedback/Feedback'
import Options from './components/Options/Options'

const App = () => {
  const [feedback, setFeedback] = useState(() => {
    const saved = localStorage.getItem('feedback');
    if (saved) {
      return JSON.parse(saved);
    }
    return { good: 0, neutral: 0, bad: 0 };
    });
    useEffect(() => {
      localStorage.setItem("feedback", JSON.stringify(feedback));
    }, [feedback]);

    const onLeaveFeedback = (type) => {
      setFeedback((feedback) => ({
        ...feedback,
        [type]: feedback[type] + 1,
      }));
    };

    const onReset = () => {
      setFeedback({ good: 0, neutral: 0, bad: 0 });
    };

    const totalFeedback = feedback.good + feedback.neutral + feedback.bad;
    const positiveFeedback =
      totalFeedback === 0 ? 0 : Math.round((feedback.good / totalFeedback) * 100);
  return (
    <>
      <Description />
      <Options options={Object.keys(feedback)} onLeaveFeedback={onLeaveFeedback} onReset={onReset} totalFeedback={totalFeedback} />
      {totalFeedback > 0 ? (
      <Feedback
        good={feedback.good}
        neutral={feedback.neutral}
        bad={feedback.bad}
        total={totalFeedback}
        positive={positiveFeedback}
      />
      ) : (
      <p>No feedback yet</p>
      )}
    </>
  );
};

export default App
