// 여행 계획 작성·저장, 상태별 목록과 회화 연습을 처리한다.
const serviceName = "혼자 떠나는 일본 여행 회화";
let isSubscribed = false;
let submitCount = 0;

function makeSubscribeMessage(email, subscribed) {
    if (subscribed === true) {
        return "입력을 확인했습니다. 연습용 화면으로 실제 메일은 발송되지 않습니다.";
    }

    return "이메일을 입력한 뒤 신청해주세요.";
}

const subscribeForm = document.querySelector("#subscribeForm");
const emailInput = document.querySelector("#email");
const subscribeButton = document.querySelector("#subscribeButton");
const subscribeMessage = document.querySelector("#subscribeMessage");

function handleSubscribe(event) {
    event.preventDefault();

    const subscriberEmail = emailInput.value.trim();

    if (subscriberEmail === "") {
        subscribeMessage.textContent =
            "이메일을 입력한 뒤 신청해주세요.";
        emailInput.focus();
        return;
    }

    isSubscribed = true;
    submitCount += 1;

    subscribeMessage.textContent =
        makeSubscribeMessage(subscriberEmail, isSubscribed);

    subscribeMessage.classList.add("is-success");

    subscribeButton.textContent = "입력 확인 완료";
    subscribeButton.disabled = true;
}

subscribeForm.addEventListener("submit", handleSubscribe);

const themeButton = document.querySelector("#themeButton");
const userNameInput = document.querySelector("#userName");
const userNameCount = document.querySelector("#userNameCount");
const agreeCheck = document.querySelector("#agreeCheck");
const agreeMessage = document.querySelector("#agreeMessage");
const startButton = document.querySelector("#startButton");

function handleThemeClick() {
    const isDark = document.body.classList.toggle("dark");
    themeButton.textContent = isDark ? "밝은 테마로 바꾸기" : "어두운 테마로 바꾸기";
}
themeButton.addEventListener("click", handleThemeClick);

function handleUserNameInput() {
    userNameCount.textContent = userNameInput.value.length + " / 10";
}
userNameInput.addEventListener("input", handleUserNameInput);

function handleAgreeChange() {
    const agreed = agreeCheck.checked;
    startButton.disabled = !agreed;
    agreeMessage.textContent = agreed
        ? "확인이 완료되었습니다. 여행 회화 준비를 시작할 수 있습니다."
        : "안내 확인 후 여행 회화 준비를 시작할 수 있습니다.";
    agreeMessage.classList.toggle("is-ready", agreed);
    if (!agreed) {
        travelFlow.hidden = true;
    }
}
agreeCheck.addEventListener("change", handleAgreeChange);

const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".panel");

function resetTabsAndPanels() {
    tabs.forEach(function (tab) {
        tab.classList.remove("is-active");
        tab.setAttribute("aria-selected", "false");
        tab.tabIndex = -1;
    });
    panels.forEach(function (panel) {
        panel.classList.remove("is-active");
        panel.hidden = true;
    });
}

function activateTab(clickedTab) {
    const targetPanel = document.querySelector(clickedTab.dataset.target);
    clickedTab.classList.add("is-active");
    clickedTab.setAttribute("aria-selected", "true");
    clickedTab.tabIndex = 0;
    targetPanel.classList.add("is-active");
    targetPanel.hidden = false;
}

function handleTabClick(event) {
    resetTabsAndPanels();
    activateTab(event.currentTarget);
}
tabs.forEach(function (tab) {
    tab.addEventListener("click", handleTabClick);
    tab.addEventListener("keydown", event => {
        const i = Array.from(tabs).indexOf(tab);
        const next = {ArrowRight:(i+1)%tabs.length, ArrowLeft:(i+tabs.length-1)%tabs.length,
                      Home:0, End:tabs.length-1}[event.key];
        if (!Number.isInteger(next)) return;
        event.preventDefault();
        tabs[next].focus();
        tabs[next].click();
    });
});

