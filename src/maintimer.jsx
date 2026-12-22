import './maintimer.css';
import Timer from './timer';
import React from 'react';
import { useState,useRef,useEffect } from 'react';
import Startfocus from './startfocusbutton';
import CustomTags from './tag';
import TaskList from './fulltasklist';


export function Maintimer( ){
    const [focusDuration,setFocusDuration]=useState(25*60
    );
    const [breakDuration,setBreakDuration]=useState(5*60);
    const [taskName, setTaskName] = useState('');
    const [phase,setPhase]=useState('start');
    const [isTimeUp, setIsTimeUp] = useState(false);
    const [timerKey,setTimerKey]=useState(0);
    const [taskList,setTaskList]=useState([]);
    const [currentTask, setCurrentTask] = useState('');
    const [focusSwap,setFocusSwap]=useState(25);
    const [breakSwap,setBreakSwap]=useState(5);
    const [startRemaining,setStartRemaining]=useState(null);
    const [whichSwap,setWichSwap]=useState('');
    const [currentTime,setCurrentTime]=useState(null);
    const [finishTime,setFinishTime]=useState(null);
    const [realDuration,setRealDuration]=useState(0);
    const [taskObject,setTaskObject]=useState([]);

function handleStart() {
  const name = taskName.trim();
  setPhase('focus');
  setCurrentTime(
    new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  );
 
  if (name !== '') {
    setCurrentTask(name);
    if (!taskList.includes(name)) {
      setTaskList([...taskList, name]);
    }
  }
  setTaskName('');
}
 
function saveTask({ name, calculatedTime, startTime, endTime }) {
  setTaskObject((prev) => [
    ...prev,                        
    {
      id: crypto.randomUUID(),
      name,
      calculatedTime,
      startTime,
      endTime,
    },                            
  ]);
}

function finishSession() {
  const elapsed = currentDuration - remainingRef.current;
  const total = Math.round(elapsed + overTimeRef.current);
  const endTime = new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  saveTask({
    name: currentTask,
    calculatedTime: total,
    startTime: currentTime,
    endTime,
  });
  setRealDuration(elapsed);
  setFinishTime(endTime);
}

function resetTimer() {
  setStartRemaining(null);
  setIsTimeUp(false);
  setTimerKey((k) => k + 1);
}

function handleEnd() {
  finishSession();
  resetTimer();
  setPhase('end');
}

function handleBreak() {
  finishSession();
  resetTimer();
  setPhase('break');
} 

    function handleSwap() {
    setTaskName(taskName);
  }

  function handlePause() {
    setPhase(phase === 'paused' ? 'focus' : 'paused');
  }

  
 function handleRestart() {
  setIsTimeUp(false);
  setTimerKey((k) => k + 1);   // 重新挂载 Timer，回到起点
  setPhase('focus');           // 直接开始计时
}

// Timeup

function handleTimeUp() {
  setIsTimeUp(true);
  // 也可以在这里做别的事，比如播放提示音、记录数据
}
 
let mainLabel;
let mainAction;

if (isTimeUp) {
  mainLabel = 'Restart'; 
  mainAction = handleRestart;
} else if (phase === 'paused') {
  mainLabel = 'Resume';
  mainAction = handlePause;
} else {
  mainLabel = 'Pause';
  mainAction = handlePause;
}

let currentDuration=focusDuration;

if (phase==='break'){
    currentDuration=breakDuration;
}
// 

function removeTag(name) {
  setTaskList(taskList.filter((task) => task !== name));
};

function swapTask(task){
  setCurrentTask(task);
}

const formatTime = (totalSeconds) => {
  const minutes = Math.floor(totalSeconds / 60);
  return `${minutes}`;
};

let currentFocusMin=formatTime(focusDuration);
let currentBreakMin=formatTime(breakDuration);

let remainingRef=useRef(focusDuration);

function handleSwap(e) {
  if (e.target.name==='focusInput'){ 
   
  const newDuration = Number(focusSwap) * 60;
  if (!(newDuration > 0)) return;

  if (newDuration >= focusDuration) {
    // 变大（或相同）：只改 duration，库接着往下走
    setFocusDuration(newDuration);
    setFocusSwap('');
    return;
  }

  // 变小：用剩余时间算新的起点
  const elapsed = focusDuration - remainingRef.current;   // 已走多少秒
  const newRemaining = newDuration - elapsed;             // 新的剩余秒数

  if (newRemaining > 0) {
    setFocusDuration(newDuration);
    setStartRemaining(Math.round(newRemaining));          // 作为初始剩余时间传下去
    setTimerKey((k) => k + 1);                            // 重新挂载，从新的剩余时间继续
    setFocusSwap('');
  } else {
    setSwapError('New duration is shorter than the time already spent');
  }
}else{
  console.log('changed');
  const newDuration = Number(breakSwap) * 60;
  if (!(newDuration > 0)) return;

 
  if (newDuration >= breakDuration) {
    // 变大（或相同）：只改 duration，库接着往下走
    setBreakDuration(newDuration);
    setBreakSwap('');
    return;
  }

  // 变小：用剩余时间算新的起点
  const elapsed = breakDuration - remainingRef.current;   // 已走多少秒
  const newRemaining = newDuration - elapsed;             // 新的剩余秒数

  if (newRemaining > 0) {
    setBreakDuration(newDuration);
    setStartRemaining(Math.round(newRemaining));          // 作为初始剩余时间传下去
    setTimerKey((k) => k + 1);                            // 重新挂载，从新的剩余时间继续
    setBreakSwap('');
  } else {
    setSwapError('New duration is shorter than the time already spent');
  }
}
}

  
function handleKeyDown(e) {
  if (e.key === 'Enter') {
    handleSwap(e);
  }
 
}


function changeTimer(){
  setFocusDuration(Number(focusSwap) * 60);
  setBreakDuration(Number(breakSwap) * 60);
}

const overTimeRef = useRef(0);

useEffect(() => {
  console.log('taskObject 更新了:', taskObject);
}, [taskObject]);

function handleTaskDelete(id) {
  setTaskObject(taskObject.filter((task) => task.id !== id));
}
 
    return(
        <>
        <div className="timer"> 
        <h1>Focus</h1>

        <p>{currentTask || 'Ready when you are'}</p>

        <Timer duration={currentDuration} checkPhase={phase} onTimeUp={handleTimeUp} onRestart={handleRestart} key={timerKey}   initialRemaining={startRemaining}
  remainingRef={remainingRef} overTimeRef={overTimeRef} />

        <div className="control">

        <input
          type="text"
          className="input"
          placeholder="Please enter your task name here"
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              handleStart();
            }
          }}
        />

            {(phase === 'start' || phase === 'break' || phase==='end') &&  (
            <button className="btn" onClick={handleStart}>
                Start focus
            </button>
            )}

             {/* {phase === 'focus' && (
            <button className="btn" onClick={handleSwap}>
                Swap task
            </button>
            )}  */}
        {/* {phase !='start' && (   
            <button
                        className="btn" 
                        onClick={mainAction}
                        disabled={phase === 'start'}
                        >
                        {mainLabel}
                    </button>)} */}

            {phase==='focus' && (
              <>
              <button 
                className="btn" 
                onClick={handlePause}>
                Pause
              </button>     
              </>
            )}
                
            {phase==='paused' && (
               <button 
              className="btn" 
                onClick={handlePause}>
                Resume
              </button>
            )}

            {(phase==='focus' || phase==='paused') && (
               <button 
              className="btn" 
                onClick={handleRestart}>
                Restart
              </button>
            )}

            {(phase!='start' && phase!='end') && (
                <button
            className="btn"
            onClick={handleEnd}
            >
            End focus
            </button>
            )}

            {phase!='break' && (
                     <button
            className="btn"
            onClick={handleBreak}
            >
            Start breaking
            </button>
            )}
            
   
       </div>
       
       <hr className='seperateLine'/>

         <div>  
            <CustomTags onSwap={swapTask} renderTask={taskList} onRemove={removeTag}/>
        </div>
       </div>

       <div>
        <h2>Customize timer</h2>
        
        <div> 
        Focus   
     
        <input className='timeSwapInput'
              placeholder={currentFocusMin}
              value={focusSwap}
              name='focusInput'
              onChange={(e)=>setFocusSwap(e.target.value)}
              onKeyDown={handleKeyDown}
            />

       minutes </div>

             <div> 
        Break   
         <input className='timeSwapInput'
         placeholder={currentBreakMin}
         value={breakSwap}
         name='BreakInput'
              onChange={(e)=>setBreakSwap(e.target.value)}
              onKeyDown={handleKeyDown}
          />
       minutes </div>
      <button onClick={changeTimer}
       
      >
        Confirm
      </button>
       </div>


<div>
  Today's task  
  <TaskList taskElment={taskObject} onTaskDelete={handleTaskDelete}/>
 
    
</div>
接下来就是做列表
      
 
        </>
    )
}