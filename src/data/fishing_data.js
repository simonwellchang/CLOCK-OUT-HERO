/* ==========================================================================
 * CLOCK OUT, HERO! — 釣魚核心靜態資料（由 index.html 安全抽離）
 * 包含：FISH_SPECIES / FOREST_STREAM_FISH / FISH_ITEMS / BAITS / FREE_BAIT /
 *       RODS / BOBBERS / WORKTIME_FISH / LARGE_FISH / MATERIALS / ROD_UPGRADES
 * ========================================================================== */

var FISH_SPECIES = [
  { id: 'crucian', name: '放空鯽魚', rarity: '常見', weight: 24,
    quip: '看牠的眼神，彷彿看見禮拜一早上的自己。',
    pal: { o: '#2e4250', b: '#93bccd', d: '#6d97ad', l: '#e2f0f3', f: '#5f8aa3', e: '#ffffff', k: '#22303a' },
    map: [
      '........oooooo..........',
      '......oobbbbbbboo.......',
      '....oobbbbbbbbbbbboo....',
      '..oobbbbddbbbbbbbbbooo..',
      '.oebbbbbbbbbbbbbbbbbofo.',
      'oekkbbbbbbbbbbbbbbbbfffo',
      'obbbbbbbbbbbbbbbbbbfffo.',
      '.ollllllllllllllllofo..',
      '..olllllllllllllloo.....',
      '....oollllllllooo.......',
      '......oooooo............'
    ],
    /* 佛系呆滯：停在中下慢慢晃，很少衝刺，綠條最寬 */
    zoneHalf: 0.16, speed: 0.32, accel: 1.5, retarget: [1.8, 3.0], range: [0.26, 0.66],
    /* 真圖：256x64、64x64 一格、4 欄、4fps loop，魚頭朝左尾巴擺動 */
    sheet: 'assets/fish_carp_idle.png', sheetCols: 4, sheetCell: 64, sheetFrameMs: 250 },
  { id: 'carp', name: '加班鯉魚', rarity: '常見', weight: 18, category: '打卡與工時系',
    quip: '不好意思，可以順便幫我看看這份投影片嗎？明天早上要喔。',
    pal: { o: '#5e2f16', b: '#f08a3c', d: '#c95f1e', l: '#ffe3c2', f: '#d96f26', e: '#ffffff', k: '#2a1a10', w: '#7a4a26', g: '#4a2c1a' },
    map: [
      '........oooooo..........',
      '......oobbbbbbboo.......',
      '....oobbbdddbbbbbboo....',
      '..oobbbbbbbbbbbbbbooo...',
      '.oebbbbbbbbbbbbbbbbbofo.',
      'oekkbbbbbbbbbbbbbbbbfffo',
      'wggbbbbbbbbbbbbbbbbbfffo',
      '.wollllllllllllllllofo..',
      '..olllllllllllllloo.....',
      '....oollllllllooo.......',
      '......oooooo............'
    ],
    /* 越晚越衝（dead_then_double_dash）：戰鬥中途裝死約 1 秒
       （突然停住不動、好拉），然後連續兩次急衝（速度翻倍、
       各竄一次），每場約 2-3 次循環；疲勞照常（見拉桿邏輯） */
    zoneHalf: 0.14, speed: 0.58, accel: 3.6, retarget: [0.7, 1.2], range: [0.07, 0.93],
    deadDash: true,
    /* 真圖：256x64、64x64 一格、4 欄、7fps loop，綠色背景照
       meta key_color #00FF00 去背（圖本身已透明底，去背不傷本體） */
    sheet: 'assets/fish_overtime_carp.png?v=4', sheetCols: 4, sheetCell: 64, sheetFrameMs: 143,
    keyColor: '#00FF00' },
  { id: 'loach', name: '摸魚泥鰍', rarity: '常見', weight: 15,
    quip: '早知道以前打魔王時我也這樣摸魚。',
    pal: { o: '#3d3418', b: '#a08b4f', d: '#7d6c38', l: '#e8dcb0', f: '#8a7640', e: '#ffffff', k: '#241d0c', s: '#fff2c0' },
    map: [
      '....oooooooooooooo......',
      '..oobbbbbbbbbbbbbboo....',
      '.oebssssssssssssbbbofo..',
      'oekkbbbbbbbbbbbbbbbfffo.',
      '.obllllllllllllllllofo..',
      '..oooooooooooooooooo....'
    ],
    /* 滑溜飛鏢：平常慢慢游，每 1~2 秒突然噗呦彈跳一段 */
    zoneHalf: 0.14, speed: 0.52, accel: 3.2, retarget: [0.95, 1.7], range: [0.16, 0.92],
    jumpEvery: [1.1, 2.0], jumpDist: [0.26, 0.42],
    /* 真圖：256x64、64x64 一格、4 欄、8fps loop */
    sheet: 'assets/fish_loach_idle.png', sheetCols: 4, sheetCell: 64, sheetFrameMs: 125 },
  { id: 'shrimpBusy', name: '瞎忙溪蝦', rarity: '常見', weight: 15,
    category: '佛系入門', habitat: 'forest_stream', behavior: 'busy_shuffle',
    quip: '我剛才忙著把這顆石頭搬左邊再搬右邊，現在很累。',
    pal: { o: '#37402c', b: '#9da87e', d: '#7d8c5e', l: '#d8dfbc', f: '#b5c096', e: '#ffffff', k: '#20261a' },
    map: [
      '..oo..oo................',
      '.obbbbo....oooooo.......',
      'obkbbbo.oobbbbbbbboo....',
      '.obbbbobbbbbbbbbbbbofo..',
      '..oobbbbbbbbbbbbbbfffo..',
      '...olllllllllllllofo....',
      '....oo.oo.oo.oo.oo......'
    ],
    /* 原地打轉（busy_shuffle）：不跑遠、就待在中段頻繁小幅換
       目標＋原地晃動（osc），綠條偏寬、常見魚好拉 */
    zoneHalf: 0.15, speed: 0.38, accel: 2.0, retarget: [0.55, 0.95], range: [0.28, 0.72],
    oscAmp: 0.04, oscFreq: 4.2,
    /* 真圖（chang 傳的 shrimp_busy_river.png 原封不動進 assets）：
       256x64、64x64 一格、4 欄、fps_scale 1.0（照常見魚 6fps），
       洋紅背景照 meta key_color #FF00FF 去背（圖本身已透明底，
       去背不傷本體）；觸鬚較高，裁切框放高不切頭 */
    sheet: 'assets/shrimp_busy_river.png', sheetCols: 4, sheetCell: 64, sheetFrameMs: 167,
    sheetCrop: [2, 0, 60, 64], keyColor: '#FF00FF' },
  { id: 'turtle', name: '退休老烏龜', rarity: '少見', weight: 7,
    quip: '比我早退休了五十年，respect。',
    pal: { o: '#33402a', b: '#7d9b57', d: '#5d7a40', l: '#cfe0ae', f: '#a8bf7e', e: '#ffffff', k: '#22301c', s: '#e8d9a0' },
    map: [
      '........oooooo..........',
      '......oobbbbbbboo.......',
      '....oobbsbbbsbbbbboo....',
      '..oobbbbbbbbbbbbbbbboo..',
      '.oebbbbbbbbbbbbbbbbbboo.',
      'oekklllllllllllllllllloo',
      '.ollllllllllllllllllo...',
      '..oo..oo......oo..oo....'
    ],
    /* 佛系呆滯加強版：比放空鯽魚還慢、幾乎停著，進度漲得也慢，
       非常考驗耐心（逃脫扣得也慢，不會一不注意就跑掉） */
    zoneHalf: 0.15, speed: 0.16, accel: 0.8, retarget: [2.6, 4.2], range: [0.30, 0.58],
    progressRate: 0.115, decayRate: 0.09,
    /* 真圖：256x64、64x64 一格、4 欄、3.5fps loop */
    sheet: 'assets/fish_turtle_idle.png', sheetCols: 4, sheetCell: 64, sheetFrameMs: 285 },
  { id: 'tai', name: '已讀亂回鯛', rarity: '少見', weight: 7, category: '會議與報告系',
    quip: '收到，這題我們會後再討論。',
    pal: { o: '#6e2a24', b: '#e88a76', d: '#c95f4a', l: '#ffd9c9', f: '#d96f56', e: '#ffffff', k: '#38150f' },
    map: [
      '........oooooo..........',
      '......oobbbbbbboo.......',
      '....oobbbbbbbbbbbboo....',
      '..oobbbbddbbbbbbbbbooo..',
      '.oebbbbbbbbbbbbbbbbbofo.',
      'oekkbbbbbbbbbbbbbbbbfffo',
      'obbbbbbbbbbbbbbbbbbfffo.',
      '.ollllllllllllllllofo..',
      '..olllllllllllllloo.....',
      '....oollllllllooo.......',
      '......oooooo............'
    ],
    /* 逃避責任：假咬保證出現 2 次（浮標小沉一下，不是真的咬鉤），
       拉桿時每隔一陣突然往下沉一段 */
    zoneHalf: 0.135, speed: 0.5, accel: 3.0, retarget: [0.9, 1.5], range: [0.12, 0.9],
    fakeOut: true, sinkEvery: [1.6, 2.6], sinkDist: [0.3, 0.45],
    /* 真圖：256x64、64x64 一格、4 欄、6fps loop */
    sheet: 'assets/fish_read_dodge_tai.png', sheetCols: 4, sheetCell: 64, sheetFrameMs: 167 },
  { id: 'octopus', name: '週報章魚', rarity: '稀有', weight: 3, category: '會議與報告系',
    quip: '請問你本週的具體產出是什麼？',
    pal: { o: '#4a2560', b: '#a86fc4', d: '#8a4fa8', l: '#e3c8f2', f: '#9658b8', e: '#ffffff', k: '#2c1438' },
    map: [
      '.......oooooooo.........',
      '.....oobbbbbbbboo.......',
      '....oobbbbbbbbbbboo.....',
      '...oobbbbbbbbbbbbbboo...',
      '...oebbkbbbbbbkbbeboo...',
      '...oobbbbbbbbbbbbbboo...',
      '....oobbbbbbbbbbboo.....',
      '...oo.oo.oo..oo.oo.oo...',
      '..oo...oo....oo...oo....'
    ],
    /* 觸手多：綠條反應變遲鈍（像被觸手卡住），拉到一半噴一次
       墨汁短暫擋住量條視線；出現率最低 */
    zoneHalf: 0.14, speed: 0.48, accel: 2.8, retarget: [0.9, 1.6], range: [0.14, 0.88],
    oscAmp: 0.03, oscFreq: 3.0, barResponse: 0.62, barDamping: 4.2, inkAt: 0.55,
    /* 真圖：256x64、64x64 一格、4 欄、6fps loop */
    sheet: 'assets/fish_weekly_octopus.png', sheetCols: 4, sheetCell: 64, sheetFrameMs: 167 },
  { id: 'flounder', name: '改稿比目魚', rarity: '稀有', weight: 3, category: '會議與報告系',
    quip: '可以幫我把藍色再亮一點嗎？但要低調。',
    pal: { o: '#3a4550', b: '#8fa3b0', d: '#6d828f', l: '#dfe8ec', f: '#7d94a3', e: '#ffffff', k: '#26303a' },
    map: [
      '......oooooooooo........',
      '....oobbbbbbbbbbboo.....',
      '..oobbbbbbbbbbbbbbboo...',
      '.oebbbddbbbbbbbbbbbbbo..',
      'oekkbbbbbbbbbbbbbbbbbofo',
      '.obbbbbbbbbbbbbbbbbbffo.',
      '..ollllllllllllllllofo..',
      '....oollllllllllooo.....',
      '......oooooooooo........'
    ],
    /* 游起來永遠歪一邊（量條裡斜著游），快上岸（進度 80%）時
       突然變大一圈又加速竄一下；累了竄不遠 */
    zoneHalf: 0.14, speed: 0.46, accel: 2.8, retarget: [1.0, 1.8], range: [0.14, 0.86],
    crookedDeg: -13, scaleUpAt: 0.8,
    /* 真圖：256x64、64x64 一格、4 欄、6fps loop */
    sheet: 'assets/fish_revision_flounder.png', sheetCols: 4, sheetCell: 64, sheetFrameMs: 167 },
  { id: 'shark', name: '準時下班鯊', rarity: '稀有', weight: 3, category: '打卡與工時系',
    quip: '打卡鐘響了，我先走一步。',
    pal: { o: '#274b63', b: '#6fa8c9', d: '#4a84ab', l: '#e8f4fa', f: '#5b97ba', e: '#ffffff', k: '#16242e' },
    map: [
      '..........oo............',
      '.........obbo...........',
      '....oooobbbbbbbooo......',
      '..oobbbbbbbbbbbbbbboo...',
      '.oebbbbbbbbbbbbbbbbofo..',
      'oekkbbbbbbbbbbbbbbbfffo.',
      '.ollllllllllllllllofo...',
      '..ollllllllllllloo......',
      '....ooooooooooo.........'
    ],
    /* 體型不大但速度極快，時間一到就直接往底層衝，超難留住；
       累了衝底層的力道跟頻率都下降 */
    zoneHalf: 0.14, speed: 0.74, accel: 4.6, retarget: [0.6, 1.05], range: [0.06, 0.94],
    diveEvery: [2.8, 4.0],
    /* 真圖：256x64、64x64 一格、4 欄、10fps loop */
    sheet: 'assets/fish_clockout_shark.png', sheetCols: 4, sheetCell: 64, sheetFrameMs: 100 },
  { id: 'angler', name: '責任制鮟鱇魚', rarity: '稀有', weight: 2, category: '打卡與工時系',
    quip: '這不算加班，這是對勇者使命的熱愛。',
    pal: { o: '#232038', b: '#4a4468', d: '#383254', l: '#9a92c4', f: '#554e7a', e: '#ffffff', k: '#141126', s: '#ffd98a' },
    map: [
      '...ss...................',
      '....oo....oooooo........',
      '.....o..oobbbbbbboo.....',
      '..oobbbbbbbbbbbbbbboo...',
      '.oebbbbbbbbbbbbbbbbofo..',
      'oekkbbbbbbbbbbbbbbbfffo.',
      '.ollllllllllllllllofo...',
      '..ollllllllllllloo......',
      '....ooooooooooo.........'
    ],
    /* 頭上燈微弱閃爍（量條裡忽明忽暗）、慢慢下沉，總往低處賴著；
       累了下沉的力道也變弱 */
    zoneHalf: 0.145, speed: 0.34, accel: 1.9, retarget: [1.3, 2.2], range: [0.06, 0.60],
    sinkDrift: 0.09, flicker: true,
    /* 真圖：256x64、64x64 一格、4 欄、5fps loop */
    sheet: 'assets/fish_overtime_angler.png', sheetCols: 4, sheetCell: 64, sheetFrameMs: 200 },
  { id: 'seahorse', name: '彈性工時海馬', rarity: '稀有', weight: 2, category: '打卡與工時系',
    quip: '我只是出門買杯咖啡，怎麼算遲到？',
    pal: { o: '#8a5a1e', b: '#f2b25c', d: '#d98f35', l: '#ffe3b0', f: '#e8a44a', e: '#ffffff', k: '#4a2f0e' },
    map: [
      '....oooo....',
      '..oobbbboo..',
      '.oekkbbbbo..',
      '.obbbbbbo...',
      '..obbbbo....',
      '..obbbo.....',
      '.obbbbo.....',
      '.obbbo......',
      '..obbbo.....',
      '...obbbo....',
      '....obbo....',
      '...oobbo....',
      '..obbo......',
      '..oooo......'
    ],
    /* 位置永遠不固定，一下頂部、一下底部，節奏算不準；
       累了就不跑那麼極端了 */
    zoneHalf: 0.14, speed: 0.62, accel: 4.2, retarget: [0.45, 0.85], range: [0.05, 0.95],
    erratic: true,
    /* 真圖：256x64、64x64 一格、4 欄、6fps loop（直立魚身，裁切框放高） */
    sheet: 'assets/fish_flex_seahorse.png', sheetCols: 4, sheetCell: 64, sheetFrameMs: 167,
    sheetCrop: [2, 0, 60, 64] },
  { id: 'flying', name: '甩鍋飛魚', rarity: '稀有', weight: 2, category: '溝通與甩鍋系',
    quip: '這塊原本不是窗口寫的吧？',
    pal: { o: '#1e4a6e', b: '#5fb2e8', d: '#3a8ac4', l: '#e2f2fc', f: '#a8dcf5', e: '#ffffff', k: '#12283a' },
    map: [
      '...........offfo........',
      '..........offfffo.......',
      '....oooobbbfffffo.......',
      '..oobbbbbbbbbbbboo......',
      '.oebbbbbbbbbbbbbbofo....',
      'oekkbbbbbbbbbbbbbfffo...',
      '.ollllllllllllllofo.....',
      '..ollllllllllloo........',
      '....oooooooooo..........'
    ],
    /* 快進綠條時突然彈跳出去，像把工作丟給隔壁組；
       累了彈不遠、彈的間隔也拉長 */
    zoneHalf: 0.14, speed: 0.52, accel: 3.4, retarget: [0.9, 1.6], range: [0.12, 0.9],
    leapCd: [1.5, 2.3],
    /* 真圖：256x64、64x64 一格、4 欄、8fps loop（翅膀高，裁切框放高） */
    sheet: 'assets/fish_blame_flyingfish.png', sheetCols: 4, sheetCell: 64, sheetFrameMs: 125,
    sheetCrop: [3, 0, 58, 60] },
  { id: 'puffer', name: '罐頭回覆河豚', rarity: '稀有', weight: 2, category: '溝通與甩鍋系',
    quip: '感謝您的來信，我們會儘快為您服務。',
    pal: { o: '#7a5a1e', b: '#f2d38a', d: '#dcb45c', l: '#fff3d0', f: '#e8c470', e: '#ffffff', k: '#453310' },
    map: [
      '.....o..oo..o...........',
      '....oobbbbbbboo.........',
      '..oobbbbbbbbbbboo.......',
      '.oebbbbbbbbbbbbbbofo....',
      'oekkbbbbbbbbbbbbbfffo...',
      '.obbbbbbbbbbbbbbbffo....',
      '..olllllllllllllofo.....',
      '....oolllllllloo........',
      '.....o..oo..o...........'
    ],
    /* 平常鼓鼓的，一碰（進綠條）就炸開一串制式氣泡把綠條推開，
       阻力中等但很煩人；累了氣泡推力變弱 */
    zoneHalf: 0.14, speed: 0.48, accel: 2.6, retarget: [1.0, 1.7], range: [0.16, 0.84],
    puffEvery: [1.7, 2.7],
    /* 真圖：256x64、64x64 一格、4 欄、6fps loop */
    sheet: 'assets/fish_canned_puffer.png', sheetCols: 4, sheetCell: 64, sheetFrameMs: 167 },
  { id: 'whale', name: '跨部門鯨魚', rarity: '稀有', weight: 1.5, category: '溝通與甩鍋系',
    quip: '這件事牽涉到三個單位，建議先簽呈。',
    pal: { o: '#1e2c44', b: '#3d5a80', d: '#2c4464', l: '#dbe7f2', f: '#33506e', e: '#ffffff', k: '#101a28' },
    map: [
      '......oooooooooo........',
      '....oobbbbbbbbbbboo.....',
      '..oobbbbbbbbbbbbbbbboo..',
      '.oebbbbbbbbbbbbbbbbbbofo',
      'oekkbbbbbbbbbbbbbbbbbbfo',
      '.ollllllllllllllllllofo.',
      '..olllllllllllllllloo...',
      '....oooooooooooooo......'
    ],
    /* 體型大（量條裡大一號）、慣性重，進度漲得慢、掉得也慢，
       來回拉鋸好幾輪 */
    zoneHalf: 0.15, speed: 0.36, accel: 1.15, retarget: [1.7, 2.7], range: [0.14, 0.86],
    progressRate: 0.125, decayRate: 0.13, reelScale: 1.28,
    /* 真圖：256x64、64x64 一格、4 欄、4fps loop */
    sheet: 'assets/fish_crossdept_whale.png', sheetCols: 4, sheetCell: 64, sheetFrameMs: 250 },
  { id: 'clown', name: '通膨小丑魚', rarity: '稀有', weight: 2, category: '薪資與福利系',
    quip: '薪水沒漲，但便當已經變貴了。',
    pal: { o: '#7a3400', b: '#f5821f', d: '#d96a0d', l: '#ffe0bd', f: '#f59a3d', e: '#ffffff', k: '#3a1c00', w: '#ffffff' },
    map: [
      '........oooooo..........',
      '......oobbwwbboo........',
      '....oobbbwwbbbbboo......',
      '..oobbbbwwbbbbbbbooo....',
      '.oebbwwbbbbbbbbbbbofo...',
      'oekkwwbbbbbbbbbbbfffo...',
      '.obwwbbbbbbbbbbbbbffo...',
      '..olwwlllllllllllofo....',
      '....oollllllllooo.......',
      '......oooooo............'
    ],
    /* 看起來歡樂，但收線時進度條會莫名縮水一點；
       縮水量吃疲勞，拖久了就縮不動了 */
    zoneHalf: 0.14, speed: 0.5, accel: 3.2, retarget: [0.85, 1.5], range: [0.14, 0.88],
    oscAmp: 0.035, oscFreq: 5.0, progressRate: 0.21,
    shrinkEvery: 1.1, shrinkAmt: 0.016,
    /* 真圖：256x64、64x64 一格、4 欄、6fps loop */
    sheet: 'assets/fish_inflation_clownfish.png', sheetCols: 4, sheetCell: 64, sheetFrameMs: 167 },
  { id: 'eel', name: '畫餅鰻魚', rarity: '稀有', weight: 1, category: '薪資與福利系',
    quip: '等公司上市，股票一定會發的。',
    pal: { o: '#14503c', b: '#2e9e78', d: '#1f7a5c', l: '#d8f2e2', f: '#f2d38a', e: '#ffffff', k: '#0a2c20' },
    map: [
      '....oooooooooooooo......',
      '..oobbbbbbbbbbbbbboo....',
      '.oebffffffffffffbbbofo..',
      'oekkbbbbbbbbbbbbbbbfffo.',
      '.obllllllllllllllllofo..',
      '..oooooooooooooooooo....'
    ],
    /* 非常滑溜，偶爾在量條裡放出香噴噴的假光點，
       誘惑你把綠條偏離真魚 */
    zoneHalf: 0.13, speed: 0.6, accel: 3.8, retarget: [0.7, 1.3], range: [0.1, 0.9],
    oscAmp: 0.05, oscFreq: 5.2, decoyEvery: [2.6, 4.2],
    /* 真圖：256x64、64x64 一格、4 欄、8fps loop */
    sheet: 'assets/fish_empty_promise_eel.png', sheetCols: 4, sheetCell: 64, sheetFrameMs: 125 },
  { id: 'lobster', name: '年終獎金龍蝦', rarity: '傳說', weight: 0.5, category: '薪資與福利系',
    quip: '今年景氣不好，給你拍拍手當鼓勵。',
    pal: { o: '#6e1410', b: '#e8483d', d: '#c42e24', l: '#ffc9a8', f: '#f2762e', e: '#ffffff', k: '#38100c' },
    map: [
      '.oooo...................',
      'obbbbo....oooooo........',
      'obkbbbo.oobbbbbbboo.....',
      '.obbbbobbbbbbbbbbbbofo..',
      '..oobbbbbbbbbbbbbbfffo..',
      '...olllllllllllllofo....',
      '....oo.oo.oo.oo.oo......'
    ],
    /* 極度稀有、咬鉤特效最華麗，但拉到最後 5% 常常突然脫鉤
       （進度被扯回去一截）；脫鉤力道吃疲勞、次數越多次越弱，
       拖久了一定留得住 */
    zoneHalf: 0.13, speed: 0.57, accel: 3.6, retarget: [0.7, 1.2], range: [0.08, 0.92],
    progressRate: 0.19, decayRate: 0.15, last5: true, goldenBite: true,
    /* 真圖：256x64、64x64 一格、4 欄、7fps loop */
    sheet: 'assets/fish_bonus_lobster.png', sheetCols: 4, sheetCell: 64, sheetFrameMs: 143 },
  { id: 'bellyup', name: '爆肝翻肚魚', rarity: '稀有', weight: 1, category: '特殊／爆肝系',
    quip: '釣起來的時候甚至有點想幫牠蓋條被子。',
    quips: [
      '……這個簡報，我明天早上……再改最後一版……',
      '別拉我，我的 KPI 還沒達標……',
      '能幫我……打一下卡嗎……謝謝……',
      '這不是翻肚，這是在進行……水平休息。'
    ],
    heroNote: '釣起來的時候甚至有點想幫牠蓋條被子。',
    pal: { o: '#33473c', b: '#7d9b8a', d: '#5d7a68', l: '#e2eee6', f: '#6d8a78', e: '#ffffff', k: '#1e2c24' },
    map: [
      '......oooooooooo........',
      '....oolllllllllloo......',
      '..oolllllllllllllloo....',
      '.ollllllllllllllllllofo.',
      'obbbbbbbbbbbbbbbbbbbfffo',
      'oekkbbbbbbbbbbbbbbbfffo.',
      '.oebbbbbbbbbbbbbbbbofo..',
      '..oobbbbbbbbbbbbbboo....',
      '....oooooooooooooo......'
    ],
    /* 開場狂亂衝刺，拉到後半（5.5 秒或進度 55%）直接沒電翻肚：
       沉到低處慢慢漂、進度漲得快，變得很好拉 */
    zoneHalf: 0.14, speed: 0.78, accel: 4.8, retarget: [0.45, 0.85], range: [0.06, 0.94],
    frantic: true,
    /* 真圖：256x64、64x64 一格、4 欄、6fps loop（裁切框放高） */
    sheet: 'assets/fish_bellyup_burnout.png', sheetCols: 4, sheetCell: 64, sheetFrameMs: 167,
    sheetCrop: [3, 2, 58, 58] },
  { id: 'exbossEel', name: '前老闆電鰻', rarity: '稀有', weight: 1.5, category: '薪資與福利系',
    quip: '我們這裡像家人一樣，你怎麼可以說走就走？我還打算明年幫你加薪呢！',
    pal: { o: '#24304e', b: '#5a6fa8', d: '#41538a', l: '#d8e2f2', f: '#8a3a4a', e: '#ffffff', k: '#141c30', s: '#ffd23e' },
    map: [
      '....oooooooooooooo......',
      '..oobbbbbbbbbbbbbboo....',
      '.oebssssssssssssbbbofo..',
      'oekkbbbbbbbbbbbbbbbfffo.',
      '.obllllllllllllllllofo..',
      '..oooooooooooooooooo....'
    ],
    /* 帶電高壓（smug_zap_shock）：每 3-4 秒放電一次，魚身周圍
       黃色電光＋劈啪聲，放電約 0.8 秒綠條劇烈抖動、拉桿進度
       上升減半，放電結束猛竄一下；疲勞照常。權重 1.5 與跨部
       門鯨魚同級（稀有魚：免費餌減半、黃金雞胸肉翻倍、+15 經驗） */
    zoneHalf: 0.135, speed: 0.55, accel: 3.4, retarget: [0.8, 1.4], range: [0.1, 0.9],
    oscAmp: 0.04, oscFreq: 5.6, zapEvery: [3, 4],
    /* 真圖：256x64、64x64 一格、4 欄、7fps loop，洋紅背景照
       meta key_color #FF00FF 去背（圖本身已透明底，去背不傷本體） */
    sheet: 'assets/fish_exboss_eel.png', sheetCols: 4, sheetCell: 64, sheetFrameMs: 143,
    keyColor: '#FF00FF' },
  { id: 'mimicCrab', name: '寶箱怪寄居蟹', rarity: '傳說', weight: 0.5, category: '奇幻生態區',
    quip: '背著一個迷你寶箱殼，釣上來才發現不是裝金幣，是隻生氣的小螃蟹。',
    encounter: true,   /* 釣起不跳卡片：跳上岸進入戰鬥（見 catchFish） */
    pal: { o: '#4a2c10', b: '#a9713a', d: '#8a5a2b', l: '#d9a05b', f: '#f2c14e', e: '#ffffff', k: '#3a2a10', r: '#d64533' },
    map: [
      '......oooooooooo........',
      '....oobbbbbbbbbbboo.....',
      '..oobbbbfffffbbbbboo....',
      '.oebbbbffkkkffbbbbbo....',
      'oekkbbbfffffbbbbbbbo....',
      'orrrbbbbbbbbbbbbbbbrrro.',
      'orrrroooooooooooooorrro.',
      '.oo.oo..oo....oo..oo....'
    ],
    /* 又重又會拉鋸：比跨部門鯨魚更重（慣性更大、進度漲更慢、
       量條裡大一號），還偶爾猛力往下沉一段；招式吃疲勞，
       拖久了一定拉得起來。出現率極低，權重 0.5 跟龍蝦同級 */
    zoneHalf: 0.145, speed: 0.40, accel: 1.0, retarget: [1.5, 2.4], range: [0.08, 0.88],
    progressRate: 0.115, decayRate: 0.14, reelScale: 1.34,
    sinkEvery: [2.2, 3.4], sinkDist: [0.38, 0.55], sinkPower: 2.7, sinkDrift: 0.05,
    /* 真圖：idle 表 256x64、64x64 一格、4 欄、5fps loop，頭朝左；
       綠色背景照 meta key_color #00FF00 去背（見 loadFishSheet） */
    sheet: 'assets/mimic_crab_idle.png', sheetCols: 4, sheetCell: 64, sheetFrameMs: 200,
    sheetCrop: [3, 8, 58, 52], keyColor: true },
  /* ====== 森林小溪・夜間限定魚種（19:15～05:00） ====== */
  { id: 'insomniacLantern', name: '失眠燈籠魚', rarity: '少見', weight: 6, nightOnly: true,
    category: '夜間限定',
    quip: '再滑五分鐘手機就睡……咦，怎麼快天亮了？',
    pal: { o: '#161f33', b: '#435b8a', d: '#2c3d61', l: '#d6d2ea', f: '#6985ba', e: '#e8edf7', k: '#141926', s: '#7ff8ff' },
    map: [
      '..........ss....',
      '....oooo.osoo...',
      '..oobbbbo.o.o...',
      '.obbkbbbo...s...',
      'obbblllbbo......',
      '.oddllldo.......',
      '..oooooo........'
    ],
    size: [18, 34], stars: 2, erratic: false,
    zoneHalf: 0.155, speed: 0.44, accel: 2.8, retarget: [1.0, 1.9], range: [0.12, 0.86],
    progressRate: 0.145, decayRate: 0.10, reelScale: 1.25,
    sheet: 'assets/fish_insomniac_lantern.png?v=2', sheetCols: 4, sheetCell: 64, sheetFrameMs: 160,
    keyColor: '#FF00FF' },
  { id: 'midnightShrimp', name: '宵夜泡麵蝦', rarity: '稀有', weight: 3.5, nightOnly: true,
    category: '夜間限定',
    quip: '減肥永遠是明天的事，先喝一口熱湯再說。',
    pal: { o: '#3d1c0c', b: '#e07a2f', d: '#b55218', l: '#f7c15e', f: '#c9621f', e: '#fff6de', k: '#1c1008', s: '#ffd968' },
    map: [
      '..........ll..',
      '.....oooo.oo..',
      '..oobbbbbo....',
      '.obbbkbbbo....',
      '.oddbbbdo.....',
      '..o.o.o.o.....'
    ],
    size: [14, 26], stars: 3, erratic: true,
    zoneHalf: 0.14, speed: 0.56, accel: 3.8, retarget: [0.8, 1.45], range: [0.08, 0.90],
    progressRate: 0.132, decayRate: 0.115, reelScale: 1.32,
    sheet: 'assets/fish_midnight_shrimp.png', sheetCols: 4, sheetCell: 64, sheetFrameMs: 143,
    keyColor: '#FF00FF' },
  { id: 'moonlightKoi', name: '月光夢遊錦鯉', rarity: '超稀有', weight: 1.4, nightOnly: true,
    category: '月光限定',
    quip: '你也是下班後不想馬上回家，只想在河邊吹風發呆的人嗎？',
    pal: { o: '#253952', b: '#dcecf7', d: '#9ec0dc', l: '#fff4b8', f: '#8fe6f5', e: '#1d2b40', k: '#152030', s: '#ffe89a' },
    map: [
      'f....oooooo..s..',
      'ff..obbbllbo....',
      '.ffobbbbebbo.s..',
      'f..odddddddo....',
      '....oo.ff.oo....'
    ],
    size: [42, 78], stars: 4,
    zoneHalf: 0.13, speed: 0.52, accel: 3.2, retarget: [0.95, 1.75], range: [0.08, 0.92],
    progressRate: 0.118, decayRate: 0.13, reelScale: 1.38,
    sheet: 'assets/fish_moonlight_koi.png?v=2', sheetCols: 4, sheetCell: 64, sheetFrameMs: 180,
    keyColor: '#FF00FF' },
  /* ====== 森林小溪・溪石小螃蟹生態 ====== */
  { id: 'busyCrab', name: '裝忙夾人蟹', rarity: '常見', weight: 9,
    category: '森林小溪',
    quip: '你先等一下，我這隻鉗子正在處理急件……其實在滑手機。',
    pal: { o: '#1a120c', b: '#e05838', d: '#b53a24', l: '#ffd6b0', f: '#e8eff5', e: '#1a120c', k: '#1a120c' },
    map: [
      '..oo..o.o..oo...',
      '.obbo.obbo.obbo.',
      '.ooolobbbbobbo..',
      '..o.obllllbo.o..',
      '..o.o.oooo.o.o..'
    ],
    size: [10, 18], stars: 2,
    zoneHalf: 0.165, speed: 0.34, accel: 2.2, retarget: [1.3, 2.2], range: [0.06, 0.45],
    progressRate: 0.165, decayRate: 0.085, reelScale: 1.15,
    sheet: 'assets/crab_busy_pincher.png?v=1', sheetCols: 4, sheetCell: 64, sheetFrameMs: 180,
    sheetCrop: [2, 8, 60, 52], keyColor: false },
  { id: 'stoneCrab', name: '護短石頭蟹', rarity: '少見', weight: 5.5,
    category: '森林小溪',
    quip: '我只是路過的一顆石頭，別問我進度。',
    pal: { o: '#1a120c', b: '#6f8791', d: '#485d66', l: '#73cc4e', f: '#c2a692', e: '#1a120c', k: '#1a120c' },
    map: [
      '....oolllloo....',
      '..oollbbbllloo..',
      '.obbbbbbbbbbbbo.',
      '.obbfekfkeffbbbo',
      '..oo.oooooo.oo..'
    ],
    size: [12, 22], stars: 3,
    zoneHalf: 0.15, speed: 0.28, accel: 1.4, retarget: [1.6, 2.6], range: [0.06, 0.42],
    progressRate: 0.135, decayRate: 0.095, reelScale: 1.22,
    sinkEvery: [2.6, 3.8], sinkDist: [0.22, 0.34], sinkPower: 2.1, sinkDrift: 0.04,
    sheet: 'assets/crab_mossy_stone.png?v=1', sheetCols: 4, sheetCell: 64, sheetFrameMs: 220,
    sheetCrop: [2, 8, 60, 52], keyColor: false }
];
/* 森林小溪（目前唯一的水域、橋邊那條河）：白天 7 種（含 2 種溪石小螃蟹），
   夜晚額外加入 3 種夜間限定魚種（失眠燈籠魚／宵夜泡麵蝦／月光夢遊錦鯉）。 */
