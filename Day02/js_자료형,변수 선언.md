# Javascript의 자료형
    number : 정수 , 실수를 구분하지 않고 하나의 숫자 타입으로 처리
    string : 텍스트 데이터를 나타냄, 작은따옴표('), 큰따옴표("), 백틱(`)으로 감쌉니다. ("Hello", 'JS')
    boolean : 논리적인 True / False 두 가지 값만 가짐
    null : 의도적인 "값이 비어 있음"을 명시
    undefined : 변수 선언만 한 상태 / 값을 할당하지 않은 상태
# Javascript의 변수 선언
    let : 재할당이 가능한 변수를 선언할 때 사용 (값이 변해야 하는 값에 적합)
    const : 재할당이 불가능한 상수를 선언할 때 사용 (선언과 동시에 값을 반드시 초기화)
# Javascript의 연산 방법
    + 더하기 
    - 빼기 
    * 곱하기
    / 나누기
    % 나머지 연산
    Math 내장 객체 : 복잡한 수학 계산을 위한 메서드를 제공
# Javascript의 비교 연산
    <, >, <=, >= 값의 대소비교
    == 값비교(동등 연산자)
    === 값 + 타입 비교(일치 연산자) : 값과 자료형(타입)을 모두 비교 / 같으면 True
    !== : === 반대
    Javascript의 타입확인 방법(typeof)
# Javascript의 논리 연산
    && and 연산자 : 양쪽 조건이 모두 true일 때 -> true
    || or 연산자 : 양쪽 조건 중 하나라도 true -> true
    ! not 연산자(부정 연산자) : 불리언 값을 반대로 뒤집음 (!true -> false)
# Javascript의 문자열 연산
    + 이어붙이기 : 두 문자열을 하나로 합침 ("Hello " + "World" → "Hello World")
    템플릿 리터럴 (` 백틱과 ${변수명} 을 활용한 문자열) : 백틱(`)을 사용해 문자열을 감싸고, ${변수 또는 표현식} 형태로 값을 삽입 / 줄바꿈도 그대로 반영
    number + string 연산을 했을때 Python과 차이점
        ex : console.log(10 + "20"); //  => "1020" (string)
        Python : 서로 다른 타입 간의 + 연산 허용X -> TypeError 발생
                 명시적으로 str(10) + "20"처럼 반환
# Javascript의 조건문
    if : 조건식이 true일 떄 코드 블록 실행
    elif : 앞선 if 조건이 false일 때, 새로운 조건을 추가로 검사 (여러개 가능)
    else : 위에 모든 조건이 false일 때 실행
# Javascript의 반복문
    for : 반복 횟수가 명확할 때 사용 / (초기식; 조건식; 증가식;) 구조
    while : 조건식이 true인 동안 계속 반복 / 반복 횟수보다 특정 조건 달성 여부가 중요할 때 사용
# Javascript의 배열
    array 사용법 : [] 대괄호로 선언, 다양한 자료형을 함께 담을 수 있음
    array의 활용
        - 요소 추가 / 제거   
            - push() : 맨 뒤 추가
            - pop() : 맨 뒤 제거
            - unshift() : 맨 앞 추가
            - shift() : 맨 앞 제거
        - 배열 순회 및 변환
            - forEach() : 배열의 각 요소를 순회하며 함수 실행
            - map() : 각 요소를 변환하여 새로운 배열 반환
            - filter(): 조건을 만족하는 요소만 걸러내어 새로운 배열 반환
# Javascript의 객체 자료형
    object 선언 방법 : {} 중괄호 사용
        - const user = {
            name: "김민수",
            age: 28,
            isDeveloper: true
        };
    object 다루는 방법 
        속성 읽기 : 
            - 점 표기법 ( . ): user,name -> "김민수"
            - 대괄호 표기법 ([ ]): user["age"] -> 28    
                (키 이름이 변수에 담겨 있거나 띄어쓰기/특수문자가 포함될 때 사용)

        속성 추가하기 : 존재하지 않는 키에 값을 할당
            user.email = "minsu@example.com";

        속성 수정하기 : 이미 존재하는 키에 새로운 값을 덮어씀
            user.age = 29;

        속성 제거하기 : delete 연산자를 사용
            delete user.isDeveloper;

        속성이 객체에 존재하는지 확인하기 (in) : "속성명" in 객체 형태로 사용 / true || false를 반환
            console.log("name" in user);  // true
            console.log("phone" in user); // false