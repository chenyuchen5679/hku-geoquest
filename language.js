'use strict';
const locales=['zh-Hans','zh-Hant','en'];
const prefKey='geoquest.language';
let lang='zh-Hans';
try{
  const pref=localStorage.getItem(prefKey);
  if(locales.includes(pref))lang=pref;
  else if(/^zh-(Hant|TW|HK|MO)/i.test(navigator.language))lang='zh-Hant';
  else if(!/^zh/i.test(navigator.language))lang='en';
}catch{}
const ui={
  '分':'pts','选择模式':'Choose mode','选模式':'Home','地点图鉴':'Atlas','玩法说明':'How to play','排行榜':'Leaderboard','我的账号':'My account','语言偏好':'Language',
  '香港大学　/　本部 · 百周年校园':'HKU　/　Main & Centennial Campuses','今天，':'Where to','去哪儿':'explore ','探索？':'today?',
  '从一张照片、一顿饭，认识港大。':'Get to know HKU, one photo or dish at a time.',
  '校园图寻':'Campus Quest','美食图寻':'Food Quest','3D 漫游':'3D Walk','正在开发中':'In development','看实景，在地图上找地标':'Pin the landmark','看菜品，猜校园餐厅':'Find the eatery',
  '打开校方照片 ↗':'Open HKU photos ↗','在新标签查看，回来后在地图上选点。':'View the photos, then return to drop your pin.',
  '放大实景':'Zoom in on photo','缩小实景':'Zoom out of photo','查看完整照片':'Full photo','照片来源与许可':'Photo credit','地图猜测':'Your guess',
  '地图图例':'Map key','接驳天桥':'Footbridge','车道':'Road','大学街上下层连接对照':'Deck connections','大学街怎样换层？':'University Street decks',
  '从西往东 · 同一行相通':'West to east · Each row connects','大学街各处的楼层':'Corresponding floors','步行层':'Deck','总馆旁升降机':'Library lift','上层':'Upper','下层':'Lower',
  '港大站 A2 天桥接上层。去中山广场，可在总馆旧翼与许爱周科学馆之间搭升降机到 G 层。':'The A2 bridge connects to the upper deck. For Sun Yat-sen Place, take the lift between the Old Wing and Hui Oi Chow to G.',
  '你的猜测':'Your pin','地标位置':'Correct location','关闭':'Close','放大地图':'Zoom in','缩小地图':'Zoom out','重置地图':'Reset map','展开地图':'Expand map','收起地图':'Collapse map',
  '大学街详图':'Street detail','全校地图':'Full map','校园地图，方向键移动标记，加减键缩放':'Campus map. Arrow keys move the pin. Plus and minus zoom.',
  '大学街':'University St','百周年校园':'Centennial Campus','本部校园':'Main Campus','大学道':'University Dr','薄扶林道':'Pok Fu Lam Rd','般咸道':'Bonham Rd','东闸':'East Gate','百周年闸':'Centennial Gate','西闸':'West Gate','仲贤路':'Chong Yuen Rd','中山广场':'Sun Yat-sen Pl','荷花池':'Lily Pond','月明泉':'CYM Fountain',
  '黄克竞楼':'Haking Wong','图书馆总馆':'Main Library','赛马会教学楼':'Jockey Club Tower','周亦卿楼':'Chow Yei Ching','综合大楼':'Composite','嘉道理楼':'Kadoorie','许爱周科学馆':'Hui Oi Chow','总馆旧翼':'Old Wing','本部大楼':'Main Building','逸夫教学楼':'Shaw Tower','郑裕彤教学楼':'Cheng Yu Tung','智华馆':'Chi Wah','冯平山楼':'Fung Ping Shan','明华综合大楼':'Meng Wah','仪礼堂':'Eliot Hall','钮鲁诗楼':'Knowles','梁銶琚楼':'K.K. Leung','研究生堂':'Graduate House','孔庆荧楼':'Hung Hing Ying','梅堂':'May Hall','李国贤堂':'Simon K.Y. Lee','包兆龙楼':'Pao Siu Loong','徐展堂楼':'T.T. Tsui','邵逸夫楼':'Run Run Shaw','黄丽松讲堂':'Rayson Huang','邵仁枚楼':'Runme Shaw','厉树雄科学馆':'J.H. Lee','方树泉文娱中心':'Fong Shu Chuen','太古堂':'Swire Hall','邓志昂楼':'Tang Chi Ngong','柏立基学院':'Robert Black','校长寓所':'University Lodge','访客中心':'Visitor Centre','百周年花园':'Centennial Garden','任白楼':'Yam Pak','陆佑堂':'Loke Yew Hall','黄克竞平台':'HW Podium','赛马会楼':'Jockey Club Bldg','小花园':'Little Garden','太古桥':'Swire Bridge','庄月明物理楼':'CYM Physics','庄月明文娱中心':'CYM Amenities','庄月明化学楼':'CYM Chemistry',
  '餐厅':'Restaurants','咖啡饮品':'Cafés & drinks','轻食':'Snacks','自助':'Vending','限定':'Members only'
};
function hant(s){
  return s.replace(/[\u3400-\u9fff]/g,c=>traditional[c]||c)
    .replaceAll('臺臺果腹','台台果腹').replaceAll('裡程','里程').replaceAll('公裡','公里')
    .replaceAll('隻有','只有').replaceAll('隻顯示','只顯示').replaceAll('賬號','帳號')
    .replaceAll('默認','預設').replaceAll('登錄','登入').replaceAll('註銷','登出').replaceAll('視頻','影片')
    .replaceAll('漫游','漫遊').replaceAll('圖鑒','圖鑑').replaceAll('游戲','遊戲').replaceAll('注冊','註冊').replaceAll('里','裏').replaceAll('公裏','公里').replaceAll('裏程','里程').replaceAll('在線','線上').replaceAll('後臺','後台').replaceAll('髮現','發現');
}
function L(zh,en){return lang==='en'?en:lang==='zh-Hant'?hant(zh):zh}
function T(zh){return L(zh,ui[zh]||zh)}
const nameOf=p=>L(p.name,p.menu?diningEn[p.id][0]:p.en);
const subOf=p=>L(p.en,p.menu?diningEn[p.id][1]:p.abbr||'');
const dishOf=p=>L(p.dish.split(' · ')[0],diningEn[p.id][2]);
const hintOf=p=>L(p.hint,p.menu?diningEn[p.id][3]:campusEn[p.id][0]);
const tipOf=p=>L(p.tip,p.menu?diningEn[p.id][4]:campusEn[p.id][1]);
const staticLabels=[];
function bindLabels(el){
  if(el.nodeType===3){
    const original=el.nodeValue.trim();
    if(ui[original])staticLabels.push(()=>el.nodeValue=T(original));
  }else if(el.nodeType===1&&!el.matches('script,svg,option')){
    for(const a of ['title','aria-label']){
      const source=el.getAttribute(a);
      if(ui[source])staticLabels.push(()=>el.setAttribute(a,T(source)));
    }
    el.childNodes.forEach(bindLabels);
  }
}
function translate(){
  document.documentElement.lang=lang;
  document.querySelector('#language').value=lang;
  staticLabels.forEach(f=>f());
}
const campusEn={
  "main": [
    "Look for a clock tower north of the library.",
    "A bridge links LG1 of the library extension to 3/F of Main Building. Loke Yew Hall is on 1/F."
  ],
  "a2": [
    "Look for a covered crossing to the upper deck.",
    "Follow the A1/A2 signs in the station. Take the lift and look for the footbridge to University Street."
  ],
  "chi-wah": [
    "These study spaces are on Centennial Campus.",
    "Walk across from C1 and look for Chi Wah on the central podium between the long teaching blocks."
  ],
  "steps": [
    "The stairs run up from the plaza between two academic buildings.",
    "Head down to Sun Yat-sen Place. The library is to the west and Knowles Building to the east."
  ],
  "eliot": [
    "One of two historic halls near the fountain.",
    "Eliot Hall lies just north of May Hall on the hillside, east of Meng Wah Complex."
  ],
  "c1": [
    "This station exit faces Centennial Campus.",
    "Cross the footbridge to Centennial Gate. The Visitor Centre is close to the campus end."
  ],
  "library": [
    "This entrance faces a large plaza.",
    "Look west from Sun Yat-sen Place. The new wing is closer to Main Building than the old wing."
  ],
  "knowles": [
    "The library is across the plaza from this building.",
    "KB on your timetable means Knowles Building. Walk east across Sun Yat-sen Place from the library."
  ],
  "museum": [
    "This red-brick building is near East Gate.",
    "The museum spans Fung Ping Shan and T.T. Tsui buildings. Fung Ping Shan is the one closer to East Gate."
  ],
  "grand-hall": [
    "This auditorium is part of the central podium.",
    "Look for the Lee Shau Kee Lecture Centre on Centennial Campus. Check the LG level signs."
  ],
  "haking": [
    "This building connects the two levels of University Street.",
    "Use 5/F for the upper deck or 4/F for the lower one. G/F leads down to Pok Fu Lam Road."
  ],
  "hung": [
    "Look across from the front of Main Building.",
    "The dome and columns face Main Building. Bonham Road runs behind the building."
  ],
  "jockey": [
    "Look for a teaching tower at the western end of University Street.",
    "G/F meets the upper deck of University Street. Look for the lecture centre on the lower level."
  ],
  "physics": [
    "The science buildings are at the eastern end of campus.",
    "Head east from Knowles Building. The physics block is north of the chemistry block."
  ],
  "heritage": [
    "A historic building near Centennial Gate.",
    "Look for the stone walls beside Run Run Shaw Tower, east of the Visitor Centre."
  ],
  "chow": [
    "Look along the western stretch of University Street.",
    "Going west from Haking Wong, pass the Composite Building. Chow Yei Ching comes before the Jockey Club Tower."
  ],
  "hui": [
    "A walkway separates this building from the library.",
    "Find the lift by the old library wing. Head east for the steps or west for University Street."
  ],
  "lee-science": [
    "The commemorative plaque is in a science building on the slope.",
    "JL is between Graduate House and the Hui Oi Chow Science Building. Look here for the Stephen Hui Geological Museum."
  ],
  "leung": [
    "A tall block close to the bridge to Swire.",
    "Go east from Sun Yat-sen Place past Knowles Building to reach KK."
  ],
  "lily": [
    "A small body of water east of the steps.",
    "The pond is south of Knowles Building and north of Rayson Huang Theatre."
  ],
  "may": [
    "The more uphill of two historic red-brick halls.",
    "May Hall lies south of Eliot Hall. The fountain is closer to Eliot."
  ],
  "rayson": [
    "The theatre sits between two similarly named buildings.",
    "From west to east the blocks are Run Run Shaw Building, Rayson Huang Theatre and Runme Shaw Building."
  ],
  "runme": [
    "The eastern neighbour of a lecture theatre.",
    "RM is east of Rayson Huang Theatre. RR is to the west, and Run Run Shaw Tower is on Centennial Campus."
  ],
  "run-run": [
    "This building sits above Sun Yat-sen Steps.",
    "RR is on Main Campus. Run Run Shaw Tower is a different building on Centennial Campus."
  ],
  "fong": [
    "Look for an amenities centre near a hall of residence.",
    "Find the Swire complex near Bonham Road. The food outlets are on different levels of the amenities centre."
  ],
  "swire": [
    "A tall red-brick hall near a much smaller historic building.",
    "The hall is northeast of K.K. Leung, near Tang Chi Ngong Building. Stay in public areas."
  ],
  "tsui": [
    "Part of a museum near East Gate.",
    "The museum spans two buildings. T.T. Tsui is closer to Swire, to the east of Fung Ping Shan."
  ],
  "tang": [
    "Look for the historic steps near the Swire complex.",
    "The entrance is east of Swire Hall and north of the physics building."
  ],
  "kadoorie": [
    "An elongated building near West Gate.",
    "Look east from the A2 footbridge. This block stands between the bridge and the library."
  ],
  "cym": [
    "An amenities centre with space for performances and meals.",
    "Look south of K.K. Leung Building. Check the floor signs for the theatre, canteen and café."
  ],
  "meng": [
    "A complex just uphill from an amenities centre.",
    "Find MW southwest of the fountain. Use it as a landmark for the paths to Eliot and May halls."
  ],
  "chemistry": [
    "Look for a red sign inside a science building.",
    "The chemistry building is on the fountain side of the two science blocks. Physics is closer to Bonham Road."
  ],
  "yam": [
    "A low building across the curve in Pok Fu Lam Road.",
    "Look north of Chow Yei Ching, across the road from Centennial Campus. Use marked crossings."
  ],
  "visitor": [
    "A historic red-brick building near Centennial Gate.",
    "The former workers’ quarters house the Visitor Centre, west of Run Run Shaw Heritage House."
  ],
  "shaw-tower": [
    "The entrance is close to the gate near C1.",
    "This is the northern teaching block on Centennial Campus. The Jockey Club Tower is across the podium to the south."
  ],
  "lodge": [
    "A detached residence near the upper end of University Drive.",
    "Look east of Robert Black College on the map. This is a private residence."
  ],
  "garden": [
    "A grassy spot on the uphill side of Centennial Campus.",
    "Look behind the Jockey Club Tower, away from Pok Fu Lam Road."
  ],
  "podium": [
    "Courtyards and walkways link the teaching blocks.",
    "CPD rooms are on the central podium between Run Run Shaw Tower and the Jockey Club Tower. Check the level number."
  ],
  "cheng": [
    "A teaching tower near the western edge of campus.",
    "Go west from the central podium toward Little Garden. The Jockey Club Tower is to the east."
  ],
  "sun": [
    "Mark the open area between two large buildings.",
    "Happy Park is another name for this plaza. The steps are to the south and the library is to the west."
  ],
  "simon": [
    "Look for a hall of residence beside a building with several shops.",
    "The hall is between Haking Wong and Chow Yei Ching. The residential areas are private."
  ],
  "university-street": [
    "Find the walkway that leads to the A2 bridge.",
    "Look for Haking Wong Podium on University Street. The upper deck joins 5/F and the lower one joins 4/F."
  ],
  "west-gate": [
    "A stone wall on the Pok Fu Lam Road side.",
    "West Gate lies west of Main Building and north of Kadoorie. Follow the signs to University Street for Centennial Campus."
  ],
  "old-library": [
    "Find the side of the library by the top of the steps.",
    "Looking down the steps, the library is on the left. Its old wing faces Hui Oi Chow, while the extension is closer to Main Building."
  ],
  "album-su": [
    "This building has several ground-floor shops and a hall next door.",
    "Find COB on University Street between Chow Yei Ching and Haking Wong, next to Simon K.Y. Lee Hall."
  ],
  "album-psl": [
    "A small historic building facing Main Building.",
    "Of the two buildings on the south side of Bonham Road, Pao Siu Loong is west of Hung Hing Ying."
  ],
  "album-gh": [
    "The road bends around this group of buildings beside a lecture hall.",
    "Find Graduate House south of JL, by the bend in University Drive. Its residential Jockey Club Building is separate from the Jockey Club Tower."
  ],
  "album-rb": [
    "Look on the hillside above Meng Wah Complex.",
    "Follow upper University Drive southwest of May Hall. University Lodge is farther east."
  ]
};
const diningEn={
  "food-cym": [
    "CYM Canteen",
    "CYM Cultural Centre · 4/F",
    "Barbecue pork rice",
    "Look west of the fountain, near a theatre.",
    "Find the canteen on the fourth floor of the cultural centre. This photo was taken in 2023."
  ],
  "food-union": [
    "Union Restaurant",
    "Haking Wong Building · 4/F podium",
    "Roast duck",
    "This canteen is on the lower deck of University Street.",
    "Look for the fourth-floor podium beside the A2 bridge. The photo shows a stall in 2022."
  ],
  "food-tai": [
    "TAI TAI FOODTOPIA",
    "Composite Building · G/F · G02",
    "Bubble tea",
    "The shop shares a row with a coffee chain and a Korean restaurant.",
    "Look between the Korean outlet at G01 and Starbucks at G03 on the ground floor."
  ],
  "food-starbucks": [
    "Starbucks Coffee",
    "Composite Building · G/F · G03",
    "Iced coffee",
    "Look between the engineering buildings along University Street.",
    "Follow signs for COB, then look for shop G03 on the ground floor."
  ],
  "food-urban": [
    "Urban Coffee Roaster",
    "Main Library, Old Wing · G/F",
    "Croissant",
    "Look near bookshelves and study spaces.",
    "Go to the older side of the Main Library, facing Hui Oi Chow Science Building."
  ],
  "food-so": [
    "so330",
    "CYM Amenities Centre · 2/F",
    "Iced latte",
    "A performance venue and a canteen are in the same complex.",
    "The café is on 2/F. Go to 4/F for the canteen and Hong Kong Daily."
  ],
  "food-samgor": [
    "TamJai SamGor",
    "The Jockey Club Tower · G/F",
    "Rice noodles",
    "A takeaway counter is one level below.",
    "Find the ground floor of the tower on Centennial Campus where it meets upper University Street."
  ],
  "food-juying": [
    "JuYing Tai",
    "Fong Shu Chuen Amenities Centre · 2/F",
    "Malatang",
    "The halal outlet is a floor below.",
    "Head northeast from K.K. Leung toward Swire. The restaurant is on 2/F of the amenities centre."
  ],
  "food-asian": [
    "Asian Gourmet",
    "Run Run Shaw Tower · G/F",
    "Chicken rice",
    "A vegetarian restaurant is on the same floor.",
    "Find Run Run Shaw Tower at the north side of the central podium."
  ],
  "food-alfafa": [
    "alfafa bistro",
    "The Jockey Club Tower · LG/F",
    "Dessert",
    "One level below upper University Street.",
    "This is a takeaway point on LG/F. Check the current online ordering arrangements before visiting."
  ],
  "food-daily": [
    "Hong Kong Daily",
    "CYM Cultural Centre · 4/F",
    "Milk tea",
    "This café shares a floor with a canteen near the theatre.",
    "Look on 4/F of the cultural centre. The coffee shop on 2/F is a separate outlet."
  ],
  "food-subway": [
    "Subway",
    "Run Run Shaw Podium",
    "Baguette sandwich",
    "Another sandwich kiosk is nearby.",
    "Go to the podium above Sun Yat-sen Steps on Main Campus."
  ],
  "food-club": [
    "The Sandwich Club",
    "Run Run Shaw Podium",
    "Sandwich",
    "The kiosk is close to a lecture theatre and a sandwich chain.",
    "Use the top of Sun Yat-sen Steps as a landmark, then look for the kiosk on the podium."
  ],
  "food-kebab": [
    "27 Kebab House",
    "Fong Shu Chuen Amenities Centre · 1/F",
    "Kebab",
    "Look in the same complex as a student residence.",
    "The halal outlet is one floor below JuYing Tai, in the Swire complex."
  ],
  "food-oori": [
    "OORI HANSIK",
    "Composite Building · G/F · G01",
    "Fried chicken",
    "The neighbouring shop sells Taiwanese drinks.",
    "Look for G01 on the ground floor. TAI TAI and Starbucks are nearby."
  ],
  "food-nook": [
    "Vending Nook",
    "Composite Building · G/F · G05–G06",
    "Rice balls",
    "Several cafés and food outlets line this row of shops.",
    "Go to G05 and G06 on the ground floor. Products vary by machine."
  ],
  "food-bijas": [
    "BIJAS Vegetarian",
    "Run Run Shaw Tower · G/F",
    "Fresh juice",
    "This vegetarian outlet is near the Visitor Centre.",
    "Look on the ground floor of Run Run Shaw Tower. The restaurant also serves juice and coffee."
  ],
  "food-hub": [
    "Vending Hub",
    "CYM Amenities Centre · G/F",
    "Bento",
    "A coffee shop is two floors above.",
    "Find the ground floor of CYM Amenities Centre. Vending Nook is at the other end of Main Campus."
  ],
  "food-bridge": [
    "The Good Bridge",
    "The Jockey Club Tower · 4/F",
    "Pastry",
    "Several floors above a noodle shop on the hillside.",
    "Listed as a staff outlet. Check the restaurant’s current student access hours before visiting."
  ],
  "food-ming": [
    "Ming Pavilion",
    "Senior Common Room · K.K. Leung · 14/F",
    "Shrimp dumplings",
    "A high floor overlooking the harbour, near the Swire bridge.",
    "The Chinese restaurant is on 14/F. Access is for members and eligible guests."
  ],
  "food-cafe": [
    "Café 1951",
    "Senior Common Room · K.K. Leung · 15/F",
    "Coffee",
    "One floor above a members’ dining room.",
    "The café is on 15/F of K.K. Leung Building. Access is for members and eligible guests."
  ]
};
const traditional={"与":"與","业":"業","东":"東","两":"兩","丽":"麗","个":"個","临":"臨","为":"為","么":"麼","习":"習","书":"書","买":"買","于":"於","从":"從","仪":"儀","优":"優","会":"會","传":"傳","体":"體","侧":"側","儿":"兒","关":"關","内":"內","册":"冊","冯":"馮","减":"減","几":"幾","击":"擊","则":"則","创":"創","别":"別","剧":"劇","务":"務","动":"動","区":"區","华":"華","单":"單","卖":"賣","厅":"廳","历":"歷","厉":"厲","参":"參","双":"雙","发":"發","号":"號","后":"後","启":"啓","员":"員","团":"團","园":"園","围":"圍","国":"國","图":"圖","圆":"圓","场":"場","墙":"牆","处":"處","备":"備","复":"復","头":"頭","夹":"夾","娱":"娛","学":"學","实":"實","宽":"寬","宾":"賓","对":"對","寻":"尋","导":"導","层":"層","属":"屬","带":"帶","帮":"幫","并":"並","广":"廣","庄":"莊","庆":"慶","库":"庫","应":"應","开":"開","张":"張","弯":"彎","当":"當","录":"錄","径":"徑","总":"總","戏":"戲","战":"戰","拟":"擬","择":"擇","换":"換","据":"據","摄":"攝","摇":"搖","数":"數","无":"無","旧":"舊","时":"時","昵":"暱","显":"顯","晓":"曉","暂":"暫","术":"術","机":"機","杆":"桿","条":"條","来":"來","标":"標","栋":"棟","栏":"欄","树":"樹","样":"樣","档":"檔","桥":"橋","楼":"樓","横":"橫","汤":"湯","浅":"淺","测":"測","满":"滿","滚":"滾","点":"點","烧":"燒","烫":"燙","热":"熱","爱":"愛","独":"獨","狭":"狹","环":"環","现":"現","盘":"盤","着":"著","砖":"磚","确":"確","礼":"禮","离":"離","种":"種","称":"稱","竞":"競","筑":"築","签":"簽","简":"簡","类":"類","红":"紅","约":"約","纪":"紀","紧":"緊","线":"線","练":"練","组":"組","经":"經","继":"繼","绩":"績","续":"續","维":"維","综":"綜","缩":"縮","网":"網","职":"職","联":"聯","舍":"捨","荧":"熒","营":"營","蓝":"藍","虾":"蝦","装":"裝","观":"觀","规":"規","览":"覽","计":"計","订":"訂","认":"認","议":"議","记":"記","讲":"講","许":"許","设":"設","访":"訪","评":"評","识":"識","词":"詞","试":"試","诗":"詩","该":"該","详":"詳","语":"語","误":"誤","说":"說","请":"請","读":"讀","课":"課","调":"調","谭":"譚","贤":"賢","败":"敗","账":"賬","质":"質","贴":"貼","费":"費","资":"資","赓":"賡","赛":"賽","车":"車","转":"轉","轮":"輪","轻":"輕","载":"載","较":"較","输":"輸","边":"邊","达":"達","过":"過","还":"還","这":"這","进":"進","远":"遠","连":"連","选":"選","邓":"鄧","邻":"鄰","郑":"鄭","钟":"鐘","钮":"鈕","鉴":"鑒","铁":"鐵","铺":"鋪","链":"鏈","锁":"鎖","键":"鍵","长":"長","门":"門","闭":"閉","间":"間","闸":"閘","阔":"闊","阶":"階","际":"際","陆":"陸","随":"隨","韩":"韓","页":"頁","顶":"頂","项":"項","顾":"顧","顿":"頓","预":"預","题":"題","飞":"飛","饭":"飯","饮":"飲","饺":"餃","饼":"餅","馆":"館","马":"馬","驳":"駁","鲁":"魯","鲜":"鮮","鸡":"雞","鸭":"鴨","黄":"黃","龙":"龍"};
bindLabels(document.body);
translate();
