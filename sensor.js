// 產生模擬感測資料
const reading = {
    deviceId: 'esp32-01', // 設備編號
    location: '3f-room-a', // 安裝位置
    temperature: Number((18 + Math.random() * 15).toFixed(2)), // 18～33°C，兩位小數精度
    humidity: Number((40 + Math.random() * 30).toFixed(1)), // 模擬濕度
    ts: new Date().toISOString(), // UTC 時間
};

console.log(JSON.stringify(reading)); // 輸出 JSON 資料