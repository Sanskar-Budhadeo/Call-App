import React from 'react'
import Card from './components/card'


const App = () => {
  const userContacts = [
    {
      id: 1,
      name: "John",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Vikrant",
      isOnline:"Active",
      msg: "Call me"
    },
    {
      id: 2,
      name: "Sarah",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
      isOnline: "Active",
      msg:"Where are you?"
    },
    {
      id: 3,
      name: "Aj",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Santosh",
      isOnline: "Active",
      msg:"Urgent call"
    },
    {
      id: 4,
      name: "Mr. Pete",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Gupta",
      isOnline: "Active",
      msg:"Hello?"
    },
     {
      id: 5,
      name: "Mr. Norman",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Vikrant",
      isOnline: "Active",
      msg:"Hello?"
    },
     {
      id: 6,
      name: "Mr. Kalam",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
      isOnline: "Active",
      msg:"Hello?"
    }
  ];
  return (
    <div className='body'>
      <div className='headSpace'><h1 className='heading'>Call App</h1></div>
      {userContacts.map((e, idx)=>{
        return <div key={idx}><Card name={e.name} message={e.msg} status={e.isOnline} image={e.image} /></div>
      })}
    </div>
  )
}

export default App