const travelFlow = document.querySelector("#travelFlow");
const travelSteps = document.querySelectorAll(".travel-step");
const travelProgress = document.querySelector("#travelProgress");
const travelName = document.querySelector("#travelName");
const travelDate = document.querySelector("#travelDate");
const travelSituation = document.querySelector("#travelSituation");
const travelError = document.querySelector("#travelError");
const situationHelp = document.querySelector("#situationHelp");
const travelSummary = document.querySelector("#travelSummary");
const travelResult = document.querySelector("#travelResult");
const travelPhrase = document.querySelector("#travelPhrase");
const travelReading = document.querySelector("#travelReading");
const stepNames = ["여행 정보 입력", "회화 상황 선택", "내용 확인"];
let currentTravelStep = 1;
let travelStarted = false;

const situationData = {
    food: { name: "음식점", help: "음식점에서 혼자 왔다고 말하는 표현을 준비합니다.", phrase: "一人です。", reading: "혼자 왔어요. · 히토리데스" },
    transport: { name: "교통", help: "이동할 때 역의 위치를 묻는 표현을 준비합니다.", phrase: "駅はどこですか。", reading: "역은 어디인가요? · 에키와 도코데스카" },
    hotel: { name: "숙소", help: "숙소에서 예약했다고 말하는 표현을 준비합니다.", phrase: "予約しています。", reading: "예약했습니다. · 요야쿠시테이마스" }
};

function showTravelStep(step) {
    currentTravelStep = step;
    travelSteps.forEach(function (item) {
        item.hidden = Number(item.dataset.step) !== step;
        if (!item.hidden) {
            item.querySelector("h3").focus();
        }
    });
    travelProgress.textContent = step <= 3 ? step + " / 3 · " + stepNames[step - 1] : "여행 회화 준비 완료";
}

startButton.addEventListener("click", function () {
    if (!agreeCheck.checked) return;
    if (practiceActive || !practiceFlow.hidden) clearPractice();
    travelFlow.hidden = false;
    if (!travelStarted) {
        travelName.value = userNameInput.value.trim();
        travelStarted = true;
    }
    showTravelStep(currentTravelStep);
    if (currentTravelStep === 1) travelName.focus();
});

document.querySelector("#travelNext1").addEventListener("click", function () {
    const missingName = travelName.value.trim() === "";
    const missingDate = travelDate.value === "" || !travelDate.validity.valid;
    travelName.classList.toggle("has-error", missingName);
    travelDate.classList.toggle("has-error", missingDate);
    travelName.setAttribute("aria-invalid", String(missingName));
    travelDate.setAttribute("aria-invalid", String(missingDate));
    if (missingName || missingDate) {
        travelError.textContent = missingName ? "여행자 이름을 입력해주세요." : "출발 날짜를 올바르게 선택해주세요.";
        (missingName ? travelName : travelDate).focus();
        return;
    }
    travelError.textContent = "";
    showTravelStep(2);
});

travelSituation.addEventListener("change", function () {
    situationHelp.textContent = situationData[travelSituation.value].help;
});
document.querySelector("#travelBack2").addEventListener("click", function () {
    showTravelStep(1);
});
document.querySelector("#travelNext2").addEventListener("click", function () {
    const selected = situationData[travelSituation.value];
    travelSummary.textContent = travelName.value.trim() + " 님 · 출발 " + travelDate.value + " · " + selected.name;
    showTravelStep(3);
});
document.querySelector("#travelBack3").addEventListener("click", function () {
    showTravelStep(2);
});
document.querySelector("#travelComplete").addEventListener("click", function () {
    const selected = situationData[travelSituation.value];
    travelResult.textContent = travelSummary.textContent + " 회화 준비가 완료되었습니다. 아래 표현을 읽어보세요.";
    travelPhrase.textContent = selected.phrase;
    travelReading.textContent = selected.reading;
    showTravelStep(4);
});

document.querySelector("#travelRestart").addEventListener("click", function () {
    travelName.value = "";
    travelDate.value = "";
    travelSituation.value = "food";
    situationHelp.textContent = situationData.food.help;
    travelError.textContent = "";
    travelSummary.textContent = "";
    travelResult.textContent = "";
    travelPhrase.textContent = "";
    travelReading.textContent = "";
    travelName.classList.remove("has-error");
    travelDate.classList.remove("has-error");
    travelName.removeAttribute("aria-invalid");
    travelDate.removeAttribute("aria-invalid");
    userNameInput.value = "";
    handleUserNameInput();
    agreeCheck.checked = false;
    handleAgreeChange();
    travelStarted = false;
    showTravelStep(1);
    travelFlow.hidden = true;
    userNameInput.focus();
});

