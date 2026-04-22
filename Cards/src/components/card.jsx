import React from 'react'

const card = (props) => {
  return (
    <>
      <div className="card">
      <div className='top'>
        <img src={props.image} alt="profile pic" />
        <span className='status'>{props.status}</span>
      </div>
 
      <div className="center">
        <h1 className='name'>{props.name}</h1>
        <p className='msg'>{props.message}</p>
      </div>

      <div className="bottom">
        <button className='call'>Call</button>
        </div>
      </div>
      
    </>
  )
}

export default card
