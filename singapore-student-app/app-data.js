window.APP_DATA = {
  tripTitle: "新加坡學生參訪 App",
  subtitle: "純靜態、手機優先、可離線使用",
  timezoneTaiwan: "Asia/Taipei",
  timezoneSingapore: "Asia/Singapore",
  gather: {
    title: "桃園國際機場集合",
    datetime: "2026-07-26T05:30:00+08:00",
    place: "桃園國際機場第二航廈",
    note: "請攜帶護照、學生證、行李與個人藥品，建議提早抵達。"
  },
  days: [
    {
      day: 1,
      date: "2026-07-26",
      label: "第 1 天｜7/26",
      routeImage: "assets/maps/day1-route-placeholder.svg",
      items: [
        { time: "05:30", title: "桃園國際機場集合", note: "確認證件與行李，完成報到。", mapQuery: "Taoyuan International Airport Terminal 2" },
        { time: "07:55-12:35", title: "星宇航空 JX771 桃園飛新加坡", note: "航班時間以航空公司公告為準。", mapQuery: "Taoyuan International Airport Terminal 2" },
        { time: "12:35-13:30", title: "抵達樟宜機場、入境", note: "集合後前往市區住宿點。", mapQuery: "Changi Airport Terminal 2 Singapore" },
        { time: "13:30-14:00", title: "前往 Burlington Square Check-in", note: "確認房卡與晚間集合時間。", mapQuery: "Burlington Square Singapore" },
        { time: "14:10-15:00", title: "Albert Centre Market & Food Centre 午餐", note: "熟悉新加坡熟食中心用餐方式。", mapQuery: "Albert Centre Market & Food Centre Singapore" },
        { time: "15:10-16:20", title: "Little India 文化觀察", note: "街區觀察與小組紀錄。", mapQuery: "Little India Singapore" },
        { time: "16:30-17:20", title: "Merlion Park", note: "城市地標與濱海區觀察。", mapQuery: "Merlion Park Singapore" },
        { time: "17:30-18:20", title: "Chinatown 牛車水", note: "多元族群街區觀察。", mapQuery: "Chinatown Singapore" },
        { time: "19:00-21:00", title: "Drama Box 交流活動", note: "劇場與社會議題交流。", mapQuery: "Drama Box Singapore" },
        { time: "21:10-22:00", title: "Maxwell Food Centre 晚餐", note: "晚餐後返回住宿點。", mapQuery: "Maxwell Food Centre Singapore" }
      ]
    },
    {
      day: 2,
      date: "2026-07-27",
      label: "第 2 天｜7/27",
      routeImage: "assets/maps/day2-route-placeholder.svg",
      items: [
        { time: "08:00-08:45", title: "Lau Pa Sat 早餐", note: "請留意集合時間。", mapQuery: "Lau Pa Sat Singapore" },
        { time: "09:00-16:00", title: "Singapore Chinese Cultural Centre 參訪", note: "文化中心課程、導覽與討論。", mapQuery: "Singapore Chinese Cultural Centre" },
        { time: "16:30-17:30", title: "Ubi Road 1 Props Factory", note: "道具工廠參訪與製作流程觀察。", mapQuery: "3015 Ubi Road 1 Singapore" },
        { time: "18:00-19:30", title: "San Laksa Steamboat 晚餐", note: "小組用餐。", mapQuery: "San Laksa Steamboat Singapore" },
        { time: "20:00-21:00", title: "Marina Bay Sands 參觀", note: "濱海灣夜間城市觀察。", mapQuery: "The Shoppes at Marina Bay Sands Singapore" },
        { time: "21:20-22:10", title: "City Square Mall / FairPrice 採買", note: "補充飲水與個人用品。", mapQuery: "FairPrice City Square Mall Singapore" }
      ]
    },
    {
      day: 3,
      date: "2026-07-28",
      label: "第 3 天｜7/28",
      routeImage: "assets/maps/day3-route-placeholder.svg",
      items: [
        { time: "09:00-16:00", title: "NAFA 參訪", note: "藝術教育課程與校園參訪。", mapQuery: "NAFA 80 Bencoolen Street Singapore" },
        { time: "16:20-17:20", title: "Haji Lane 街區觀察", note: "觀察城市創意街區與店家風格。", mapQuery: "Haji Lane Singapore" },
        { time: "17:30-18:30", title: "Founder Bak Kut Teh 晚餐", note: "新加坡在地飲食體驗。", mapQuery: "Founder Bak Kut Teh Singapore" },
        { time: "19:00-20:00", title: "Esplanade Theatres on the Bay", note: "表演藝術場館觀察。", mapQuery: "Esplanade Theatres on the Bay Singapore" },
        { time: "20:15-21:30", title: "Clarke Quay", note: "河岸夜間街區觀察。", mapQuery: "Clarke Quay Singapore" }
      ]
    },
    {
      day: 4,
      date: "2026-07-29",
      label: "第 4 天｜7/29",
      routeImage: "assets/maps/day4-route-placeholder.svg",
      items: [
        { time: "07:30-08:00", title: "退房與行李整理", note: "確認房間與個人物品。", mapQuery: "Burlington Square Singapore" },
        { time: "08:00-08:45", title: "Ya Kun Kaya Toast 早餐", note: "早餐後準時集合。", mapQuery: "Ya Kun Kaya Toast Singapore" },
        { time: "09:00-10:00", title: "Victoria Theatre & Concert Hall", note: "歷史建築與藝文場館觀察。", mapQuery: "Victoria Theatre and Concert Hall Singapore" },
        { time: "10:00-10:20", title: "返回住宿點取行李", note: "準備前往機場。", mapQuery: "Burlington Square Singapore" },
        { time: "10:30-11:30", title: "前往樟宜機場", note: "建議搭乘 Downtown Line 或依領隊指示移動。", mapQuery: "Changi Airport Terminal 2 Singapore" },
        { time: "11:30-13:30", title: "樟宜機場午餐與出境", note: "完成登機手續與安檢。", mapQuery: "Changi Airport Terminal 2 Singapore" },
        { time: "14:10-18:50", title: "星宇航空 JX772 新加坡飛桃園", note: "航班時間以航空公司公告為準。", mapQuery: "Changi Airport Terminal 2 Singapore" },
        { time: "約 19:45", title: "抵達桃園國際機場", note: "入境後確認接送與返家方式。", mapQuery: "Taoyuan International Airport Terminal 2" }
      ]
    }
  ],
  emergency: [
    { title: "新加坡緊急電話", lines: ["警察：999", "救護車 / 消防：995", "非緊急救護：1777"], phone: "999" },
    { title: "駐新加坡台北代表處", lines: ["Taipei Representative Office in Singapore", "60 Alexandra Road, #23-00 mTower, Singapore 119963", "總機：+65 6500 0100", "急難救助：+65 9638 9436"], phone: "+6565000100", mapQuery: "60 Alexandra Road mTower Singapore" },
    { title: "Raffles Hospital", lines: ["585 North Bridge Road, Singapore 188770", "電話：+65 6311 1111", "鄰近 Bugis，可處理一般急診。"], phone: "+6563111111", mapQuery: "Raffles Hospital Singapore" },
    { title: "Singapore General Hospital, SGH", lines: ["Outram Road, Singapore 169608", "電話：+65 6222 3322", "大型綜合醫院。"], phone: "+6562223322", mapQuery: "Singapore General Hospital" },
    { title: "KK Women's and Children's Hospital, KKH", lines: ["100 Bukit Timah Road, Singapore 229899", "電話：+65 6225 5554", "婦幼醫院，學生如有相關狀況可參考。"], phone: "+6562255554", mapQuery: "KK Women's and Children's Hospital Singapore" },
    { title: "Tan Tock Seng Hospital, TTSH", lines: ["11 Jalan Tan Tock Seng, Singapore 308433", "電話：+65 6256 6011", "大型綜合醫院。"], phone: "+6562566011", mapQuery: "Tan Tock Seng Hospital" }
  ],
  expenseCategories: ["餐飲", "交通", "門票", "購物", "其他"]
};
