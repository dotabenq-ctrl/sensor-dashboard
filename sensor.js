// sensor.js：產生一筆模擬的溫濕度資料，並以 JSON 印出
const reading = {
  deviceId: 'esp32-01', 
  location: '3F-room-A',                                       // 設備編號
<<<<<<< HEAD
  location: '3f-room-a',

  temperature: Number((18 + Math.random() * 15).toFixed(2))  // 20.00–30.00 °   // 20.0–30.0 °C
=======
temperature: Number((18 + Math.random() * 15).toFixed(2)),
>>>>>>> 06a5e17b8a1a8992421e7c586b30aefcb41332ba
  humidity: Number((40 + Math.random() * 30).toFixed(1)),      // 40.0–70.0 %
  ts: new Date().toISOString(),                             // UTC 時間戳記
};

console.log(JSON.stringify(reading));

