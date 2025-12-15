import React from 'react';
import avatar from '../assets/images/avatar.png';

const Avatar = ({profile}) =>   {
 
	
	return (
	 
			<img className="avatar" src={`${profile || avatar}`} alt="avatar" />
 
 	  
)};

export default Avatar; 