var FOREST_STREAM_FISH = { crucian: 1, loach: 1, shrimpBusy: 1,
  carp: 1, mimicCrab: 1, busyCrab: 1, stoneCrab: 1,
  insomniacLantern: 1, midnightShrimp: 1, moonlightKoi: 1 };
/* 釣魚雜物＆互動彩蛋 7 樣（照 fishing_items.json：名稱/desc 原文、
   fpsScale 相對速度約 5-6fps loop）：每次咬鉤有機會是雜物而不是
   魚（機率看魚餌，見 pickSpecies / baitItemRate），雜物內部權重劍 2.5/委託書 2/靴子 2/骨頭
   1.5/星光碎片瓶 1/打卡鐘零件 0.5/離職瓶中信 0.5。拉桿跟魚同
   一套，但雜物很輕很好拉（綠條最寬、游得慢、進度漲快掉慢，幾乎
   不會脫鉤）。釣起卡片顯示物品名 + desc 原文，圖鑑「雜物」分頁
   各有已釣到數量與互動（見 renderCodex / useFishingItem）。原圖
   原封不動進 assets，乾淨相對路徑、不加 ?v=；載不到留下面程式
   生成的樣子＋小提示、背景重試。 */
var FISH_ITEMS = [
  { id: 'rustySword', name: '生鏽的勇者之劍', rarity: '雜物', weight: 2.5, category: '釣魚雜物',
    quip: '國王配發的制式裝備，丟回河裡看勇者嘆氣。',
    isItem: true, action: 'releaseSword', actionLabel: '丟回河裡',
    pal: { o: '#4a3a28', b: '#b8c4cc', d: '#8a6a3a', l: '#e8f0f2', f: '#c98a3d', k: '#5d4a26', r: '#a85a2a' },
    map: [
      '....oooo................',
      '..oobbbboo..............',
      '.oebbrbbbboo............',
      'oekkbbbrbbbboo..........',
      '.oobbbbbbbbbbbboo.......',
      '..ooffffffffffoo........',
      '...ookkkkkkkko..........',
      '....okkkkkko............'
    ],
    sheet: 'assets/item_rusty_hero_sword.png', sheetFrameMs: 192 },
  { id: 'soggyScroll', name: '濕答答的討伐委託書', rarity: '雜物', weight: 2, category: '釣魚雜物',
    quip: '限時討伐魔王（已逾期 3 年）。',
    isItem: true, action: null, actionLabel: null,
    pal: { o: '#8a6a3a', b: '#f2e2bc', d: '#d9c08a', l: '#fff6dc', f: '#c42e24', k: '#6e5326' },
    map: [
      '..oooooooooooo..........',
      '.obbbbbbbbbbbbo.........',
      '.obkkkbbkkkbbbo.........',
      '.obbbbbbbbbbbbo.........',
      '.obkkbbkkbbbbbo.........',
      '.obbbbbbbffffbo.........',
      '.obbbbbbfkfffbo.........',
      '..oooooooooooo..........'
    ],
    sheet: 'assets/item_soggy_quest_scroll.png', sheetFrameMs: 192 },
  { id: 'oldBoot', name: '破掉的舊靴子', rarity: '雜物', weight: 2, category: '釣魚雜物',
    quip: '經典釣魚垃圾，可當防滑墊彩蛋。',
    isItem: true, action: 'useBoot', actionLabel: '使用',
    pal: { o: '#4a2c14', b: '#8a5a2b', d: '#6e4520', l: '#b07a42', f: '#3d7a52', k: '#33200e' },
    map: [
      '...oooooooo.............',
      '..obbbbbbbbo............',
      '..obfbbbbfbo............',
      '..obbbbbbbbo............',
      '..obbbbbbbbooooo........',
      '..obbbbbbbbbbbbbo.......',
      '..odddddddddddddo.......',
      '...ooooooooooooo........'
    ],
    sheet: 'assets/item_old_boot.png', sheetFrameMs: 192 },
  { id: 'chewBone', name: '小狗最愛的啃咬骨頭', rarity: '互動', weight: 1.5, category: '釣魚雜物',
    quip: '餵給黃金小狗可觸發搖尾與好感加分。',
    isItem: true, action: 'feedDog', actionLabel: '丟骨頭玩',
    pal: { o: '#8a7a5c', b: '#f7ead2', d: '#e0cda6', l: '#fffaf0', f: '#f2c14e', k: '#6e5c3d' },
    map: [
      '.oo..........oo.........',
      'obbbo......obbbo........',
      'obbbboooooobbbbo........',
      '.obbbbbbbbbbbbo.........',
      'obbbboooooobbbbo........',
      'obbbo......obbbo........',
      '.oo..........oo.........'
    ],
    sheet: 'assets/item_chew_bone.png', sheetFrameMs: 179 },
  { id: 'starlightBottle', name: '星光碎片瓶', rarity: '互動', weight: 1, category: '釣魚雜物',
    quip: '補充星光碎片進度或升級釣竿／魚餌素材。',
    isItem: true, action: 'useBottle', actionLabel: '使用',
    pal: { o: '#2c5a6e', b: '#a8dcf5', d: '#6fb8d9', l: '#e2f6fc', f: '#ffd23e', k: '#8a5a2b' },
    map: [
      '.....oooo...............',
      '.....okko...............',
      '....obbbbo..............',
      '...obbbbbbo.............',
      '..obffbffbbo............',
      '..obbbbbbbbo............',
      '..obffbffbbo............',
      '...oooooooo.............'
    ],
    sheet: 'assets/item_starlight_bottle.png', sheetFrameMs: 167 },
  { id: 'deadTimeclock', name: '沒電的打卡鐘零件', rarity: '互動', weight: 0.5, category: '釣魚雜物',
    quip: '交差會跳出「今天不用準時了」吐槽。',
    isItem: true, action: 'useTimeclock', actionLabel: '使用',
    pal: { o: '#2c3e4a', b: '#5b7a8c', d: '#425c6e', l: '#fff6e0', f: '#c42e24', k: '#1c2a33' },
    map: [
      '.....ff.................',
      '..oooooooooooo..........',
      '.obbbbbbbbbbbbo.........',
      '.obbllllllbbbbo.........',
      '.obllkllkllllbbo........',
      '.obbllllllbbbbo.........',
      '.obbbbbbbbbbbbo.........',
      '..oooooooooooo..........'
    ],
    sheet: 'assets/item_dead_timeclock.png', sheetFrameMs: 179 },
  { id: 'resignationBottle', name: '離職瓶中信', rarity: '彩蛋', weight: 0.5, category: '釣魚雜物',
    quip: '裡面塞著超認真的離職宣言羊皮紙。',
    isItem: true, action: 'openParchment', actionLabel: '使用',
    pal: { o: '#2c5a6e', b: '#a8dcf5', d: '#6fb8d9', l: '#f2e2bc', f: '#c42e24', k: '#8a5a2b' },
    map: [
      '.....oooo...............',
      '.....okko...............',
      '....obbbbo..............',
      '...obbbbbbo.............',
      '..obllllllbo............',
      '..oblkllkfbo............',
      '..obllllllbo............',
      '...oooooooo.............'
    ],
    sheet: 'assets/item_resignation_bottle.png', sheetFrameMs: 192 }
];
/* 雜物拉桿參數統一：很輕很好拉，幾乎不會脫鉤 */
FISH_ITEMS.forEach(function (sp) {
  if (!sp) { console.warn('FISH_ITEMS 有空項目，已略過'); return; }
  sp.zoneHalf = 0.18; sp.speed = 0.18; sp.accel = 1.2;
  sp.retarget = [2.0, 3.2]; sp.range = [0.30, 0.65];
  sp.progressRate = 0.26; sp.decayRate = 0.07;
  sp.sheetCols = 4; sp.sheetCell = 64; sp.sheetCrop = [3, 2, 58, 60];
});
/* 魚餌 9 種（照 fishing_baits.json 與九個 bait_*.meta.json：名稱/
   effect 原文、4 格 64x64、1 列、loop，fps 照 meta；去背顏色照各
   meta 的 key_color，見 loadFishSheet；第三階三張都是 #FF00FF）。
   原圖原封不動進 assets，乾淨相對路徑、不加 ?v=；載不到留下面
   程式生成的樣子＋小提示、背景重試。第一階打史萊姆掉、第二階
   與第三階目前只能從寶箱怪寄居蟹的寶箱拿（村莊湖邊中階怪／
   精英怪、火山溫泉深水區高階怪還沒進遊戲，等牠們進來再對齊
   掉落來源）。效果數字先定一版，判定在 pickSpecies /
   hookFish / updateFishing：麵包屑雜物率 10%→15%；碎骨雜物率
   5%、日常 7 種權重 +20%；乖乖咬鉤等待 15 秒以上部分 -40%、放空鯽魚/摸魚
   泥鰍/瞎忙溪蝦權重 +50%；黑咖啡豆職場怨念類權重翻倍；珍珠粉圓魚在
   綠條內的暴衝/彈跳幅度減半；焦糖蒜日常可烤魚權重 +50%
   （烤完回飢餓度加成等烤魚系統來了才生效，先記著）；黃金雞胸
   肉塊權重 3 以下魚種權重翻倍、寶箱怪權重 0.5→2.0；星光粉塵
   餌稀有彩蛋（星光碎片瓶/離職瓶中信）權重 ×4、拉桿進度一開始
   +25%；帶電殘骸餌寶箱怪權重 0.5→2.5、稀有彩蛋權重 ×3，
   但綠條抖動幅度變大 50%。不選餌的免費基礎餌：雜物率 18%、
   稀有魚（權重 3 以下）權重減半。 */
