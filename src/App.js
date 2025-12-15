import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import './App.css';
// import './components/index.css';
import NavigationBar from './components/NavigationBar';
import './components/NavigationBar.css';
import Avatar from './components/Avatar';
import './components/Avatar.css';
import SectionData from './components/SectionData';
import './components/SectionData.css';
import StepsSection from './components/StepsSection';
import './components/StepsSection.css';
import FriendsActivity from './components/FriendsActivity';
import './components/FriendsActivity.css';
import QuestSection from './components/QuestSection';
import './components/QuestSection.css';
import TakePhotoSection from './components/TakePhotoSection';
import './components/TakePhotoSection.css';
import BottomNavigation from './components/BottomNavigation';
import './components/BottomNavigation.css';
import Training from './components/Training';
import './components/Training.css';
 
 

import running_in_place from './assets/images/running_in_place.png';
import jump_rope from './assets/images/jump_rope.png';
import burpees from './assets/images/burpees.png';
import bodyweight_squats from './assets/images/bodyweight_squats.png';
import push_ups from './assets/images/push_ups.png';
import plank from './assets/images/plank.png';
import forward_lunges from './assets/images/forward_lunges.png';
import crunches from './assets/images/crunches.png';
import jumping_jacks from './assets/images/jumping_jacks.png';
import mountain_climbers from './assets/images/mountain_climbers.png';
import dumbbell_rows from './assets/images/dumbbell_rows.png';
import bicycle_crunches from './assets/images/bicycle_crunches.png';
import step_ups from './assets/images/step_ups.png';
import side_plank from './assets/images/side_plank.png';
import dance_aerobics from './assets/images/dance_aerobics.png';
import glute_bridge from './assets/images/glute_bridge.png';
import box_jumps from './assets/images/box_jumps.png';
import brisk_walking from './assets/images/brisk_walking.png';
import dynamic_stretching from './assets/images/dynamic_stretching.png';
import tabata from './assets/images/tabata.png';
import PageWrapper from './components/PageWrapper';

const images = {
  running_in_place,
  jump_rope,
  burpees,
  bodyweight_squats,
  push_ups,
  plank,
  forward_lunges,
  crunches,
  jumping_jacks,
  mountain_climbers,
  dumbbell_rows,
  bicycle_crunches,
  step_ups,
  side_plank,
  dance_aerobics,
  glute_bridge,
  box_jumps,
  brisk_walking,
  dynamic_stretching,
  tabata,
};
// query_id=AAH-H-J7AAAAAP4f4nvg4OIz&user=%7B%22id%22%3A2078416894%2C%22first_name%22%3A%22alkhanov%22%2C%22last_name%22%3A%22%22%2C%22username%22%3A%22HamerTag%22%2C%22language_code%22%3A%22ru%22%2C%22is_premium%22%3Atrue%2C%22allows_write_to_pm%22%3Atrue%2C%22photo_url%22%3A%22https%3A%5C%2F%5C%2Ft.me%5C%2Fi%5C%2Fuserpic%5C%2F320%5C%2Fm7Qv81sUezi5bIdF1CtO52PZcZU3sUQbUyOSG7LgPZQ.svg%22%7D&auth_date=1752779492&signature=OtKdVTSDId7-M7NsngA76gtZoia5Db-FCi5w20TKT3UG87w6E78YeW-l6JaLQk2dnrZaw0ky3wuNGs3wKwCLCg&hash=fa0c6d2129161a64a2bf68ed3b49309e3dd0d4a8c4747e64be03ddf8561feedf

