const response = await fetch("https://www.google.com");
const html = await response.text();

// ES 모듈은 모듈을 내부적으로 비동기 방식으로 로딩 => 최상위 스코프에서 바로 await 사용 가능
export { html };