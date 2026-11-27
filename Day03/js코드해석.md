# 코드를 적으며 헷갈리거나 몰랐던 것
    - .getElementById : id전용 
    - .querySelector : CSS에서 사용하는 문법 그대로 사용 -> .tab(class) , table(태그) 다양하게 찾을 수 있음

    - localStorage.getItem("favorite") 
        - localStorage : 브라우저 내 작은 메모장 (창을 닫았다 열어도 내용이 남아있음 / 문자열만 저장가능 => '["BTCUSDT","ETHUSDT"]')
        - getItem : favorite 이름을 가진 메모를 불러옴
    - parse : 글자 -> 진짜 데이터 바꿈
    - || [] 
        || : 앞의 값이 없으면 뒤의 값 사용
        (처음 접속 시 메모장에 favorite 없음 -> 이떄 getItem은 null반환) / JSON.parse(null)도 null이기때문에 오류 발생 => 그래서 빈 목록 []으로 시작 