const practiceFlow = document.querySelector("#practiceFlow");
const practiceProgress = document.querySelector("#practiceProgress");
const practiceAnswer = document.querySelector("#practiceAnswer");
const practiceFeedback = document.querySelector("#practiceFeedback");
const practiceData = {
    food: [
        ["혼자 왔어요.", "一人です。", "히토리데스"],
        ["이걸 주세요.", "これをください。", "코레오 쿠다사이"],
        ["계산 부탁합니다.", "お会計をお願いします。", "오카이케에오 오네가이시마스"]
    ],
    transport: [
        ["역은 어디인가요?", "駅はどこですか。", "에키와 도코데스카"],
        ["몇 번 승강장인가요?", "何番ホームですか。", "난반 호오무데스카"],
        ["여기까지 가 주세요.", "ここまでお願いします。", "코코마데 오네가이시마스"]
    ],
    hotel: [
        ["예약했습니다.", "予約しています。", "요야쿠시테이마스"],
        ["체크인 부탁합니다.", "チェックインをお願いします。", "쳇쿠인오 오네가이시마스"],
        ["짐을 맡겨도 되나요?", "荷物を預けてもいいですか。", "니모츠오 아즈케테모 이이데스카"]
    ]
};
let practiceQueue = [];
let rememberedCount = 0;
let retryCount = 0;
let practiceRevealed = false;
let practiceActive = false;

function showPracticeCard() {
    practiceRevealed = false;
    practiceAnswer.hidden = true;
    document.querySelector("#practiceReveal").hidden = false;
    practiceProgress.textContent = "기억한 표현 " + rememberedCount + " / 3 · 남은 표현 " + practiceQueue.length;
    const finished = practiceQueue.length === 0;
    document.querySelector("#practiceCard").hidden = finished;
    document.querySelector("#practiceFinished").hidden = !finished;
    if (finished) {
        practiceActive = false;
        document.querySelector("#practiceResult").textContent = "3개 표현을 모두 기억했다고 표시했습니다. 다시 연습한 횟수: " + retryCount + "회. 자기 평가 결과입니다.";
        document.querySelector("#practiceAgain").focus();
        return;
    }
    document.querySelector("#practiceQuestion").textContent = practiceQueue[0][0];
    document.querySelector("#practiceJapanese").textContent = practiceQueue[0][1];
    document.querySelector("#practiceReading").textContent = practiceQueue[0][2];
    document.querySelector("#practiceReveal").focus();
}

let fromCard = false;
function startPractice(direct) {
    if (direct === true) fromCard = true;
    if (currentTravelStep !== 4 || (!fromCard && !agreeCheck.checked)) return;
    practiceQueue = practiceData[travelSituation.value].slice();
    rememberedCount = 0;
    retryCount = 0;
    practiceActive = true;
    practiceFlow.hidden = false;
    travelFlow.hidden = true;
    document.querySelector("#practiceContext").textContent = travelName.value.trim() + " 님 · " + travelDate.value + " · " + situationData[travelSituation.value].name;
    practiceFeedback.textContent = "뜻을 보고 먼저 소리 내어 말해보세요.";
    showPracticeCard();
}
document.querySelector("#practiceStart").addEventListener("click", startPractice);
document.querySelector("#practiceAgain").addEventListener("click", startPractice);

document.querySelector("#practiceReveal").addEventListener("click", function () {
    if (!practiceActive) return;
    practiceRevealed = true;
    practiceAnswer.hidden = false;
    this.hidden = true;
    practiceFeedback.textContent = "정답과 비교하고 선택해주세요.";
    document.querySelector("#practiceRemember").focus();
});
document.querySelector("#practiceRemember").addEventListener("click", function () {
    if (!practiceActive || !practiceRevealed) return;
    practiceQueue.shift();
    rememberedCount += 1;
    practiceFeedback.textContent = practiceQueue.length ? "다음 표현을 말해 보세요." : "연습을 마쳤습니다.";
    showPracticeCard();
});
document.querySelector("#practiceRetry").addEventListener("click", function () {
    if (!practiceActive || !practiceRevealed) return;
    retryCount += 1;
    practiceFeedback.textContent = "같은 표현을 다시 연습합니다.";
    showPracticeCard();
});
function clearPractice() {
    fromCard = false;
    $("#interaction-practice").hidden = false;
    $("#practiceBack").textContent = "연습 종료하고 준비 완료로 돌아가기";
    practiceQueue = [];
    rememberedCount = 0;
    retryCount = 0;
    practiceActive = false;
    practiceRevealed = false;
    practiceFlow.hidden = true;
    practiceAnswer.hidden = true;
    practiceFeedback.textContent = "";
}
document.querySelector("#practiceBack").addEventListener("click", function () {
    if (fromCard) {
        clearPractice();
        travelStarted = false;
        currentTravelStep = 1;
        location.hash = "#archive";
        return;
    }
    clearPractice();
    travelFlow.hidden = false;
    showTravelStep(4);
});
document.querySelector("#travelRestart").addEventListener("click", clearPractice);
agreeCheck.addEventListener("change", function () {
    if (!agreeCheck.checked) clearPractice();
});

