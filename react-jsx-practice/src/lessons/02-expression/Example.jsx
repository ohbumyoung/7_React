// JSX 안에서 자바스크립트 문법을 사용하려면 중괄호{} 안에 작성할 수 있다.

// 기본틀
function Example2(){
     const name = '오범영'
     const age = 29
     const hobbies = ["운동","산책","요가"]
     const user = {nickname: '냠냠', level:100}

    function welcome(who) {
        return `${who}님, 환영합니다!`
    }
    return(
        <>
            {/* 변수 사용 */}
            <h2>{name}</h2>

            {/* 계산식 사용 */}
            <p>나이:{age}</p>
            <p>내년 나이 : {age + 1}</p>  

            {/* 함수 호출 */}
            <p>{welcome(name)}</p>  

            {/* 객체, 배열값 표현 */}
            <p>
                첫번째 취미: {hobbies[0]} <br></br>
                닉네임: {user.nickname} / 레벨: {user.level}
            </p>    

            <p>
                [{true}] [{false}] [{null}] [{undefined}] <br/>
                true, false, null, undefined는 화면에 아무것도 표시하지 않는다.
            </p>
        
        </>
    )

}
export default Example2