const fetchData = async (path) => {
	try {
		const initData = window.Telegram?.WebApp?.initData || '';
		 
		const response = await fetch(path, {
			method: 'GET',
			headers: {
				'x-telegram-init-data': initData,
				'Content-Type': 'application/json',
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



function MainPage() {
	const [data, setData] = useState(false)
	const [profile, setProfile] = useState(false)

	useEffect( () => {
		const load = async () => {
			const dataInner = await fetchData('https://handytest.ru/api/plans/today')
			const profileInner = await fetchData('https://handytest.ru/api/profile/me')
	 
			setData(dataInner)
			setProfile(profileInner.photo_url)
		}
		load()
		 
	 }, []);
  return (
    <>
   
      <Avatar profile={profile} />
      <SectionData data={data} />
		<PageWrapper />
   
     
      <div className="bottom__nav">
        <BottomNavigation />
      </div>
    </>
  );
}
function TrainingPlans() {
	const [plan, setPlan] = useState([])
	const [index, setIndex] = useState(0)
	const [show, setShow] = useState(false)
	const [img, setImg] = useState(false)
	const navigate = useNavigate();

	useEffect(() => {
		const load = async () => {
			const data = await fetchData('https://handytest.ru/api/plans/today')
			setPlan(data)
			 
		}
		load()
	 
		 
	 }, []);

	const handleClick = (key , name) => {
		// setIndex()
		if(!plan.exercises) return
		plan.exercises.map((item, index) => {
			if(item.key == key) {
				setIndex(index)
			}
		})

		// console.log(index)

		// console.log(images[key])
		setImg(images[key])
		setShow(true)
	}
	const closeHandle = () => {
		setShow(false)

	}
	const setComplete =  async (id, status) => {
		try {
			if(status) return setShow(false) 
			const initData = window.Telegram?.WebApp?.initData || '';
	
			const response = await fetch('https://handytest.ru/api/exercises/set_completed', {
				method: 'POST',
				headers: {
					'x-telegram-init-data': initData,
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({id})
			});
	
			if (!response.ok) {
				throw new Error(`HTTP error! status: ${response.status}`);
			}
	
			const data = await response.json();
	 
			window.location.reload();
			return data;
		} catch (error) {
			console.error('Ошибка при запросе профиля:', error);
			return null; // важно: чтобы всегда что-то возвращать
		}
	}

	console.log(plan, plan.exercises && plan.exercises.length == 0 )

 //activeModal
	return (
	  <>
	  <PageWrapper />
		  <section className='wrapper__traning'>
		  <section className={`steps__add ${show ? 'activeModal' : ""} `}>
				
				 
				
				<div className='steps__wrapper-add wrapper__more add__more'>
					<button onClick={closeHandle}  className="back back__steps">
						<svg xmlns="http://www.w3.org/2000/svg" width="20px" height="20px" viewBox="0 0 24 24" fill="none">
							<path fill-rule="evenodd" clip-rule="evenodd" d="M5.29289 5.29289C5.68342 4.90237 6.31658 4.90237 6.70711 5.29289L12 10.5858L17.2929 5.29289C17.6834 4.90237 18.3166 4.90237 18.7071 5.29289C19.0976 5.68342 19.0976 6.31658 18.7071 6.70711L13.4142 12L18.7071 17.2929C19.0976 17.6834 19.0976 18.3166 18.7071 18.7071C18.3166 19.0976 17.6834 19.0976 17.2929 18.7071L12 13.4142L6.70711 18.7071C6.31658 19.0976 5.68342 19.0976 5.29289 18.7071C4.90237 18.3166 4.90237 17.6834 5.29289 17.2929L10.5858 12L5.29289 6.70711C4.90237 6.31658 4.90237 5.68342 5.29289 5.29289Z" fill="#0F1729"/>
						</svg>
					</button>
					<img className='more__image' src={img} />
					<div className='more__description'>
					{plan.exercises && plan.exercises[index] && (
					<>
						<h6>{plan.exercises[index].name[0]}</h6>
						<p>Duration: <span>{plan.exercises[index].duration_minutes}m</span></p>
						<p>Reps: <span>{plan.exercises[index].reps}</span></p>
						<p>Sets:<span>{plan.exercises[index].sets}</span></p>
						<p>Calories burned:<span>{plan.exercises[index].calories_count}</span></p>
						<p>Status:<span>{plan.exercises[index].completed ? 'Completed' : 'Not Completed'}</span></p>
					</>
					)}
	 


					</div>

			 
					<button
					onClick={() => {
						if (plan.exercises && plan.exercises[index]) {
							setComplete(plan.exercises[index].id, plan.exercises[index].completed);
						}
					}}
					className="add__kilocalories"
					>
					{plan.exercises && plan.exercises[index] && !plan.exercises[index].completed
						? 'Completed'
						: 'Close Tab'}
					</button>
	</div>

			</section>
		 
				<div className="training__title">
				
					<button onClick={() => navigate('/main')} className="back back__trainig">
						
						<svg width="8" height="14" viewBox="0 0 8 14" fill="none" xmlns="http://www.w3.org/2000/svg">
						<path d="M7 1L2.41421 5.58579C1.63317 6.36683 1.63317 7.63316 2.41421 8.41421L7 13" stroke="#524A4A" strokeWidth="2"/>
						</svg>
					</button>
					<div className='title__description'> 
						<h6>
							Calories Goal: <span>{plan.calories && plan.calories.goal}</span>
						</h6>
						<p> 
							We generated a personalized training plan based on your answers

						</p>
					</div>

					 
				</div>
				<div className='plan__trainig'>
					<h6>Training Plan</h6>
					{plan.exercises && plan.exercises.map((item, i) => (
					<div className='item__plan' onClick={() => handleClick(item.key, item.name[0])} key={i}>
						<img src={images[item.key]} alt={item.name[0]} />
						<h6>{item.name[0]}</h6>
						{item.duration_minutes && (
							<div className='description'>
							<p>Duration:</p>
							<p className='description__green'>{item.duration_minutes}m</p>
							</div>
						)}
					</div>
					))}
					{plan.exercises && plan.exercises.length == 0 ?  (<p className='text__none'>There are no exercises for today</p>) : ''}
					
					

				</div>

			</section>
			<div className="bottom__nav">
				<BottomNavigation />
			</div>
	  </>
	);
 }

 function Settings() {
	const [plan, setPlan] = useState([])
	const [profile, setProfile] = useState(false)

	const navigate = useNavigate();

	useEffect(() => {
		const load = async () => {
			const data = await fetchData('https://handytest.ru/api/plans/today')
			const profileInner = await fetchData('https://handytest.ru/api/profile/me')

		 
			setPlan(data)
			setProfile( profileInner)

			
		}
		load()
	 
		 
	 }, []);

	return (
	  <>
	  <PageWrapper />
		 <div className="App">
			 

			<div className="take__title settings__title">
				<button onClick={() => navigate('/main')} className="back">
					<svg width="8" height="14" viewBox="0 0 8 14" fill="none" xmlns="http://www.w3.org/2000/svg">
					<path d="M7 1L2.41421 5.58579C1.63317 6.36683 1.63317 7.63316 2.41421 8.41421L7 13" stroke="#524A4A" strokeWidth="2"/>
					</svg>
				</button>
				<h6>Settings</h6>
			</div>
			<section className='settings__wrapper' >
				<div className='avatar__settings'>
					<img className="avatar" src={profile.photo_url && profile.photo_url} />
					<p className='settings__name'>{profile.first_name && profile.first_name || '@'}</p>

				</div>
				<div className='button__intake'>
					
					<p>Calorie Intake</p>	
					<p>{plan.calories && plan.calories.consumed} Kcal</p>
				</div>	 
				<div className='button__intake'>
					
					<p>Subscription:</p>	
					<p>{profile.subscription && profile.subscription.status ? 'Active' : 'Unactive' }</p>
				</div>	
				<div className='buttons__warpper-intake'>
					
					<button>
						<svg width="23" height="18" viewBox="0 0 23 18" fill="none" xmlns="http://www.w3.org/2000/svg">
						<path d="M2.62229 17.834C2.03474 17.834 1.53735 17.6305 1.13022 17.2235C0.723095 16.8165 0.519531 16.3188 0.519531 15.7316V2.49397C0.519531 1.90674 0.723095 1.4091 1.13022 1.00211C1.53735 0.595124 2.03474 0.391602 2.62229 0.391602H20.518C21.1055 0.391602 21.6029 0.595124 22.0101 1.00211C22.4172 1.4091 22.6208 1.90674 22.6208 2.49397V15.7316C22.6208 16.3188 22.4172 16.8165 22.0101 17.2235C21.6029 17.6305 21.1055 17.834 20.518 17.834H2.62229ZM20.8759 3.81265L12.136 9.40584C12.0466 9.45584 11.9541 9.4965 11.8587 9.52557C11.7632 9.55464 11.667 9.56865 11.5701 9.56865C11.4731 9.56865 11.377 9.55464 11.2815 9.52557C11.1862 9.4965 11.0937 9.45584 11.0042 9.40584L2.26436 3.81265V15.7316C2.26436 15.8363 2.29787 15.9223 2.36498 15.9886C2.4321 16.056 2.51795 16.0897 2.62229 16.0897H20.518C20.6223 16.0897 20.7081 16.056 20.7752 15.9886C20.8423 15.9223 20.8759 15.8363 20.8759 15.7316V3.81265ZM11.5701 7.94996L20.6969 2.13584H2.44327L11.5701 7.94996ZM2.26436 4.08121V2.75217V2.78702V2.74983V4.08121Z" fill="#74D366"/>
						</svg>

						Contact Us
					</button>	
					<button>
						<svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path d="M11.5705 17.4521C11.8178 17.4521 12.025 17.3684 12.192 17.2009C12.359 17.0346 12.4426 16.8265 12.4426 16.58V11.638C12.4426 11.3903 12.3589 11.1833 12.1917 11.017C12.0243 10.8496 11.817 10.7658 11.5698 10.7658C11.3225 10.7658 11.1153 10.8496 10.9483 11.017C10.7812 11.1833 10.6977 11.3903 10.6977 11.638V16.58C10.6977 16.8265 10.7814 17.0346 10.9486 17.2009C11.1159 17.3684 11.3232 17.4521 11.5705 17.4521ZM11.5701 8.77512C11.8363 8.77512 12.0595 8.68559 12.2396 8.50535C12.4196 8.32511 12.5097 8.103 12.5097 7.83671C12.5097 7.57043 12.4196 7.34718 12.2396 7.16694C12.0595 6.98786 11.8363 6.8971 11.5701 6.8971C11.3039 6.8971 11.0808 6.98786 10.9007 7.16694C10.7206 7.34718 10.6306 7.57043 10.6306 7.83671C10.6306 8.103 10.7206 8.32511 10.9007 8.50535C11.0808 8.68559 11.3039 8.77512 11.5701 8.77512ZM11.5721 22.9755C10.0436 22.9755 8.60707 22.686 7.26227 22.1057C5.91735 21.5255 4.74749 20.7394 3.75271 19.7452C2.75792 18.7509 1.9703 17.5823 1.38997 16.2381C0.80964 14.8939 0.519531 13.459 0.519531 11.931C0.519531 10.4031 0.809522 8.96695 1.38962 7.62273C1.96972 6.27734 2.75687 5.10874 3.75131 4.11452C4.74563 3.11915 5.91491 2.33186 7.25924 1.75161C8.60346 1.17136 10.0398 0.881836 11.5682 0.881836C13.0965 0.881836 14.5332 1.17136 15.878 1.75161C17.2229 2.33186 18.3927 3.11797 19.3876 4.11218C20.3824 5.1064 21.1699 6.27503 21.7502 7.61925C22.3305 8.96348 22.6208 10.3984 22.6208 11.9263C22.6208 13.4543 22.3306 14.8904 21.7507 16.2346C21.1706 17.58 20.3833 18.7486 19.389 19.7428C18.3946 20.7382 17.2253 21.5255 15.881 22.1057C14.5368 22.686 13.1005 22.9755 11.5721 22.9755ZM11.5701 21.2313C14.168 21.2313 16.3684 20.3301 18.1714 18.5277C19.9744 16.7253 20.8759 14.5253 20.8759 11.9287C20.8759 9.33208 19.9744 7.13203 18.1714 5.32966C16.3684 3.52728 14.168 2.62607 11.5701 2.62607C8.9722 2.62607 6.77185 3.52728 4.96886 5.32966C3.16586 7.13203 2.26436 9.33208 2.26436 11.9287C2.26436 14.5253 3.16586 16.7253 4.96886 18.5277C6.77185 20.3301 8.9722 21.2313 11.5701 21.2313Z" fill="#74D366"/>
							</svg>

						About App
					</button>	
					
				</div>	
			</section>
		 
			<div className="bottom__nav">
				 <BottomNavigation />
			 </div>
		 </div>
	  </>
	);
 }
 

function StepsOnly() {
  return (
	<>
	
		<PageWrapper />
		<main>
		

		<div className="App">
	
			<StepsSection />
			<div className="bottom__nav">
				<BottomNavigation />
			</div>
		</div>
	</main>
	</>
    
  );
}

function TakePhotoOnly() {
  return (
	<>
		<PageWrapper />
		<main>
		

      <div className="App">
       
        <TakePhotoSection />
		  <div className="bottom__nav">
			<BottomNavigation />
			</div>
      </div>
    </main>
	</>
    
  );
}

function QuestPage() {

  const navigate = useNavigate();
  // Переопределяем кнопку Start Now для перехода на /main
  return (
	<>
		<PageWrapper />
		<main>
	 
	   <div className="App">
        <QuestSection onStart={() => navigate('/main')} />
      </div>
    </main>
	</>
     
  );
}

function App() {

	const [show, setShow] = useState(false)
	useEffect(() =>{
		const load = async () => {
		 
			await fetchData('https://handytest.ru/api/profile/me')
			const dataInner = await fetchData('https://handytest.ru/api/plans/today')
	 
	 
		 
			if(dataInner.exercises) {
				setShow(true)

			}

			// сделать если не сгенерирован план то переводится на другую страницу 
		}
		load()


	}, [])
  return (
    <Router>
 
			<Routes>
				{show ? '' : <Route path="/" element={<QuestPage />} />}
				 
				<Route path="/main" element={<main><div className="App"><MainPage /></div></main>} />
				<Route path="/steps" element={<StepsOnly />} />
				<Route path="/training" element={<TrainingPlans />} />
				<Route path="/settings" element={<Settings />} />

				<Route path="/take-photo" element={<TakePhotoOnly />} />
			</Routes>


	 
       
    </Router>
  );
}

export default App;