var BAITS = [
  { id: 'bait_moldy_bread', name: '發霉的麵包屑', tier: 1, isBait: true,
    effect: '基礎入門餌，什麼都咬一點，雜物上鉤率略高（雜物率 15%）。',
    source: '來源：史萊姆掉落（70%）· 開局送 3 個',
    pal: { o: '#5e3d1c', b: '#c9973f', d: '#9a6c28', l: '#eed9a8', f: '#5d9b47', k: '#3d2810' },
    map: [
      '.....oooooooo.....',
      '...oobbbbbbbboo...',
      '..obbfbbbbbfbbbo..',
      '.obbbbbbbbbbbbbbo.',
      '.obfbbbbbbfbbbbbo.',
      '..oddddddddddddo..',
      '...oooooooooooo...',
      '..d....d.....d....'
    ],
    sheet: 'assets/bait_moldy_bread.png', sheetCols: 4, sheetCell: 64,
    sheetCrop: [2, 2, 60, 60], sheetFrameMs: 200, keyColor: '#FF00FF' },
  { id: 'bait_bone_jerky', name: '碎骨肉乾渣', tier: 1, isBait: true,
    effect: '打怪保底餌：降低雜物比例（雜物率 5%）、略升基礎魚種咬鉤率（日常魚權重 +20%）。',
    source: '來源：史萊姆掉落（25%）',
    pal: { o: '#4a1e14', b: '#a83c26', d: '#7d2a1a', l: '#f2e2bc', f: '#c95f3a', k: '#33120a' },
    map: [
      '..oo....oo....oo..',
      '.obbo..obbo..obbo.',
      'obfbboobfbboobfbbo',
      '.obbbllbbllbbllbo.',
      '..oddddddddddddo..',
      '.obfbboobfbboobbo.',
      '..oooooooooooooo..'
    ],
    sheet: 'assets/bait_bone_jerky.png', sheetCols: 4, sheetCell: 64,
    sheetCrop: [2, 2, 60, 60], sheetFrameMs: 200, keyColor: '#00FF00' },
  { id: 'bait_kuaikuai_crumbs', name: '無糖乖乖碎屑', tier: 1, isBait: true,
    effect: '加快咬鉤速度（15 秒以上的等待縮短約 40%），專門吸引佛系、原地打轉的小型魚蝦（放空鯽魚／摸魚泥鰍／瞎忙溪蝦權重 +50%）。',
    source: '來源：史萊姆掉落（15%）',
    pal: { o: '#1e4a26', b: '#2e7d3a', d: '#1e5c2a', l: '#f2c14e', f: '#ffd968', k: '#12331a' },
    map: [
      '...oooooooo.......',
      '..obbbbbbbbo......',
      '.obbbbbbbbbbo.....',
      '.obbbbbbbbbbofff..',
      '..oddddddddofffff.',
      '...oooooooo.ffff..',
      '.....f...f........'
    ],
    sheet: 'assets/bait_kuaikuai_crumbs.png', sheetCols: 4, sheetCell: 64,
    sheetCrop: [2, 2, 60, 60], sheetFrameMs: 167, keyColor: '#FF00FF' },
  { id: 'bait_espresso_beans', name: '濃縮黑咖啡豆', tier: 2, isBait: true,
    effect: '職場怨念特化餌：明顯提高職場心累／已讀亂回／改稿類魚種出現率（權重翻倍）。',
    source: '來源：寶箱怪寄居蟹的寶箱（必掉 1 個）',
    pal: { o: '#2a1608', b: '#5e3418', d: '#3d2010', l: '#8a5a2b', f: '#c9973f', k: '#1a0d04' },
    map: [
      '......f...........',
      '....oo..oo..oo....',
      '..oobboobboobboo..',
      '.obbkbbbkbbbkbbbo.',
      'obbbbbbbbbbbbbbbo.',
      '.odddddddddddddo..',
      '..oooooooooooooo..'
    ],
    sheet: 'assets/bait_espresso_beans.png', sheetCols: 4, sheetCell: 64,
    sheetCrop: [2, 2, 60, 60], sheetFrameMs: 167, keyColor: '#FF00FF' },
  { id: 'bait_boba_pearls', name: '軟Q珍珠粉圓', tier: 2, isBait: true,
    effect: '控條輔助餌：減緩魚群在綠條內暴衝幅度（暴衝／彈跳幅度減半），對付易彈開魚種很好用。',
    source: '來源：寶箱怪寄居蟹的寶箱（50%）',
    pal: { o: '#1c1016', b: '#3a2430', d: '#26161e', l: '#f2e2bc', f: '#ffd968', k: '#120a0e' },
    map: [
      '.......f..........',
      '....oo..oo..oo....',
      '..oobboobboobboo..',
      '.obbflbbflbbflbbo.',
      'obbbbbbbbbbbbbbbo.',
      '.ollllllllllllllo.',
      '..oooooooooooooo..'
    ],
    sheet: 'assets/bait_boba_pearls.png', sheetCols: 4, sheetCell: 64,
    sheetCrop: [2, 2, 60, 60], sheetFrameMs: 200, keyColor: '#00FF00' },
  { id: 'bait_caramel_garlic', name: '焦糖蒜香餌', tier: 2, isBait: true,
    effect: '料理特化餌：提高可烤魚類與蝦類比重（日常可烤魚權重 +50%），烤完回飢餓度／體力加成略高。',
    source: '來源：寶箱怪寄居蟹的寶箱（30%）',
    pal: { o: '#7a4a1a', b: '#f2e2bc', d: '#d9b878', l: '#fff6dc', f: '#c97a26', k: '#5e3410' },
    map: [
      '.....f....f.......',
      '....ooo..ooo......',
      '...obbboobbbo.....',
      '..obbflbbflbbo....',
      '.obbbbbbbbbbbbo...',
      '.offfffffffffo....',
      '..oooooooooooo....'
    ],
    sheet: 'assets/bait_caramel_garlic.png', sheetCols: 4, sheetCell: 64,
    sheetCrop: [2, 2, 60, 60], sheetFrameMs: 200, keyColor: '#FF00FF' },
  { id: 'bait_golden_chicken', name: '黃金雞胸肉塊', tier: 3, isBait: true,
    effect: '高稀有度魚種與寶箱怪寄居蟹遭遇率提升，挑戰大物必帶（權重 3 以下魚種權重翻倍、寶箱怪權重 0.5→2.0）。',
    source: '來源：火山溫泉＆深水區高階怪／真寶箱（寶箱怪寄居蟹的寶箱 20%）',
    pal: { o: '#7a4a08', b: '#e8a81c', d: '#b97a10', l: '#ffe89a', f: '#fff3c4', k: '#5e3806' },
    map: [
      '.......f..........',
      '.....oooooo.......',
      '...oobbbbbboo.....',
      '..obflbbblfbbo....',
      '.obbflbbflbbbo....',
      'obbbbbbbbbbbbbo...',
      '.odddddddddddo....',
      '..oooooooooooo....'
    ],
    sheet: 'assets/bait_golden_chicken.png', sheetCols: 4, sheetCell: 64,
    sheetCrop: [2, 2, 60, 60], sheetFrameMs: 200, keyColor: '#FF00FF' },
  { id: 'bait_starlight_dust', name: '星光粉塵餌', tier: 3, isBait: true,
    effect: '大幅提高星光碎片瓶、離職瓶中信等稀有彩蛋機率，並附帶綠條初始進度優勢（彩蛋權重 ×4、拉桿進度一開始 +25%）。',
    source: '來源：高階精英怪／頭目／真寶箱（寶箱怪寄居蟹的寶箱 15%）',
    pal: { o: '#2c5a6e', b: '#7fd4e8', d: '#4a9ec4', l: '#e2f6fc', f: '#ffd23e', k: '#1c3e4c' },
    map: [
      '.......f....f.....',
      '.....oooooo.......',
      '...oobbbbbboo.....',
      '..obbflbbflbbo....',
      '.obbbbbbbbbbbbo...',
      'obblbbbbblbbbbo...',
      '.oddddddddddddo...',
      '..oooooooooooo....'
    ],
    sheet: 'assets/bait_starlight_dust.png', sheetCols: 4, sheetCell: 64,
    sheetCrop: [2, 2, 60, 60], sheetFrameMs: 167, keyColor: '#FF00FF' },
  { id: 'bait_electric_scrap', name: '帶電殘骸餌', tier: 3, isBait: true,
    effect: '高風險彩蛋餌：大幅提高寶箱怪寄居蟹與稀有彩蛋機率，但綠條抖動幅度變大（寶箱怪權重 0.5→2.5、彩蛋權重 ×3、綠條抖動 +50%）。',
    source: '來源：深水區高難度怪物 · 寶箱怪寄居蟹的寶箱（10%）',
    pal: { o: '#1c242e', b: '#3d4c5c', d: '#28323e', l: '#8a5a2b', f: '#4ce8f2', k: '#10161e' },
    map: [
      '.........ff.......',
      '....oo..offo..oo..',
      '..oobboobffboobbo.',
      '.obblbbflfbbllbbo.',
      'obbbbbbbffbbbbbo..',
      '.odddddfddddddo...',
      '..oooooooooooo....'
    ],
    sheet: 'assets/bait_electric_scrap.png', sheetCols: 4, sheetCell: 64,
    sheetCrop: [2, 2, 60, 60], sheetFrameMs: 143, keyColor: '#FF00FF' }
];
/* 免費基礎餌：不選餌也可以釣，什麼都咬一點但稀有魚機率低、
   雜物高（雜物率 18%、權重 3 以下的魚權重減半）；不限量、不消耗 */
