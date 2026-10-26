// 컴포넌드 : 화면 조각을 반환하는 함수
// 이름은 반드시 "대문자"로 시작해야 한다.
// example (x), Example(o)



//기본 틀
    function Example() {
// retun 뒤의 괄호 () 안에 작성한 HTML 부분이 JSX 영역이다.
// *괄호를 사용하면 여러 줄을 작성할 수 있다.
        return (
            <>
                {/* 바깥을 감싸는 부모는 하나여야 한다 */}
                <h2>안녕 리젝트</h2>
                <p>JSX는 HTML과 거의 유사하지만, JavaScript내에서 사용하는 문법이다.</p>
                <ul>
                    <li>반드시 하나의 요소로 감싸야 한다.</li>
                    <li>닫는 태그가 없어도 꼭 닫아줘야한다.(br, hr ...등)</li>
                    <li>일부 속성의 이름이 다르게 표현된다.(class, for ... 등)</li>
                </ul>
            </>
        )
    }

    export default Example