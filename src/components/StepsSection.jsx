import React, { useEffect, useRef, useState } from 'react';
import FriendsActivity from './FriendsActivity';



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


const StepsSection = () => {
	const input = useRef(null);
  const [inputValue, setInputValue] = useState('');
  const [leader, setLeader] = useState(false)
  const [loading, setLoading] = useState(false);
	const [stepsModal, setStepsModal] = useState(false)
	const [data, setData] = useState(false)
	const today = new Date();
	const options = { day: 'numeric', month: 'short' };
	const formattedDate = today.toLocaleDateString('en-US', options);

  
	const todayDate = today.getDate();
	
	// Массив из 7 дней: 3 до, сегодня и 3 после
	const days = [-3, -2, -1, 0, 1, 2, 3].map(offset => {
	  const date = new Date(today);
	  date.setDate(todayDate + offset);
	  return date;
	});
	
	function formatTime(seconds) {
		const minutes = Math.floor(seconds / 60);
		const secs = seconds % 60;
		const formattedMinutes = String(minutes).padStart(2, '0');
		const formattedSeconds = String(secs).padStart(2, '0');
		return `${formattedMinutes}:${formattedSeconds}`;
	 }
 
 

  const api = async (path) => {
    try {
      const count = parseFloat(inputValue);
      if (isNaN(count)) return;

      setLoading(true);
	 
		
	 
      const initData = window.Telegram?.WebApp?.initData || '';
      const response = await fetch(path, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-telegram-init-data': initData
        },
        body: JSON.stringify({ count: inputValue })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
 
      setInputValue(''); // очистим input
      input.current.value = '';
		const dataInner = await fetchData('https://handytest.ru/api/plans/today')
		const dataLiderboard = await fetchData('https://handytest.ru/api/leaderboard/get')
		setLeader(dataLiderboard)
		setData(dataInner)
    } catch (error) {
      console.error('Ошибка при отправке калорий:', error);
    } finally {
      setLoading(false);
    }
  };
 const addSteps = async () => { 
 
	 await api('https://handytest.ru/api/steps/add').then(()=>{
	 
			setStepsModal(false)
	 })
 
}
  useEffect( () => {
	const load = async () => {
		const dataInner = await fetchData('https://handytest.ru/api/plans/today')
		const dataLiderboard = await fetchData('https://handytest.ru/api/leaderboard/get')
		setLeader(dataLiderboard)
 
		setData(dataInner)
 
	}
	load()
	 
 }, []);
	
	
	return (
  <section className="steps__wrapper">
	<section className={`steps__add ${stepsModal ? 'activeModal' : ""}`}>
		<div className='steps__wrapper-add add__more'>
			<button onClick={() => setStepsModal(false)} className="back back__steps">
            <svg width="8" height="14" viewBox="0 0 8 14" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7 1L2.41421 5.58579C1.63317 6.36683 1.63317 7.63316 2.41421 8.41421L7 13" stroke="#524A4A" strokeWidth="2"/>
            </svg>
          </button>
		 
			<input onChange={(e) => setInputValue(e.target.value)} type="number" min="0"
				className='add__kilocalories input__calories' placeholder='Add Steps...' />
			<button disabled={!inputValue || loading} className='add__kilocalories' onClick={() => addSteps()}>{loading ? 'Loading..' : 'Add'}</button>
		</div>

	</section>
    <div className="steps__title">
      <div className="steps__edge">
        <div className="icon__steps">
          {/* SVG иконка */}
          <svg width="74" height="69" viewBox="0 0 74 69" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g filter="url(#filter0_d_37_2450)">
              <path d="M35.9578 34.9999C36.51 34.9999 36.9577 35.4477 36.9578 35.9999C36.9578 36.5521 36.51 36.9999 35.9578 36.9999H28.8269C28.2747 36.9998 27.8269 36.5521 27.8269 35.9999C27.827 35.4477 28.2748 35 28.8269 34.9999H35.9578ZM45.0886 30.9999C45.6407 31 46.0885 31.4477 46.0886 31.9999C46.0886 32.5521 45.6408 32.9998 45.0886 32.9999H28.8269C28.2747 32.9998 27.8269 32.5521 27.8269 31.9999C27.827 31.4477 28.2748 31 28.8269 30.9999H45.0886ZM32.698 17.0487C33.8593 16.2856 35.4442 16.2475 36.6521 16.953L41.0056 19.496C41.568 19.8244 42.2292 19.9998 42.905 19.9999H44.947C47.4683 19.9999 49.5122 21.7909 49.5125 23.9999V24.4999C49.5125 26.9851 47.2131 28.9997 44.3767 28.9999H30.1101C26.9584 28.9999 24.4031 26.7613 24.4031 23.9999V18.9999C24.4033 17.8956 25.425 17.0001 26.6853 16.9999C27.1792 16.9999 27.6603 17.1406 28.0554 17.4003L28.5115 17.7001C29.4584 18.3223 30.7609 18.3223 31.7078 17.7001L32.698 17.0487ZM35.3855 18.6171C34.983 18.3821 34.4551 18.395 34.0681 18.6493L33.0769 19.2997C31.3184 20.4552 28.9008 20.4552 27.1423 19.2997L26.6853 18.9999V23.9999C26.6853 25.6567 28.2191 26.9999 30.1101 26.9999H44.3767C45.9524 26.9997 47.2302 25.8805 47.2302 24.4999V23.9999C47.23 22.8955 46.2076 21.9999 44.947 21.9999H42.905C41.7785 21.9998 40.6773 21.7075 39.74 21.16L35.3855 18.6171Z" fill="#040415"/>
            </g>
            <defs>
              <filter id="filter0_d_37_2450" x="-0.738281" y="-1" width="75.392" height="72" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                <feFlood floodOpacity="0" result="BackgroundImageFix"/>
                <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                <feOffset dy="8"/>
                <feGaussianBlur stdDeviation="12"/>
                <feColorMatrix type="matrix" values="0 0 0 0 0.313726 0 0 0 0 0.254902 0 0 0 0 0.670588 0 0 0 0.48 0"/>
                <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_37_2450"/>
                <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_37_2450" result="shape"/>
              </filter>
            </defs>
          </svg>
        </div>
        <div className="title__steps-target">
          <p>Steps</p>
          <p>{data.steps && data.steps.completed || 0} Steps</p>
        </div>
      </div>
      <button onClick={() => setStepsModal(true)} className="steps__button-filter">
        <p>Add Steps</p>
     
		  <svg width="11" height="10" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
				<g clip-path="url(#clip0_1545_11084)">
				<path d="M7 0.540039V13.54" stroke="#000001" stroke-linecap="round" stroke-linejoin="round"/>
				<path d="M0.5 7H13.5" stroke="#000001" stroke-linecap="round" stroke-linejoin="round"/>
				</g>
				<defs>
				<clipPath id="clip0_1545_11084">
				<rect width="14" height="14" fill="white"/>
				</clipPath>
				</defs>
			</svg>

      </button>
    </div>
    <div className="steps__chart">
      <h6>Today</h6>
      <h6 className="steps__chart-title">Data, {formattedDate}</h6>
      {/* SVG график */}
 
	 
			<svg className="w-100" width="432" height="204" viewBox="0 0 432 204" fill="none" xmlns="http://www.w3.org/2000/svg">
			<path opacity="0.1" fill-rule="evenodd" clip-rule="evenodd" d="M2 11.086L10.9583 33.6073C14.5471 42.6293 27.6231 41.6473 29.8241 32.1905L30.183 30.6486C32.2587 21.73 44.5591 20.7333 48.0436 29.2014V29.2014C50.2793 34.6344 56.893 36.7114 61.8333 33.5319L67.2907 30.0196C75.8034 24.541 87.1811 29.0245 89.6679 38.8376L90.3285 41.4444C94.2583 56.9517 115.614 58.6497 121.945 43.9582L124.723 37.511C128.833 27.9737 139.8 23.456 149.435 27.3316L157.995 30.7749C162.905 32.7499 168.529 31.1259 171.631 26.8376V26.8376C177.096 19.2807 188.807 21.0095 191.855 29.8232L196.773 44.0424C199.589 52.1828 209.962 54.5547 216.036 48.447V48.447C219.159 45.3061 223.794 44.2092 227.994 45.617L256.072 55.0288C267.45 58.8426 279.897 53.6826 285.24 42.9378L292.207 28.926C296.435 20.4223 307.911 18.8715 314.245 25.9481V25.9481C318.508 30.7116 325.538 31.8109 331.052 28.5764L333.381 27.2102C341.788 22.2786 352.614 25.5471 356.887 34.3072L358.503 37.62C366.198 53.3933 389.09 52.1879 395.485 35.8442V35.8442C400.602 22.7662 417.177 18.493 427.814 27.6616L430 29.5455V204H2V11.086Z" fill="url(#paint0_linear_98_517)"/>
			<path opacity="0.1" fill-rule="evenodd" clip-rule="evenodd" d="M2 11.086L10.9583 33.6073C14.5471 42.6293 27.6231 41.6473 29.8241 32.1905L30.183 30.6486C32.2587 21.73 44.5591 20.7333 48.0436 29.2014V29.2014C50.2793 34.6344 56.893 36.7114 61.8333 33.5319L67.2907 30.0196C75.8034 24.541 87.1811 29.0245 89.6679 38.8376L90.3285 41.4444C94.2583 56.9517 115.614 58.6497 121.945 43.9582L124.723 37.511C128.833 27.9737 139.8 23.456 149.435 27.3316L157.995 30.7749C162.905 32.7499 168.529 31.1259 171.631 26.8376V26.8376C177.096 19.2807 188.807 21.0095 191.855 29.8232L196.773 44.0424C199.589 52.1828 209.962 54.5547 216.036 48.447V48.447C219.159 45.3061 223.794 44.2092 227.994 45.617L256.072 55.0288C267.45 58.8426 279.897 53.6826 285.24 42.9378L292.207 28.926C296.435 20.4223 307.911 18.8715 314.245 25.9481V25.9481C318.508 30.7116 325.538 31.8109 331.052 28.5764L333.381 27.2102C341.788 22.2786 352.614 25.5471 356.887 34.3072L358.503 37.62C366.198 53.3933 389.09 52.1879 395.485 35.8442V35.8442C400.602 22.7662 417.177 18.493 427.814 27.6616L430 29.5455V204H2V11.086Z" fill="url(#paint1_linear_98_517)"/>
			<path opacity="0.1" fill-rule="evenodd" clip-rule="evenodd" d="M2 11.086L10.9583 33.6073C14.5471 42.6293 27.6231 41.6473 29.8241 32.1905L30.183 30.6486C32.2587 21.73 44.5591 20.7333 48.0436 29.2014V29.2014C50.2793 34.6344 56.893 36.7114 61.8333 33.5319L67.2907 30.0196C75.8034 24.541 87.1811 29.0245 89.6679 38.8376L90.3285 41.4444C94.2583 56.9517 115.614 58.6497 121.945 43.9582L124.723 37.511C128.833 27.9737 139.8 23.456 149.435 27.3316L157.995 30.7749C162.905 32.7499 168.529 31.1259 171.631 26.8376V26.8376C177.096 19.2807 188.807 21.0095 191.855 29.8232L196.773 44.0424C199.589 52.1828 209.962 54.5547 216.036 48.447V48.447C219.159 45.3061 223.794 44.2092 227.994 45.617L256.072 55.0288C267.45 58.8426 279.897 53.6826 285.24 42.9378L292.207 28.926C296.435 20.4223 307.911 18.8715 314.245 25.9481V25.9481C318.508 30.7116 325.538 31.8109 331.052 28.5764L333.381 27.2102C341.788 22.2786 352.614 25.5471 356.887 34.3072L358.503 37.62C366.198 53.3933 389.09 52.1879 395.485 35.8442V35.8442C400.602 22.7662 417.177 18.493 427.814 27.6616L430 29.5455V204H2V11.086Z" fill="url(#paint2_linear_98_517)"/>
			<path d="M2 8.95812L10.9728 31.1983C14.5923 40.1699 27.6014 39.1815 29.824 29.7661L30.1784 28.2648C32.2758 19.38 44.5202 18.3764 48.0363 26.8011V26.8011C50.2851 32.1892 56.8441 34.2541 61.7739 31.1259L67.2805 27.6319C75.8347 22.2039 87.1956 26.7008 89.7177 36.5129L90.3427 38.9446C94.3051 54.3609 115.52 56.0667 121.895 41.4815L124.701 35.0613C128.835 25.6036 139.719 21.122 149.314 24.9271L158.047 28.3905C162.939 30.3306 168.524 28.7235 171.637 24.4801V24.4801C177.139 16.9786 188.797 18.7135 191.876 27.4922L196.739 41.3542C199.588 49.473 209.926 51.8515 216.036 45.7937V45.7937C219.165 42.691 223.771 41.6078 227.956 42.9906L256.223 52.3326C267.542 56.0732 279.893 50.9634 285.261 40.3195L292.176 26.6077C296.444 18.1443 307.873 16.592 314.244 23.6103V23.6103C318.521 28.3215 325.505 29.4105 331.013 26.225L333.369 24.8621C341.814 19.978 352.629 23.2464 356.955 31.9902L358.518 35.1492C366.272 50.8203 389.03 49.6342 395.479 33.3825V33.3825C400.628 20.4078 417.063 16.1636 427.7 25.203L430 27.1579" stroke="#B1A4FF" stroke-width="4" stroke-linecap="round"/>
			<defs>
			<linearGradient id="paint0_linear_98_517" x1="2" y1="2" x2="2" y2="204" gradientUnits="userSpaceOnUse">
			<stop stop-color="#BA26FF"/>
			<stop offset="1" stop-color="white"/>
			</linearGradient>
			<linearGradient id="paint1_linear_98_517" x1="2" y1="2" x2="2" y2="204" gradientUnits="userSpaceOnUse">
			<stop stop-color="#BA26FF"/>
			<stop offset="1" stop-color="white"/>
			</linearGradient>
			<linearGradient id="paint2_linear_98_517" x1="2" y1="2" x2="2" y2="204" gradientUnits="userSpaceOnUse">
			<stop stop-color="#BA26FF"/>
			<stop offset="1" stop-color="white"/>
			</linearGradient>
			</defs>
			</svg>
    </div>
    <div className="count__steps">
      <div className="relative">
        <h4>{data.calories && data.calories.burned || 0}</h4>
        <div className="growth__steps">
          <svg width="8" height="6" viewBox="0 0 8 6" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3.1566 1.04591C3.55679 0.519952 4.34804 0.519952 4.74824 1.04591L7.29612 4.39447C7.79704 5.05281 7.32754 6 6.5003 6H1.40454C0.577295 6 0.107795 5.05281 0.608716 4.39447L3.1566 1.04591Z" fill="white"/>
          </svg>
          14%
        </div>
      </div>
      <p className="total__kilo">Total Burned Kilocalories</p>
		<h6 className='calories__consumed'>Add Calories Consumed</h6>
		<div className='add__more'>
				<input
				ref={input}
				type="number"
				min="0"
				className='add__kilocalories input__calories'
				placeholder='Add Kcal..'
				onChange={(e) => setInputValue(e.target.value)}
				/>
				<button
				onClick={() => api('https://handytest.ru/api/calories/add')}
				className='add__kilocalories'
				disabled={!inputValue || loading}
				>
				{loading ? 'Adding..' : 'Add'}
				</button>
			</div>
		  <div className="data__kilo">
        <div>
          <div className="relative">
            <p className="title__kilo-item">{data.calories && data.calories.consumed || 0}</p>
            <div className="growth__steps">
              <svg width="8" height="6" viewBox="0 0 8 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3.1566 1.04591C3.55679 0.519952 4.34804 0.519952 4.74824 1.04591L7.29612 4.39447C7.79704 5.05281 7.32754 6 6.5003 6H1.40454C0.577295 6 0.107795 5.05281 0.608716 4.39447L3.1566 1.04591Z" fill="white"/>
              </svg>
            </div>
          </div>
          <p>Calories</p>
        </div>
        <div>
          <div className="relative">
            <p className="title__kilo-item">{data.steps && formatTime(data.steps.completed) || 0}</p>
            <div className="growth__steps">
              <svg width="8" height="6" viewBox="0 0 8 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3.18846 4.95409C3.58865 5.48005 4.3799 5.48005 4.7801 4.95409L7.32798 1.60553C7.8289 0.947194 7.3594 0 6.53216 0H1.4364C0.609155 0 0.139655 0.947195 0.640576 1.60553L3.18846 4.95409Z" fill="white"/>
              </svg>
            </div>
          </div>
          <p>Time</p>
        </div>
        <div>
          <div className="relative">
            <p className="title__kilo-item">{data.distance && data.distance.completed || 0}</p>
            <div className="growth__steps">
              <svg width="8" height="6" viewBox="0 0 8 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3.18846 4.95409C3.58865 5.48005 4.3799 5.48005 4.7801 4.95409L7.32798 1.60553C7.8289 0.947194 7.3594 0 6.53216 0H1.4364C0.609155 0 0.139655 0.947195 0.640576 1.60553L3.18846 4.95409Z" fill="white"/>
              </svg>
            </div>
          </div>
          <p>Kilometers</p>
        </div>
      </div>
    </div>
	 <FriendsActivity leader={leader} />
  </section>
)};

export default StepsSection; 