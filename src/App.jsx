import React, { useEffect, useState } from 'react'
import './App.css'

function App()  {
  const [days,setDays] = useState(0);
  const [hours,setHours] = useState(0);
  const [mins,setMinutes] = useState(0);
  const [sec,setSeconds] = useState(0);

  const deadline = "December, 31, 2025";

  const getTime =() => {
    const time = Date.parse(deadline)-Date.now()
    setDays(Math.floor(time/(1000*60*60*24)))
    setHours(Math.floor(time/(1000*60*60)%24))
    setMinutes(Math.floor((time/1000/60)%60))
    setSeconds(Math.floor((time/1000)%60))
  }

  useEffect(() => {
    const interval = setInterval(() => getTime(deadline),1000)
    return ()=> clearInterval(interval)
  },[])

  return(
    <>
    <div className="container">
      <h1 id='timer_heading'>COUNTDOWN TIMER</h1>
      <div className="row">
        <div className="col-3">
          <h1>{days<10 ? "0"+days: days}</h1>
          <span className="text">Days</span>
        </div>
        <div className="col-3">
        <h1>{days<10 ? "0"+hours: hours}</h1>
        <span className="text">Hours</span>
        </div>
        <div className="col-3">
        <h1>{days<10 ? "0"+mins: mins}</h1>
        <span className="text">Minutes</span>
        </div>
        <div className="col-3">
        <h1>{days<10 ? "0"+sec: sec}</h1>
        <span className="text">Seconds</span>
        </div>
      </div>
    </div>
    
    </>
  )
}
export default App