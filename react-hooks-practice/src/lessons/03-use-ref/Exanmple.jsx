import { useRef, useState } from "react";

function Step1(){
    const inputRef = useRef(null)

    return(
        <div className="card">
            <h3>STEP 1. DOM접근</h3>
            <input type="text" ref={inputRef }/>
            <div className="btn-row">
                <button onClick={()=>{ inputRef.current.focus( )}}>포커스 주기</button>
                <button onClick={()=>{ inputRef.current.value = ''; inputRef.current.focus();}}>비우고 포커스</button>
                <button onClick={()=>{ console.log( inputRef.current.value)}}>입력값 출력(콘솔)</button>
            </div>
        </div>
    )
}

function Step2(){
    const [stateCount, setStateCount] = useState(0)
    const [, setTick] = useState(0)
    const refCount = useRef(0)
    return(
        <div className="card">
            <h3>STEP 2. useState vs useRef</h3>
            <p>state : {stateCount}</p>
            <p>ref : {refCount.current}</p>

        <div className="btn-row">
            <button onClick={()=> { setStateCount(stateCount+1)}}>state + 1</button>
            <button onClick={()=> {refCount.current +=1; console.log("ref=", refCount.current)}}>ref + 1</button>
            <button onClick={()=> { setTick((t)=>t+1)}}>리랜더링(화면 다시그리기)</button>
        </div>
        </div>
    )
}

// 기본틀
function Example() {
    return(
        <>
        useRef
        <Step1></Step1>
        <Step2></Step2>
        </>
    )
}
export default Example