import React, { useRef, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

 const TELEGRAM_INIT_DATA = window.Telegram?.WebApp?.initData || '';

const TakePhotoSection = () => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const navigate = useNavigate();

  const [photo, setPhoto] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  

	useEffect(() => {
		let stream;
	
		async function startCamera() {
		try {
			stream = await navigator.mediaDevices.getUserMedia({
				video: {
				facingMode: { exact: "environment" } // это и укажет заднюю камеру
				}
			});
	
			if (videoRef.current) {
				videoRef.current.srcObject = stream;
			}
		} catch (err) {
	
			setError('Please allow access to the camera');
		}
		}
	
		startCamera();
	
		return () => {
		if (stream) {
			stream.getTracks().forEach(track => track.stop());
		}
		};
	}, []);
 

  const dataURLtoFile = (dataurl, filename) => {
    const arr = dataurl.split(','), mime = arr[0].match(/:(.*?);/)[1],
      bstr = atob(arr[1]), n = bstr.length, u8arr = new Uint8Array(n);
    for (let i = 0; i < n; i++) {
      u8arr[i] = bstr.charCodeAt(i);
    }
    return new File([u8arr], filename, { type: mime });
  };

  const sendPhotoToServer = async (dataUrl) => {
    setLoading(true);
    try {
      const file = dataURLtoFile(dataUrl, `photo_${Date.now()}.png`);
      const formData = new FormData();
      formData.append('image', file);
      const response = await fetch('https://handytest.ru/api/calories/add_by_image', {
        method: 'POST',
        headers: {
          'x-telegram-init-data': TELEGRAM_INIT_DATA
        },
        body: formData
      });
      const result = await response.json();
   	setMessage(result.new ? result.new + ' Kcal' : result.detail )
 
    } catch (err) {
      console.error('Ошибка отправки на сервер:', err);
    } finally {
      setLoading(false);
    }
  };

  const takePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (video && canvas) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/png');
      setPhoto(dataUrl);
      sendPhotoToServer(dataUrl);
    }
  };

  return (
    <section className="take__photo">
		<section className={`modal__window ${message ? 'active__modal_window' : ''}`}>
			<h6>{message}</h6>
			<p>The calories found will be recorded in the profile automatically</p>
			<button disabled={!message} onClick={() => navigate('/main')}>OK</button>
		</section>
      <div className="take__photo_wrapper">
			{error && <p className='error'>{error}</p>}
        <video autoPlay playsInline ref={videoRef} id="camera__video" style={{ display: photo ? 'none' : 'block' }} />
        <canvas ref={canvasRef} style={{ display: 'none' }} />
        <div className="take__title">
          <button onClick={() => navigate('/main')} className="back">
            <svg width="8" height="14" viewBox="0 0 8 14" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7 1L2.41421 5.58579C1.63317 6.36683 1.63317 7.63316 2.41421 8.41421L7 13" stroke="#524A4A" strokeWidth="2"/>
            </svg>
          </button>
          <h6>SCAN FOOD</h6>
        </div>
        <button className="scan__btn" onClick={takePhoto} disabled={loading || message}>
				{loading ? <span class="loader"></span> : <svg width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M2.63636 3.95455C2.63636 3.22955 3.22955 2.63636 3.95455 2.63636H6.59091V0H3.95455C1.76636 0 0 1.76636 0 3.95455V6.59091H2.63636V3.95455ZM2.63636 25.0455V22.4091H0V25.0455C0 27.2336 1.76636 29 3.95455 29H6.59091V26.3636H3.95455C3.22955 26.3636 2.63636 25.7705 2.63636 25.0455ZM25.0455 0H22.4091V2.63636H25.0455C25.7705 2.63636 26.3636 3.22955 26.3636 3.95455V6.59091H29V3.95455C29 1.76636 27.2336 0 25.0455 0ZM26.3636 25.0455C26.3636 25.7705 25.7705 26.3636 25.0455 26.3636H22.4091V29H25.0455C27.2336 29 29 27.2336 29 25.0455V22.4091H26.3636V25.0455ZM23.7273 18.2832V10.7168C23.7273 9.76773 23.2264 8.89773 22.4091 8.43636L15.8182 4.64C15.4095 4.40273 14.9614 4.28409 14.5 4.28409C14.0386 4.28409 13.5905 4.40273 13.1818 4.64L6.59091 8.42318C5.77364 8.89773 5.27273 9.76773 5.27273 10.7168V18.2832C5.27273 19.2323 5.77364 20.1023 6.59091 20.5636L13.1818 24.36C13.5905 24.5973 14.0386 24.7159 14.5 24.7159C14.9614 24.7159 15.4095 24.5973 15.8182 24.36L22.4091 20.5636C23.2264 20.1023 23.7273 19.2323 23.7273 18.2832ZM13.1818 21.315L7.90909 18.2832V12.18L13.1818 15.2514V21.315ZM14.5 12.9709L9.28 9.92591L14.5 6.92045L19.72 9.92591L14.5 12.9709ZM21.0909 18.2832L15.8182 21.315V15.2514L21.0909 12.18V18.2832Z" fill="#74D366"/>
          </svg>}
           
        </button>
        {photo && (
          <img className='ready__photo' src={photo} alt="Сделанное фото" style={{ width: '100%', objectFit: 'cover', height:'100%', borderRadius: 16 }} />
        )}
      </div>
    </section>
  );
};

export default TakePhotoSection; 