const requestForm = document.querySelector("#requestForm");
const requestName = document.querySelector("#requestName");
const requestDeparture = document.querySelector("#requestDeparture");
const requestRegion = document.querySelector("#requestRegion");
const requestSituationRadios = [...document.querySelectorAll('input[name="requestSituation"]')];
const requestExtraCheck = document.querySelector("#requestExtraCheck");
const requestExtraArea = document.querySelector("#requestExtraArea");
const requestExtraText = document.querySelector("#requestExtraText");
const requestSubmit = document.querySelector("#requestSubmit");
const requestReset = document.querySelector("#requestReset");
const requestStatus = document.querySelector("#requestStatus");
let requestSubmitting = false;
let requestAttempted = false;

function requestToday() {
    const now = new Date();
    const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
    return local.toISOString().slice(0, 10);
}
requestDeparture.min = requestToday();

function showRequestFeedback(element, message, state) {
    const feedbackId = element === requestExtraText ? "requestExtraFeedback" : element.id + "Feedback";
    const feedback = document.getElementById(feedbackId);
    feedback.textContent = message;
    feedback.classList.toggle("is-error", state === "error");
    feedback.classList.toggle("is-valid", state === "valid");
    element.classList.toggle("has-error", state === "error");
    element.setAttribute("aria-invalid", String(state === "error"));
}

function checkRequestName(showError) {
    const length = requestName.value.trim().length;
    const valid = length >= 2 && length <= 10;
    const message = valid ? length + " / 10글자 · 입력 조건 충족" : length + " / 10글자 · 이름을 2~10글자로 입력해주세요.";
    showRequestFeedback(requestName, message, valid ? "valid" : showError ? "error" : "neutral");
    return valid;
}
function checkRequestDeparture(showError) {
    const value = requestDeparture.value;
    const valid = Boolean(value) && requestDeparture.validity.valid && value >= requestToday();
    showRequestFeedback(requestDeparture, valid ? "출발 날짜가 확인되었습니다." : "오늘 이후의 출발 날짜를 선택해주세요.", valid ? "valid" : showError ? "error" : "neutral");
    return valid;
}
function checkRequestRegion(showError) {
    const valid = requestRegion.value !== "";
    showRequestFeedback(requestRegion, valid ? "여행 지역을 선택했습니다." : "여행 지역을 선택해주세요.", valid ? "valid" : showError ? "error" : "neutral");
    return valid;
}
function checkRequestSituation(showError) {
    const valid = requestSituationRadios.some(radio => radio.checked);
    const feedback = document.querySelector("#requestSituationFeedback");
    feedback.textContent = valid ? "회화 상황을 선택했습니다." : "음식점, 교통, 숙소 중 하나를 선택해주세요.";
    feedback.classList.toggle("is-error", !valid && showError);
    feedback.classList.toggle("is-valid", valid);
    requestSituationRadios.forEach(radio => radio.setAttribute("aria-invalid", String(!valid && showError)));
    return valid;
}
function checkRequestExtra(showError) {
    if (!requestExtraCheck.checked) return true;
    const length = requestExtraText.value.trim().length;
    const valid = length >= 10 && length <= 200;
    showRequestFeedback(requestExtraText, valid ? length + " / 200글자 · 입력 조건 충족" : length + " / 200글자 · 10글자 이상 작성해주세요.", valid ? "valid" : showError ? "error" : "neutral");
    return valid;
}
function updateRequestExtra() {
    const active = requestExtraCheck.checked;
    requestExtraArea.hidden = !active;
    requestExtraText.disabled = !active;
    requestExtraCheck.setAttribute("aria-expanded", String(active));
    if (!active) {
        requestExtraText.value = "";
        showRequestFeedback(requestExtraText, "0 / 200글자 · 10글자 이상 필요", "neutral");
    } else {
        checkRequestExtra(requestAttempted);
    }
}