var FREE_BAIT = { id: 'free', name: '免費基礎餌', isBait: true,
  effect: '什麼都咬一點，但稀有魚機率低、雜物比較多（雜物率 18%）。',
  pal: { o: '#7a3a4a', b: '#e88aa0', d: '#c95f7a', l: '#ffd9e2', f: '#f2c14e', k: '#4a1e2a' },
  map: [
    '..........oooo....',
    '........oobbbbo...',
    '..oo...obblbbbo...',
    '.obbboobbbo.......',
    'obbbbbo...........',
    '.oooo.............'
  ],
  sheet: 'assets/bait_free.png', sheetCols: 1, sheetCell: 64,
  sheetCrop: [2, 2, 60, 60], sheetFrameMs: 143, keyColor: '#FF00FF' };
function baitById(id) {
  if (id === 'free') return FREE_BAIT;
  for (var i = 0; i < BAITS.length; i++) if (BAITS[i].id === id) return BAITS[i];
  return FREE_BAIT;
}
/* 釣竿 3 階（照 fishing_rods.json 與三個 rod_*.meta.json）：三張圖
   原封不動進 assets，乾淨相對路徑、不加 ?v=；每張 4 格 64x64、
   1 列 loop，fps 照 meta（樹枝竿 5、打卡竿 5、精鋼竿 6）；去背
   顏色照各 meta key_color（樹枝竿/精鋼竿 #FF00FF、打卡竿
   #00FF00）；載不到留下面程式生成的樣子＋小提示、背景重試。
   開局已持有 Lv.1，升級素材見 ROD_UPGRADES，升級後自動換裝
   最高階的竿（村莊商店 NPC 還沒進遊戲，先在釣竿面板按升級，
   等商店來了再接過去）。力量條綠區寬度依釣竿等級：Lv.1
   0.20、Lv.2 0.30、Lv.3 0.40（照 fishing_ui.meta.json 預設，
   取代原本綠條 +18%）；Lv.3 再加高穩定度（魚的暴衝/抖動
   幅度 -30%、拉桿進度掉落變慢 20%），判定在 hookFish /
   updateFishing（拋竿當下鎖定 fishing.rodTier）。 */
