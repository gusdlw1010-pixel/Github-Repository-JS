// 데이터를 받아올 주소 (바뀌지 않으니 const)
const API_URL = "https://api4.binance.com/api/v3/ticker/24hr";

const loading = document.querySelector("#loading");
const cryptotable = document.querySelector("#cryptotable");
const cryptolist = document.querySelector("#cryptolist");
const searchInput = document.querySelector("#searchInput"); // 검색창에 입력한 글자를 읽어야함
const allTab = document.querySelector("#allTab"); // 전체보기 버튼의 클릭을 감지해야 함
const favoriteTab = document.querySelector("#favoriteTab"); // 관심항목 버튼의 클릭을 감지해야 함
const prev = document.querySelector("#prev"); // 이전 페이지 버튼의 클릭을 감지
const post = document.querySelector("#post"); // 다음 페이지 버튼의 클릭을 감지
const pageNum = document.querySelector("#pageNum"); // 현재 페이지 숫자를 바꿔 보여줘야 함

let allCryptoData = []; // cryptodata전체를 받아와 담을 곳
let favorite = JSON.parse(localStorage.getItem("favorite")) || []; // 관심있는 심볼
let currentTab = "all"; // 현재 보는 탭 (all || favorite)
let currentPage = 1; // 현재 보는 페이지 
const pageSize = 20; // 한 페이지에 보여줄 개수

// async: 기다리는 작업이 있다는 표시
// try: 시도할 일 catch: 실패했을 때 할 일
async function fetchCryptoData() {
    try {
        const res = await fetch(API_URL); // Binance에 요청
        const data = await res.json(); // 받은 답을 쓸 수 있는 형태로 변환

        // USDT 코인만, 가격이 0이 아닌 것만 남김
        allCryptoData = data.filter(
            item => item.symbol.endsWith("USDT") && parseFloat(item.lastPrice) !== 0
        );

        console.log(allCryptoData); // 확인용
        render();

        loading.classList.add("hidden"); // "불러오는 중" 숨기기
        cryptotable.classList.remove("hidden"); // 표 보이기
    } catch (error) {
        console.error(error);
        loading.textContent = "데이터를 불러오지 못했습니다.";
    }
}

// 표 내부의 즐겨찾기 버튼 클릭 감지
cryptolist.addEventListener("click", (e) => {
    // 클릭된 요소가 fav-btn 클래스를 가진 버튼이 아니면 무시
    if (!e.target.classList.contains("fav-btn")) return;

    const symbol = e.target.dataset.symbol;

    if (favorite.includes(symbol)) {
        // 이미 관심항목에 있으면 제거
        favorite = favorite.filter(item => item !== symbol);
    } else {
        // 관심항목에 없으면 추가
        favorite.push(symbol);
    }

    // 브라우저 저장소(localStorage)에 문자열로 변환해 저장
    localStorage.setItem("favorite", JSON.stringify(favorite));
    render(); // 별 모양(☆ <-> ★) 및 관심항목 탭 즉시 반영
});

function render() {
    cryptolist.innerHTML = "";

    // 1. 탭에 따른 기본 데이터 선택 (전체보기 vs 관심항목)
    let baseData = allCryptoData;
    if (currentTab === "favorite") {
        baseData = allCryptoData.filter(item => favorite.includes(item.symbol));
    }

    // 2. 검색어 필터링
    const term = searchInput.value.trim().toUpperCase();
    const filtered = baseData.filter(item => item.symbol.includes(term));

    // 3. 페이지 계산 및 자르기
    const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
    if (currentPage > totalPages) currentPage = totalPages; // 검색, 삭제 후 페이지 초과 방지

    const startIndex = (currentPage - 1) * pageSize;
    const pageItems = filtered.slice(startIndex, startIndex + pageSize);

    // 4. 화면에 행(tr) 그리기
    pageItems.forEach(item => {
        const change = parseFloat(item.priceChangePercent);
        const isFav = favorite.includes(item.symbol);

        const row = document.createElement("tr");
        row.innerHTML = `
            <td><button class="fav-btn" data-symbol="${item.symbol}">${isFav ? "★" : "☆"}</button></td>
            <td>${item.symbol}</td>
            <td>${parseFloat(item.lastPrice).toLocaleString(undefined, { maximumFractionDigits: 8 })}</td>
            <td style="color: ${change > 0 ? '#f6465d' : change < 0 ? '#3b82f6' : '#848e9c'};">
                ${change > 0 ? '+' : ''}${change.toFixed(2)}%
            </td>
            <td>${parseFloat(item.highPrice).toLocaleString(undefined, { maximumFractionDigits: 8 })}</td>
            <td>${parseFloat(item.lowPrice).toLocaleString(undefined, { maximumFractionDigits: 8 })}</td>
        `;
        cryptolist.appendChild(row);
    });

    // 5. 페이지 숫자 및 버튼 상태 업데이트
    pageNum.textContent = currentPage;
    prev.disabled = currentPage === 1;
    post.disabled = currentPage === totalPages;
}

// 전체보기 탭 클릭
allTab.addEventListener("click", () => {
    currentTab = "all";
    currentPage = 1;
    render();
});

// 관심항목 탭 클릭
favoriteTab.addEventListener("click", () => {
    currentTab = "favorite";
    currentPage = 1;
    render();
});

// 검색창 입력 시 1페이지부터 다시 검색
searchInput.addEventListener("input", () => {
    currentPage = 1;
    render();
});

// 이전 페이지 (<)
prev.addEventListener("click", () => {
    if (currentPage > 1) {
        currentPage--;
        render();
    }
});

// 다음 페이지 (>)
post.addEventListener("click", () => {
    currentPage++;
    render();
});

fetchCryptoData(); // 최초 1회 실행
setInterval(fetchCryptoData, 1000); // 1초마다 실시간 갱신