// 10주차 — 해시 주소로 화면과 메뉴 상태를 함께 변경한다.
const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const links = all("#nav a");
const menu = $("#nav");
const toggle = $("#menuToggle");
const narrow = matchMedia("(max-width: 900px)");
function setMenu(open) {
    menu.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "메뉴 닫기" : "메뉴 열기";
}
toggle.onclick = () => setMenu(!menu.classList.contains("is-open"));
narrow.addEventListener("change", () => setMenu(false));

// 11주차 — 키보드로 메뉴에서 빠져나오고 본문으로 건너뛴다.
document.addEventListener("keydown", e => {
    if (e.key === "Escape" && menu.classList.contains("is-open")) {
        setMenu(false);
        toggle.focus();
    }
});
$(".skip").onclick = e => {
    e.preventDefault();
    setMenu(false);
    $("#main").focus();
    window.scrollTo(0, 0);
};

function route(move = true) {
    const chosen = links.find(link => link.hash === location.hash) || links[0];
    const id = chosen.hash.slice(1);
    if (fromCard && id !== "interaction-practice") {
        clearPractice();
        currentTravelStep = 1;
        travelStarted = false;
    }
    for (const link of links) {
        if (link === chosen) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
    }
    for (const section of all("main > section, #training, #phraseActions")) {
        const name = section.id;
        const show = name === id || (name === "training" && id === "interaction-practice")
            || (name === "features" && id === "about")
            || (name === "phraseActions" && ["about","features"].includes(id));
        section.hidden = !show;
    }
    if (id === "archive") renderPlans();
    document.title = chosen.textContent + " | " + serviceName;
    setMenu(false);
    if (move) {
        const title = fromCard ? $("#practiceFlow h2") : document.getElementById(id).querySelector("h1,h2");
        title.tabIndex = -1;
        title.focus({preventScroll:true});
    }
    window.scrollTo(0,0);
}
window.addEventListener("hashchange", () => route());
document.addEventListener("click", e => {
    const anchor = e.target.closest("a[href^='#']");
    if (!anchor || e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (anchor.hash === "#travel-request" && !$("#complete").hidden) resetPlanner(false);
    if (anchor.hash === location.hash) {
        e.preventDefault();
        route();
    }
});
$("#quickLink").onclick = () => {
    clearPractice();
    travelFlow.hidden = true;
    travelStarted = false;
    currentTravelStep = 1;
    travelSituation.value = $(".tab.is-active").dataset.target.slice(7);
    situationHelp.textContent = situationData[travelSituation.value].help;
};

// 저장된 한 건을 읽어 오되 기존 키는 변경하지 않는다.
const plansKey = "japanTravelPlans.v1";
const filterButtons = all("[data-filter]");
const list = $("#planList");
let currentFilter = "all";
let plans = [];
function readPlans() {
    const value = localStorage.getItem(plansKey);
    const old = value === null && localStorage.getItem("japanTravelLearningRequest");
    const rows = value !== null ? JSON.parse(value)
        : old ? [{...JSON.parse(old), id:"legacy", cancelled:false}] : [];
    if (!Array.isArray(rows) || !rows.every(p => p && typeof p.id === "string" &&
        ["name","departure","region","situation"].every(key => typeof p[key] === "string"))) {
        throw Error("저장된 계획 형식 오류");
    }
    return rows;
}
function storePlans(rows) {
    localStorage.setItem(plansKey, JSON.stringify(rows));
    plans = rows;
}
function createText(tag, css, text) {
    const el = document.createElement(tag);
    el.className = css;
    el.textContent = text;
    return el;
}
function showDetails(dl, data) {
    dl.replaceChildren();
    const info = [["여행자",data.name],["출발일",data.departure],["지역",data.region],
                  ["회화 상황",data.situation],["추가 요청",data.extra || "없음"]];
    for (const [label,value] of info) {
        dl.append(createText("dt","",label),createText("dd","",value));
    }
}
function selectFilter(value) {
    currentFilter = value;
    filterButtons.forEach(button => {
        const selected = button.dataset.filter === currentFilter;
        button.setAttribute("aria-pressed",String(selected));
        button.classList.toggle("is-active",selected);
    });
    renderPlans();
}
filterButtons.forEach(button => button.onclick = () => selectFilter(button.dataset.filter));
function focusFilter() {
    $(".filters [aria-pressed=true]").focus();
}
$("#emptyAction").onclick = () => {
    selectFilter("all");
    focusFilter();
};
// 12주차 — 카드 한 건의 표시와 전체 목록의 필터·결과 수를 분리한다.
function createPlanCard(plan) {
    const card = createText("article", "plan-card" + (plan.cancelled ? " cancelled" : ""), "");
    const state = plan.cancelled ? "취소됨" : "저장됨";
    const title = plan.region + " · " + plan.situation;
    const details = document.createElement("dl");
    details.hidden = true;
    details.id = "plan-" + plan.id;
    showDetails(details, plan);
    const actions = createText("div","actions","");
    function action(key, label) {
        const button = createText("button","secondary",label);
        button.dataset.action = key;
        button.dataset.id = plan.id;
        button.setAttribute("aria-label",label+" · "+title+" · "+plan.name);
        actions.append(button);
        return button;
    }
    const open = action("open","내용 보기");
    open.setAttribute("aria-controls",details.id);
    open.setAttribute("aria-expanded","false");
    action("toggle",plan.cancelled ? "취소 되돌리기" : "계획 취소");
    if (!plan.cancelled) action("practice","바로 연습");
    card.append(createText("span","badge",state),createText("h3","",title),
        createText("p","",plan.name+" · "+plan.departure+" 출발"),details,actions);
    return card;
}
function renderPlans() {
    const status = $("#archiveStatus");
    list.replaceChildren();
    $("#emptyAction").hidden = true;
    try { plans = readPlans(); }
    catch {
        status.textContent = "계획을 불러오지 못했어요. 브라우저의 저장 권한과 데이터를 확인해 주세요.";
        return;
    }
    const rows = plans.filter(p => currentFilter === "all" || Boolean(p.cancelled) === (currentFilter === "cancelled"));
    const label = $(".filters [aria-pressed=true]").textContent;
    status.textContent = rows.length ? label+" · 학습 계획 "+rows.length+"건"
        : !plans.length ? "전체 0건 · 아직 계획이 없어요. 첫 여행 계획을 만들어 보세요."
        : label+" 0건 · 이 조건에 맞는 계획이 없어요. 전체 보기로 돌아가세요.";
    $("#emptyAction").hidden = rows.length > 0 || currentFilter === "all";
    rows.forEach(plan => list.append(createPlanCard(plan)));
}
list.onclick = e => {
    const button = e.target.closest("button[data-action]");
    if (!button) return;
    const {action,id} = button.dataset;
    const plan = plans.find(item => item.id === id);
    if (!plan) return;
    if (action === "open") {
        const details = button.closest("article").querySelector("dl");
        details.hidden = !details.hidden;
        button.setAttribute("aria-expanded",String(!details.hidden));
        button.textContent = details.hidden ? "내용 보기" : "내용 닫기";
        button.setAttribute("aria-label",button.textContent+" · "+plan.region+" · "+plan.name);
        return;
    }

    // 기말 보완 — 저장한 여행 정보로 바로 세 문장을 연습한다.
    if (action === "practice") {
        const type = Object.keys(situationData).find(k => situationData[k].name === plan.situation);
        if (!type) return;
        clearPractice();
        travelName.value = userNameInput.value = plan.name;
        handleUserNameInput();
        travelDate.value = plan.departure;
        travelSituation.value = type;
        situationHelp.textContent = situationData[type].help;
        travelSummary.textContent = plan.name + " · " + plan.departure + " · " + plan.situation;
        travelStarted = true;
        // 안내 확인은 사용자가 직접 선택한다. 카드에서는 연습 문제만 연다.
        currentTravelStep = 4;
        travelResult.textContent = travelSummary.textContent;
        travelPhrase.textContent = situationData[type].phrase;
        travelReading.textContent = situationData[type].reading;
        location.hash = "#interaction-practice";
        startPractice(true);
        $("#interaction-practice").hidden = true;
        $("#practiceBack").textContent = "내 계획으로 돌아가기";
        return;
    }

    try {
        const fresh = readPlans();
        storePlans(fresh.map(p => p.id === id ? {...p,cancelled:!plan.cancelled} : p));
        renderPlans();
        focusFilter();
    } catch {
        $("#archiveStatus").textContent = "변경을 저장하지 못했어요. 저장 권한을 확인하고 다시 시도하세요.";
    }
};
window.addEventListener("storage", event => {
    if (event.key === plansKey || event.key === null) renderPlans();
});

// 9주차의 검증 함수를 단계별로 호출한다.
let stage = 1;
const stages = all("[data-stage]");
const labels = ["회화 선택하기","내용 확인하기","학습 계획 저장하기"];
function values() {
    return {
        name: requestName.value, departure: requestDeparture.value, region: requestRegion.value,
        situation: requestSituationRadios.find(r => r.checked)?.value || "",
        extraEnabled: requestExtraCheck.checked, extra: requestExtraCheck.checked ? requestExtraText.value : ""
    };
}
function showStage(n, focus = true) {
    stage = n;
    stages.forEach((s,i) => s.hidden = i+1 !== stage);
    all("#stages li").forEach((li,i) => {
        if (i+1 === stage) li.setAttribute("aria-current","step");
        else li.removeAttribute("aria-current");
    });
    $("#prev").hidden = n === 1;
    // 화면에 보이는 순서대로 Tab이 이동한다.
    if (n === 3) requestSubmit.after($("#prev"));
    else requestSubmit.before($("#prev"));
    requestSubmit.textContent = labels[n-1];
    if (stage === 3) showDetails($("#summary"), values());
    if (focus) stages[n-1].querySelector("h3").focus();
}
function checkStage(n, show) {
    const tests = n === 1 ? [[requestName,checkRequestName(show)],
        [requestDeparture,checkRequestDeparture(show)],[requestRegion,checkRequestRegion(show)]]
        : [[requestSituationRadios[0],checkRequestSituation(show)],[requestExtraText,checkRequestExtra(show)]];
    return tests.find(pair => !pair[1])?.[0];
}
function message(text, error=false) {
    requestStatus.classList.toggle("is-error",error);
    requestStatus.textContent = text;
}
requestForm.addEventListener("input", e => {
    if (e.target === requestExtraCheck) updateRequestExtra();
    const bad = checkStage(stage,requestAttempted);
    if (!bad || !requestAttempted) message("");
    saveDraft();
});
$("#prev").onclick = () => {
    requestAttempted = false;
    message("");
    showStage(stage-1);
    saveDraft();
};
function resetPlanner(focus=true) {
    if (requestSubmitting) return;
    requestForm.reset();
    requestAttempted = false;
    $("#complete").hidden = true;
    requestForm.hidden = false;
    all("#requestForm [aria-invalid]").forEach(el => {
        el.removeAttribute("aria-invalid");
        el.classList.remove("has-error");
    });
    all(".field-feedback").forEach(el => {
        el.className="field-feedback";
        el.textContent="";
    });
    updateRequestExtra();
    $("#requestNameFeedback").textContent = "0 / 10글자";
    clearDraft();
    showStage(1,false);
    message(focus ? "처음부터 입력할 수 있어요. 저장한 계획은 그대로 남아 있어요." : "");
    if (focus) requestName.focus();
}
requestReset.onclick = $("#again").onclick = () => resetPlanner();
requestForm.onsubmit = e => {
    e.preventDefault();
    if (requestSubmitting) return;
    requestDeparture.min = requestToday();
    requestAttempted = true;
    for (let n=1;n<=Math.min(stage,2);n++) {
        const bad = checkStage(n,true);
        if (bad) {
            showStage(n,false);
            message("표시된 입력 항목을 확인해 주세요.",true);
            bad.focus();
            return;
        }
    }
    message("");
    requestAttempted = false;
    if (stage < 3) {
        showStage(stage+1);
        saveDraft();
    } else saveCurrentPlan();
};
async function saveCurrentPlan() {
    const data = values();
    data.name = data.name.trim();
    data.extra = data.extra.trim();
    data.id = Date.now().toString(36)+"-"+Math.random().toString(36).slice(2);
    data.savedAt = new Date().toISOString();
    data.cancelled = false;
    requestSubmitting = true;
    requestForm.setAttribute("aria-busy","true");
    all("#requestForm button").forEach(b => b.disabled=true);
    requestSubmit.textContent = "저장 중…";
    message("이 브라우저에 저장하는 중입니다.");
    try {
        await new Promise(done => setTimeout(done,400));
        storePlans([data,...readPlans()]);
    } catch {
        message("저장에 실패했어요. 입력은 남아 있어요. 브라우저의 저장 권한이나 용량을 확인하고 다시 시도하세요.",true);
        requestSubmit.textContent = "다시 저장하기";
        return;
    } finally {
        requestSubmitting = false;
        requestForm.setAttribute("aria-busy","false");
        all("#requestForm button").forEach(b => b.disabled=false);
        if (requestStatus.classList.contains("is-error") && !$("#travel-request").hidden) requestSubmit.focus();
    }
    clearDraft();
    // 14주차 — 저장이 성공한 경우에만 새 카드가 보이도록 선택을 바꾼다.
    selectFilter("active");
    requestForm.hidden = true;
    $("#complete").hidden = false;
    $("#savedInfo").textContent = data.region+" · "+data.situation+" · "+data.departure+" 출발";
    message("");
    if (!$("#travel-request").hidden) $("#complete h3").focus();
}

// 13주차 — 질문의 열린 상태와 답변의 표시 여부를 함께 갱신한다.
const questions = all("#faq button");
function showAnswer(selected) {
    const expand = selected.getAttribute("aria-expanded") !== "true";
    for (const button of questions) {
        const visible = button === selected && expand;
        button.setAttribute("aria-expanded",String(visible));
        document.getElementById(button.getAttribute("aria-controls")).hidden = !visible;
    }
}
$("#faq").addEventListener("click", e => {
    const question = e.target.closest("button");
    if (question) showAnswer(question);
});

// 13주차 — 이 탭에서 작성하는 초안과 최종 계획의 저장소를 나눈다.
const draftKey = "japanTravelDraft.v1";
const recovery = $("#recovery");
function saveDraft() {
    try {
        sessionStorage.setItem(draftKey,JSON.stringify({...values(),stage}));
    } catch {
        recovery.textContent = "임시 저장을 사용할 수 없어요. 새로고침하면 작성 내용이 사라집니다.";
    }
}
function clearDraft() {
    try {
        sessionStorage.removeItem(draftKey);
        recovery.textContent = "";
    } catch {
        recovery.textContent = "임시 저장소에 접근할 수 없어요. 이전 초안이 남아 있을 수 있습니다.";
    }
}
function restoreDraft() {
    let raw;
    try { raw = sessionStorage.getItem(draftKey); }
    catch { recovery.textContent = "이 탭은 임시 저장을 지원하지 않습니다."; return; }
    if (!raw) return;
    try {
        const data = JSON.parse(raw);
        if (!data || ![1,2,3].includes(data.stage) || typeof data.extraEnabled !== "boolean"
            || !["name","departure","region","situation","extra"].every(k => typeof data[k] === "string")
            || data.name.length > 10 || data.extra.length > 200
            || ![...requestRegion.options].some(o => o.value === data.region)
            || (data.situation && !requestSituationRadios.some(r => r.value === data.situation))) throw Error();
        requestName.value = data.name;
        requestDeparture.value = data.departure;
        requestRegion.value = data.region;
        requestSituationRadios.forEach(r => r.checked = r.value === data.situation);
        requestExtraCheck.checked = data.extraEnabled;
        requestExtraText.value = data.extra;
        updateRequestExtra();
        let n = data.stage;
        if (n > 1 && checkStage(1,false)) n=1;
        else if (n > 2 && checkStage(2,false)) n=2;
        showStage(n,false);
        recovery.textContent = "작성 중인 내용을 불러왔어요. "+n+"단계에서 이어서 입력하세요.";
    } catch {
        clearDraft();
        recovery.textContent = "임시 내용을 읽지 못했어요. 새 계획을 작성해 주세요.";
    }
}

showStage(1,false);
restoreDraft();
route(false);