var RODS = [
  { id: 'rod_twig_starter', name: '削尖的樹枝竿', tier: 1, isRod: true,
    area: '森林小溪', bonus: '基礎新手釣竿',
    effect: '基礎，力量條綠區寬度 20%。',
    pal: { o: '#4a2e14', b: '#8a5a2b', d: '#5e3d1c', l: '#c9975f', f: '#5d9b47', k: '#c8ccd4' },
    map: [
      '..............ff',
      '.............ffb',
      '............bb..',
      '..........bb....',
      '........bb......',
      '......bb....k...',
      '....bb......kk..',
      '..bb........k...',
      'bb..............'
    ],
    sheet: 'assets/rod_twig_starter.png', sheetCols: 4, sheetCell: 64,
    sheetCrop: [0, 0, 64, 64], sheetFrameMs: 200, keyColor: '#FF00FF' },
  { id: 'rod_carbon_timeclock', name: '碳纖維打卡竿', tier: 2, isRod: true,
    area: '村莊湖邊', bonus: '力量條綠區 30%',
    effect: '力量條綠區寬度 30%（Lv.1 是 20%），指針比較容易留在綠區。',
    pal: { o: '#14202a', b: '#2c3e4c', d: '#1c2a36', l: '#4ce8f2', f: '#e5484d', k: '#c8ccd4' },
    map: [
      '..............ll',
      '.............llb',
      '............bb..',
      '..........bb....',
      '........bb......',
      '......bb....f...',
      '....bb......ff..',
      '..bb........k...',
      'bb..............'
    ],
    sheet: 'assets/rod_carbon_timeclock.png', sheetCols: 4, sheetCell: 64,
    sheetCrop: [0, 0, 64, 64], sheetFrameMs: 200, keyColor: '#00FF00' },
  { id: 'rod_heatproof_steel', name: '耐高溫精鋼竿', tier: 3, isRod: true,
    area: '火山溫泉／深水區', bonus: '高穩定度，挑戰高難水域',
    effect: '力量條綠區寬度 40%，高穩定度：魚的暴衝／抖動幅度 -30%、拉桿進度掉落變慢 20%。',
    pal: { o: '#3a2a10', b: '#b97a10', d: '#7a4a08', l: '#ffd23e', f: '#4ce8f2', k: '#e8a81c' },
    map: [
      '..............ll',
      '.............llb',
      '............bb..',
      '..........bb....',
      '........bb......',
      '......bb....k...',
      '....bb......kk..',
      '..ff........k...',
      'ff..............'
    ],
    sheet: 'assets/rod_heatproof_steel.png', sheetCols: 4, sheetCell: 64,
    sheetCrop: [0, 0, 64, 64], sheetFrameMs: 167, keyColor: '#FF00FF' }
];
function rodByTier(tier) {
  for (var i = 0; i < RODS.length; i++) if (RODS[i].tier === tier) return RODS[i];
  return RODS[0];
}
/* 浮標 6 種（照 fishing_bobbers.json 與六個 bobber_*.meta.json）：
   獨立裝備槽位，跟釣竿、魚餌自由搭配成 Build。六張圖原封不動
   進 assets，乾淨相對路徑、不加 ?v=；每張 256x64、64x64 一格、
   1x4 橫排透明 PNG，統一「水平→右傾→下沉→左傾」晃動循環，
   裝備欄圖示與水面上的浮標共用同一張表；去背照 meta key_color
   #FF00FF（圖本身已透明底，去背不傷本體），繪製關閉平滑
   （imageSmoothingEnabled = false / NearestFilter）。
   播放速度照清單 fpsScale（相對 8fps）：木/打卡/珍珠/熔岩 0.65
   （約 5.2fps）、星光 0.75（6fps）、電磁 0.9（約 7.2fps），
   跟各 meta 建議 fps 5/5/5/5/6/7 對齊。釣線連到浮標頂端
   （cell 中心 x=32、y=10，見 bobberTopOffset / 水底繪製）。
   初心者木刻浮標初始免費贈送、開局就裝備；星光浮標的材料
   星光碎片結晶可從寶箱怪寄居蟹寶箱掉落（見 updateMimic），
   拿到在圖鑑「浮標」分頁製作；其餘 4 個的材料來源怪（加班
   怨靈史萊姆、史萊姆大廚、熔岩硬殼怪、廢鐵機械蟹等）與
   村莊湖邊/火山溫泉/廢鐵區還沒進遊戲，先顯示配方與來源、
   上鎖等材料到來（配方每種材料先定 1 個）。
   效果全部進釣魚判定（pickSpecies / hookFish / updateFishing），
   跟釣竿、魚餌效果相乘疊加：
   - 打卡：工時系魚（打卡與工時系）權重 +25%、咬鉤「!」窗口
     5.0→5.5 秒（預警 +0.5s）、勾住後魚停頓 1 秒才開始游
     （綠條可先就位）；暖橘微光常亮（還沒有黃昏/夜晚系統，
     先不分時段顯示）。
   - 珍珠：魚在綠區內時游速與暴衝/彈跳幅度 -30%（×0.7）。
   - 熔岩：免疫高溫水域燒焦、進度掉落速度 ÷1.4（張力耐受
     +40%）、進度歸零時每場撐住一次不瞬間斷線（回到 12%）。
   - 星光：寶箱怪權重與雜物上鉤率 +35%（×1.35）、拉桿起始
     進度 +15%（跟星光粉塵餌的 +25% 相加）。
   - 電磁：大型魚（前老闆電鰻/跨部門鯨魚/準時下班鯊/年終
     獎金龍蝦）權重 ×3（「大幅提升」先定 3 倍）；拉扯中每
     2.2~4.5 秒隨機電磁麻痺魚 0.8 秒，麻痺期間/結束時沒跟上
     綠區，綠條抖動約 2 秒（高風險高回報）。
   - 木刻：基礎標準；裝備它在火山溫泉（volcano_onsen）拋竿
     會被擋下提示燒焦（見 bobberBurnWarning / doCast），
     森林小溪不會觸發。 */
