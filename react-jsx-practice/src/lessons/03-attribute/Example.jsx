// HTML 속성 (class, style, href, ...등)을 거의 그대로 사용하지만 일부 이름이 달라지는 항목들이 있다.
/* 
    - class -> className
    - for   -> htmlFor
      css 스타일 속성명
    - kebab-case -> camelCase
*/
// 기본틀
function Example3() {
    const boxStyle = {
        backgroundColor: 'yellow',

        // 숫자 크기는 기본단위가 픽셀(px)이다.
        padding: 12,
        borderRadius: 8
    }
    return (
        <>
            <p className="highlight">
                클래스를 지정할 땐 className을 사용한다.
            </p>

            {/* 바깥쪽 중괄호는 JavaScript 작성을 위해 표헌,
                안쪽 중괄호는 스타일 정보를 담은 객체를 표현 */}
            <p style={{ color: 'indianred', fontSize: 20}}>
                style은 객체 형태로 입력한다. 스타일 속성명은 camelCase를 사용한다.
            </p>

            <p style={boxStyle}>
                스타일 객체를 변수로 따로 저장하여 사용가능하다.
            </p>

            {/* for 속성 대신 htmlFor를 사용해야 한다. */}
            <label htmlForFor="nickname">닉네임</label>
            <input type="text" id="nickname" placeholder="여기에 닉네임을 입력하세요 ..."/>

            <br/>

            {/* true / false 값을 가지는 속성은 이름만 작성해도 true로 동작을 한다. */}
            <button disabled>
                비활성화 버튼
            </button>
        </>
    )
}
export default Example3