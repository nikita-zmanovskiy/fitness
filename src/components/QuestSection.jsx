import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const initData = window.Telegram?.WebApp?.initData || '';
const fetchData = async (path) => {
	try {
		const initData = window.Telegram?.WebApp?.initData || '';

		const response = await fetch(path, {
			method: 'GET',
			headers: {
				'x-telegram-init-data': initData
			}
		});

		if (!response.ok) {
			throw new Error(`HTTP error! status: ${response.status}`);
		}

		const data = await response.json();
		return data;
	} catch (error) {
		console.error('Ошибка при запросе профиля:', error);
		return null; // важно: чтобы всегда что-то возвращать
	}
};
const QuestSection = ({ onStart }) => {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    gender: '',
    age: '',
    height: '',
    weight: '',
    goal: '',
    activity_level: '',
    dietary_preferences: '',
    allergies: [],
    target_weight: '',
    target_measurements: {
      chest: '',
      waist: '',
    },
  });
  const [error, setError] = useState(null);
	const [loading, setLoading] = useState(false);
 
 

	const isFormComplete = () => {
		const requiredKeys = Object.keys(form);
		for (let key of requiredKeys) {
		  if (typeof form[key] === 'object' && !Array.isArray(form[key])) {
			 // вложенные поля
			 const subKeys = Object.keys(form[key]);
			 for (let subKey of subKeys) {
				if (!form[key][subKey]) return false;
			 }
		  } else {
			 if (!form[key] || form[key].length === 0) return false;
		  }
		}
		return true;
	 };
	 
  const questions = [
    {
      label: 'What is your gender?',
      key: 'gender',
      type: 'select',
      options: ['male', 'female'],
    },
	 {
		label: 'Your age',
		key: 'age',
		type: 'number',
		max: 120,
		min: 5
	 },
	 {
		label: 'Your height (cm)',
		key: 'height',
		type: 'number',
		max: 250,
		min: 50
	 },
    {
		label: 'Your weight (kg)',
		key: 'weight',
		type: 'number',
		max: 300,
		min: 20
	 },
    {
      label: 'Your fitness goal',
      key: 'goal',
      type: 'select',
      options: ['gain_muscle', 'lose_weight', 'maintain'],
    },
    {
      label: 'Your activity level',
      key: 'activity_level',
      type: 'select',
      options: ['sedentary', 'light', 'moderate', 'high'],
    },
    {
      label: 'Any dietary preferences?',
      key: 'dietary_preferences',
      type: 'select',
      options: ["vegan", "vegetarian", "omnivore"],
    },
    {
      label: 'Allergies (comma separated)',
      key: 'allergies',
      type: 'text',
    },
	 {
		label: 'Target weight (kg)',
		key: 'target_weight',
		type: 'number',
		max: 300,
		min: 20
	 },
	 {
		label: 'Target chest (cm)',
		key: 'target_measurements.chest',
		type: 'number',
		max: 200,
		min: 50
	 },
    {
		label: 'Target waist (cm)',
		key: 'target_measurements.waist',
		type: 'number',
		max: 150,
		min: 30
	 }
  ];

  const handleChange = (e) => {
    const { value } = e.target;
    const key = questions[step].key;

    if (key.includes('.')) {
      const [parent, child] = key.split('.');
      setForm(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else if (key === 'allergies') {
      setForm(prev => ({ ...prev, [key]: value.split(',').map(a => a.trim()) }));
    } else {
      setForm(prev => ({ ...prev, [key]: value }));
    }
  };

  const handleNext = () => {
    if (step < questions.length - 1) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1);
    }
  };

  const handleSubmit = async () => {
	if (!isFormComplete()) {
	  setError('Please fill in all fields.');
	  return;
	}
 
	try {
	  setError(null);
	  setLoading(true);
 
	  const res = await fetch('https://handytest.ru/api/plans/generate', {
		 method: 'POST',
		 headers: {
			'Content-Type': 'application/json',
			'x-telegram-init-data': initData,
		 },
		 body: JSON.stringify(form),
	  });
 
	  if (!res.ok) throw new Error(`Ошибка: ${res.status}`);
 
	  const data = await res.json();
	 
	  onStart(); // переход на следующую страницу
	} catch (e) {
	  console.error('Ошибка при отправке:', e);
	  setError('Data cannot be greater than 300 or less than 5');
	} finally {
	  setLoading(false);
	}
 };
 

  const q = questions[step];

  return (
    <section className="quest__wrapper">
      <div className="dot">
        {questions.map((_, i) => (
          <div key={i} className={i === step ? 'active' : ''}></div>
        ))}
      </div>
      <p className="ques">{q.label}</p>
      <div className="ques__items">
        {q.type === 'select' ? (
          q.options.map((opt) => (
            <div
              key={opt}
              className={form[q.key] === opt ? 'active__ques' : ''}
              onClick={() => setForm(prev => ({ ...prev, [q.key]: opt }))}
            >
              <p>{opt}</p>
            </div>
          ))
        ) : (
         <input
				type={q.type}
				value={
					q.key.includes('.')
						? form[q.key.split('.')[0]][q.key.split('.')[1]]
						: form[q.key] || ''
				}
				onChange={handleChange}
				min={q.min}
				max={q.max}
				/>

        )}
      </div>
		 
      <div className="nav__ques">
        {step > 0 && (
          <button className="back" onClick={handleBack}>
            <svg width="8" height="14" viewBox="0 0 8 14" fill="none" xmlns="http://www.w3.org/2000/svg">
						<path d="M7 1L2.41421 5.58579C1.63317 6.36683 1.63317 7.63316 2.41421 8.41421L7 13" stroke="#524A4A" strokeWidth="2"/>
					</svg>
          </button>
        )}
        {step < questions.length - 1 ? (
          <button className="select" onClick={handleNext}>
            <p>Next</p>
          </button>
        ) : (
          <button className="select" onClick={handleSubmit}>
            <p>Start Now</p>
          </button>
        )}
      </div>
		{error && <p className="error__select">{error}</p>}
		{loading && <span class="loader"></span>}

    </section>
  );
};

export default QuestSection;