var BOBBERS = [
  { id: 'bobber_wooden_starter', name: '初心者木刻浮標', tier: 1, isBobber: true,
    area: '森林小溪', areaKey: 'forest_stream', fpsScale: 0.65,
    effect: '基礎吃水穩定，標準水波提示。進入火山溫泉高溫水域會燒焦損壞，需升級耐熱浮標。',
    shortEffect: '基礎穩定・標準水波',
    source: '取得：初始免費贈送（碎木片也可製作）',
    recipe: { mat_wood_chip: 1 },
    recipeText: '配方：碎木片 ×1（森林史萊姆掉落）',
    pal: { o: '#5e2f16', b: '#c0392b', d: '#8a2a20', l: '#fff6e8', f: '#ffd23e' },
    map: [
      '......ff......',
      '.....ffff.....',
      '....oooooo....',
      '...obbbbbbo...',
      '..obbbbbbbbo..',
      '..ollllllllo..',
      '...olllllo....',
      '....oooooo....'
    ],
    sheet: 'assets/bobber_wooden_starter.png', sheetCols: 4, sheetCell: 64,
    sheetCrop: [0, 0, 64, 64], sheetFrameMs: 192, keyColor: '#FF00FF' },
  { id: 'bobber_glow_timeclock', name: '加班發光打卡浮標', tier: 2, isBobber: true,
    area: '村莊湖邊', areaKey: 'village_lake', fpsScale: 0.65,
    effect: '自帶暖橘微光，咬鉤預警 +0.5 秒；工時系魚種（如加班鯉魚）咬鉤率 +25%，勾住後魚停頓 1 秒才開始游。',
    shortEffect: '預警 +0.5s・工時魚 +25%',
    source: '取得：加班怨靈史萊姆／加班魚怪掉落「發光打卡發條」製作',
    recipe: { mat_glow_clockwork: 1 },
    recipeText: '配方：發光打卡發條 ×1（加班怨靈史萊姆／加班魚怪掉落）',
    pal: { o: '#2c3e4c', b: '#3d5a73', d: '#24384a', l: '#ffb84d', f: '#ffd23e' },
    map: [
      '......ff......',
      '....oooooo....',
      '...obbbbbbo...',
      '..obbllllbbo..',
      '..obllffllbo..',
      '..obbllllbbo..',
      '...obbbbbbo...',
      '....oooooo....'
    ],
    sheet: 'assets/bobber_glow_timeclock.png', sheetCols: 4, sheetCell: 64,
    sheetCrop: [0, 0, 64, 64], sheetFrameMs: 192, keyColor: '#FF00FF' },
  { id: 'bobber_pearl_straw', name: '軟Q珍珠吸管浮標', tier: 2, isBobber: true,
    area: '村莊湖邊', areaKey: 'village_lake', fpsScale: 0.65,
    effect: '減震緩衝：魚在綠區內時游速與突然暴衝速度降低 30%，專克易彈開的敏感魚種。',
    shortEffect: '綠區內暴衝 -30%',
    source: '取得：史萊姆大廚／水邊軟體怪掉落「柔韌膠質／珍珠粉圓殘留物」製作',
    recipe: { mat_soft_gel: 1, mat_pearl_residue: 1 },
    recipeText: '配方：柔韌膠質 ×1＋珍珠粉圓殘留物 ×1（史萊姆大廚／水邊軟體怪掉落）',
    pal: { o: '#6e4a5e', b: '#e8b8d0', d: '#c98aa8', l: '#fff0f6', f: '#3a2430' },
    map: [
      '.......ll.....',
      '......ll......',
      '....oooooo....',
      '...obbbbbbo...',
      '..obllllllbo..',
      '..oblffflbo...',
      '...obbbbbbo...',
      '....oooooo....'
    ],
    sheet: 'assets/bobber_pearl_straw.png', sheetCols: 4, sheetCell: 64,
    sheetCrop: [0, 0, 64, 64], sheetFrameMs: 192, keyColor: '#FF00FF' },
  { id: 'bobber_magma_steel', name: '熔岩耐熱精鋼浮標', tier: 3, isBobber: true,
    area: '火山溫泉', areaKey: 'volcano_onsen', fpsScale: 0.65,
    effect: '免疫火山溫泉／高溫酸性水域燒焦，張力條耐受度 +40%（進度掉落變慢），極限拉扯不瞬間斷線（每場撐住一次）。',
    shortEffect: '耐熱・張力 +40%',
    source: '取得：熔岩硬殼怪／火元素掉落「耐熱精鋼殼／熔岩核心」製作',
    recipe: { mat_heat_shell: 1, mat_magma_core: 1 },
    recipeText: '配方：耐熱精鋼殼 ×1＋熔岩核心 ×1（熔岩硬殼怪／火元素掉落）',
    pal: { o: '#3a2a10', b: '#5c4a36', d: '#40301e', l: '#ff9a3e', f: '#ffd23e' },
    map: [
      '......ff......',
      '.....ffff.....',
      '....oooooo....',
      '...obbbbbbo...',
      '..obbllllbbo..',
      '..obllffllbo..',
      '...obbbbbbo...',
      '....oooooo....'
    ],
    sheet: 'assets/bobber_magma_steel.png', sheetCols: 4, sheetCell: 64,
    sheetCrop: [0, 0, 64, 64], sheetFrameMs: 192, keyColor: '#FF00FF' },
  { id: 'bobber_starlight_crystal', name: '星光幸運結晶浮標', tier: 3, isBobber: true,
    area: '火山溫泉', areaKey: 'volcano_onsen', fpsScale: 0.75,
    effect: '寶箱怪、瓶中信、奇珍雜物上鉤率 +35%；進入拉鋸時起始進度自帶 +15% 優勢。',
    shortEffect: '寶箱雜物 +35%・起始 +15%',
    source: '取得：寶箱怪寄居蟹寶箱掉落「星光碎片結晶」製作',
    recipe: { mat_starlight_crystal: 1 },
    recipeText: '配方：星光碎片結晶 ×1（寶箱怪寄居蟹寶箱掉落）',
    pal: { o: '#2c5a6e', b: '#7fd4e8', d: '#4a9ec4', l: '#e2f6fc', f: '#ffd23e' },
    map: [
      '.......f......',
      '......flf.....',
      '.....blllb....',
      '....bllfllb...',
      '.....blllb....',
      '......blb.....',
      '.......b......'
    ],
    sheet: 'assets/bobber_starlight_crystal.png', sheetCols: 4, sheetCell: 64,
    sheetCrop: [0, 0, 64, 64], sheetFrameMs: 167, keyColor: '#FF00FF' },
  { id: 'bobber_electric_magnet', name: '帶電廢鐵磁力浮標', tier: 3, isBobber: true,
    area: '廢鐵區', areaKey: 'scrap_zone', fpsScale: 0.9,
    effect: '大型魚種（如前老闆電鰻）咬鉤率大幅提升（權重 ×3）；拉扯中隨機電磁麻痺魚 0.8 秒，沒跟上綠區則綠條抖動變大（高風險高回報）。',
    shortEffect: '大物 ×3・電磁麻痺',
    source: '取得：廢鐵機械蟹／帶電變異怪掉落「電磁線圈／廢鐵電容」製作',
    recipe: { mat_em_coil: 1, mat_scrap_capacitor: 1 },
    recipeText: '配方：電磁線圈 ×1＋廢鐵電容 ×1（廢鐵機械蟹／帶電變異怪掉落）',
    pal: { o: '#1c242e', b: '#3d4c5c', d: '#28323e', l: '#c0392b', f: '#4ce8f2' },
    map: [
      '......ff......',
      '.....f..f.....',
      '....oooooo....',
      '...obbbbbbo...',
      '..obbllllbbo..',
      '..obllffllbo..',
      '...obbbbbbo...',
      '....oooooo....'
    ],
    sheet: 'assets/bobber_electric_magnet.png', sheetCols: 4, sheetCell: 64,
    sheetCrop: [0, 0, 64, 64], sheetFrameMs: 139, keyColor: '#FF00FF' }
];
function bobberById(id) {
  for (var i = 0; i < BOBBERS.length; i++) if (BOBBERS[i].id === id) return BOBBERS[i];
  return BOBBERS[0];
}
/* 浮標效果的魚種分類：工時系（打卡與工時系）/ 大型魚 */
var WORKTIME_FISH = { carp: 1, shark: 1, angler: 1, seahorse: 1 };
var LARGE_FISH = { exbossEel: 1, whale: 1, shark: 1, lobster: 1 };

