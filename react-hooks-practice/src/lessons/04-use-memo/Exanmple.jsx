/*
    useMemo : 함수 결과(계산 결과)를 메모이제이션하는 훅

    const 결과 = useMemo(()=>{계산식}, 의존성 배열)

    특징
    - 계산 "결과"를 기억하고, 의존성이 바뀔 때만 다시 계산한다.
    - 무거운 계산을 관계없는 state 변경으로 부터 보호한다.
    - 객체, 배열의 참조를 유지하면서 memo 자식의 리렌더링을 막아준다.
*/

import { useMemo, useState } from "react"

function slowDouble(n){
    const end = Date.now() + 500

    while(Date.now()<end){}

    return n * 2
}
function Step1(){
    const [number, setNumber] = useState(1)
    const [text, setText] = useState('')

    const result1 = slowDouble(number)
    const result2 = useMemo(()=> slowDouble(number), [number])
    return(
        <div className="card">
            <h3>STEP 1. 느린 계산 비교</h3>
            <p>{number} x 2 = {result1} (userMemo X) / {result2} (userMemo O)</p>
            <button onClick={()=>{setNumber(number + 1)}}>number+1</button>
            <p>
                <input type="text" value={text} onChange={(e)=>setText(e.target.value)}/>
            </p>
        </div>
    )
}

// 기본틀
function Example() {
    return(
        <>
        useMemo
        <Step1></Step1>
        </>
    )
}
export default Example