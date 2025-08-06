import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import QuestionList from '../components/QuestionList';
import SearchBar from '../components/SearchBar';

const HomePage: React.FC = () => {
  const questions = useSelector((state: RootState) => state.questions.list);
  const loading = useSelector((state: RootState) => state.questions.loading);
  const error = useSelector((state: RootState) => state.questions.error);

  return (
    <div className="p-4">
      <SearchBar />
      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}
      <QuestionList questions={questions} />
    </div>
  );
};

export default HomePage;