var MATERIALS = [
  { id: 'mat_fiber', name: '強化纖維', isMaterial: true,
    source: '來源：寶箱怪寄居蟹的寶箱（40%）',
    pal: { o: '#123a3a', b: '#2e8a8a', d: '#1c5c5c', l: '#7fe8e0', f: '#eafcff' },
    map: [
      '...l....l....l..',
      '..lbb..lbb..lbb.',
      '.lbbbbbbbbbbbbb.',
      'lbbddbbddbbddbbl',
      '.lbbbbbbbbbbbbb.',
      '..lbb..lbb..lbb.',
      '...l....l....l..'
    ],
    sheet: 'assets/mat_reinforced_fiber.png', sheetCols: 4, sheetCell: 64,
    sheetCrop: [0, 0, 64, 64], sheetFrameMs: 192, fpsScale: 0.65,
    keyColor: '#FF00FF' },
  { id: 'mat_crab_shell', name: '蟹殼素材', isMaterial: true,
    source: '來源：寶箱怪寄居蟹死亡必掉',
    pal: { o: '#6e2a10', b: '#e86a2e', d: '#b94a1c', l: '#ffb37a', f: '#fff0e0' },
    map: [
      '.oo..........oo.',
      'obbo..oooo..obbo',
      '.obboobbbboobbo.',
      '..obbbbbbbbbbbo.',
      '..oblbbddbblbbo.',
      '...obbbbbbbbbo..',
      '....ooooooooo...'
    ],
    sheet: 'assets/mat_crab_shell.png', sheetCols: 4, sheetCell: 64,
    sheetCrop: [0, 0, 64, 64], sheetFrameMs: 192, fpsScale: 0.65,
    keyColor: '#00FF00' },
  { id: 'mat_heat_ore', name: '耐高溫礦石', isMaterial: true,
    source: '來源：寶箱怪寄居蟹的寶箱（15%）',
    pal: { o: '#241a1a', b: '#4c3a36', d: '#332624', l: '#ff9a3e', f: '#ffd23e' },
    map: [
      '.....oooo.......',
      '...oobbbboo.....',
      '..obbblbbdbbo...',
      '.obbdblfblbbbo..',
      '.obbbbbllbbbbo..',
      '..oddbbbdbbdo...',
      '...ooooooooo....'
    ],
    sheet: 'assets/mat_heatproof_ore.png', sheetCols: 4, sheetCell: 64,
    sheetCrop: [0, 0, 64, 64], sheetFrameMs: 192, fpsScale: 0.65,
    keyColor: '#FF00FF' },
  { id: 'mat_wood_chip', name: '碎木片', isMaterial: true, isBobberMat: true,
    source: '來源：森林史萊姆掉落（初心者木刻浮標配方）',
    pal: { o: '#5e3d1c', b: '#c9973f', d: '#9a6c28', l: '#eed9a8' },
    map: [
      '....oooooo....',
      '..oobbbbbboo..',
      '.obllbbbbddbo.',
      '..oobbbbbboo..',
      '....oooooo....'
    ] },
  { id: 'mat_glow_clockwork', name: '發光打卡發條', isMaterial: true, isBobberMat: true,
    source: '來源：加班怨靈史萊姆／加班魚怪掉落（加班發光打卡浮標配方）',
    pal: { o: '#2c3e4c', b: '#ffb84d', d: '#e08a2e', l: '#ffe3b3', f: '#ffd23e' },
    map: [
      '.....ffff.....',
      '...ffoooo ff..',
      '..fobllllbof..',
      '..obllffllbo..',
      '..fobllllbof..',
      '...ffoooo ff..',
      '.....ffff.....'
    ] },
  { id: 'mat_soft_gel', name: '柔韌膠質', isMaterial: true, isBobberMat: true,
    source: '來源：史萊姆大廚／水邊軟體怪掉落（軟Q珍珠吸管浮標配方）',
    pal: { o: '#6e4a5e', b: '#e8b8d0', d: '#c98aa8', l: '#fff0f6' },
    map: [
      '....oooooo....',
      '..oobbbbbboo..',
      '.obllbbbbddbo.',
      '.obbbbbbbbbbo.',
      '..oobbbbbboo..',
      '....oooooo....'
    ] },
  { id: 'mat_pearl_residue', name: '珍珠粉圓殘留物', isMaterial: true, isBobberMat: true,
    source: '來源：史萊姆大廚／水邊軟體怪掉落（軟Q珍珠吸管浮標配方）',
    pal: { o: '#1c1016', b: '#3a2430', d: '#26161e', l: '#f2e2bc' },
    map: [
      '...oo....oo...',
      '..obbo..obbo..',
      '..oblo..oblo..',
      '...oo....oo...',
      '.....oooo.....',
      '....obllbo....',
      '.....oooo.....'
    ] },
  { id: 'mat_heat_shell', name: '耐熱精鋼殼', isMaterial: true, isBobberMat: true,
    source: '來源：熔岩硬殼怪／火元素掉落（熔岩耐熱精鋼浮標配方）',
    pal: { o: '#3a2a10', b: '#8a7a5c', d: '#5c4a36', l: '#ff9a3e' },
    map: [
      '....oooooo....',
      '..oobbbbbboo..',
      '.obbllllllbbo.',
      '.obbbbbbbbbbo.',
      '..oobbbbbboo..',
      '....oooooo....'
    ] },
  { id: 'mat_magma_core', name: '熔岩核心', isMaterial: true, isBobberMat: true,
    source: '來源：熔岩硬殼怪／火元素掉落（熔岩耐熱精鋼浮標配方）',
    pal: { o: '#6e2a10', b: '#e86a2e', d: '#b94a1c', l: '#ffd23e' },
    map: [
      '......oo......',
      '.....obbo.....',
      '....obllbo....',
      '...obllllbo...',
      '....obllbo....',
      '.....obbo.....',
      '......oo......'
    ] },
  { id: 'mat_starlight_crystal', name: '星光碎片結晶', isMaterial: true, isBobberMat: true,
    source: '來源：寶箱怪寄居蟹寶箱掉落（星光幸運結晶浮標配方）',
    pal: { o: '#2c5a6e', b: '#7fd4e8', d: '#4a9ec4', l: '#e2f6fc', f: '#ffd23e' },
    map: [
      '.......f......',
      '......flf.....',
      '.....blllb....',
      '....bllfllb...',
      '.....blllb....',
      '......blb.....',
      '.......b......'
    ] },
  { id: 'mat_em_coil', name: '電磁線圈', isMaterial: true, isBobberMat: true,
    source: '來源：廢鐵機械蟹／帶電變異怪掉落（帶電廢鐵磁力浮標配方）',
    pal: { o: '#1c242e', b: '#b97a3e', d: '#8a5a2b', l: '#4ce8f2' },
    map: [
      '..oo..oo..oo..',
      '.obboobboobbo.',
      '.oblooblooblo.',
      '..oo..oo..oo..'
    ] },
  { id: 'mat_scrap_capacitor', name: '廢鐵電容', isMaterial: true, isBobberMat: true,
    source: '來源：廢鐵機械蟹／帶電變異怪掉落（帶電廢鐵磁力浮標配方）',
    pal: { o: '#1c242e', b: '#3d4c5c', d: '#28323e', l: '#4ce8f2', f: '#c0392b' },
    map: [
      '....oooooo....',
      '...obbbbbbo...',
      '...obllllbo...',
      '...obffffbo...',
      '...obbbbbbo...',
      '....o....o....'
    ] },
  { id: 'mat_star_essence', name: '星光精華', isMaterial: true,
    source: '來源：寶箱怪寄居蟹的寶箱（10%）',
    pal: { o: '#6e4a08', b: '#f2c14e', d: '#c9973f', l: '#fff3c4', f: '#ffffff' },
    map: [
      '.......f........',
      '......flf.......',
      '...f..lll..f....',
      '....olbbblo.....',
      '...oblllllbo....',
      '...oblfllfbo....',
      '....obbbbbo.....',
      '.....ooooo......'
    ],
    sheet: 'assets/mat_starlight_essence.png', sheetCols: 4, sheetCell: 64,
    sheetCrop: [0, 0, 64, 64], sheetFrameMs: 167, fpsScale: 0.75,
    keyColor: '#FF00FF' }
];
function materialById(id) {
  for (var i = 0; i < MATERIALS.length; i++) if (MATERIALS[i].id === id) return MATERIALS[i];
  return MATERIALS[0];
}
/* 升級配方：Lv.1→2 強化纖維 x3＋蟹殼素材 x2；
   Lv.2→3 耐高溫礦石 x3＋星光精華 x2 */
var ROD_UPGRADES = {
  1: { mat_fiber: 3, mat_crab_shell: 2 },
  2: { mat_heat_ore: 3, mat_star_essence: 2 }
};
