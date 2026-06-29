/* const fs = require('fs');

fs.readFile('./hello.txt', 'utf8', (err, data) => {
  // 첫 번째 인자로 파일의 경로, 다음으로 데이터를 읽는데 사용할 형식, 마지막 인자로는 읽어오기 결과에 따라 실행할 콜백함수
  if (err) {
    console.error(err);
    return;
  }
  console.log(data);
});

console.log("--- The last line ---");*/ 

/* const fs = require('fs');

fs.appendFileSync('./out-sync.txt', '\nAdditional text.');
console.log('Text appended synchronously.');

fs.appendFile('./out-async.txt', '\nAdditional text.', (err) => {
  if (err) throw err;
  console.log('Text appended asynchronously.');
});

console.log("--- The last line ---");*/ 

const fs = require('fs');

if (fs.existsSync('out-sync.txt')) {
  console.log('Sync', 'File exists.');
} else {
  console.log('Sync', 'File does not exist.');
}

fs.access('out-async.txt', fs.constants.F_OK, (err) => {
  console.log('Async', err ? 'File does not exist.' : 'File exists.');
});