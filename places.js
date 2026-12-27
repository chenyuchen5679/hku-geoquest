// Reference points in metres, east and south from the north-west corner of campus.svg.
const PLACES = [
  {
    "id": "main",
    "name": "本部大楼",
    "en": "Main Building",
    "x": 525,
    "y": 169,
    "focus": "66% 12%",
    "hint": "看钟楼和红砖拱廊。它在图书馆以北，靠近般咸道。",
    "tip": "从图书馆新翼 LG1 走过天桥，就到了本部大楼 3 楼。去陆佑堂（Loke Yew Hall）要到这座楼的 1 楼。",
    "credit": {
      "title": "20250906 Main Building.jpg",
      "author": "Yumeto",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "source": "https://commons.wikimedia.org/wiki/File:20250906_Main_Building.jpg"
    },
    "abbr": "MB"
  },
  {
    "id": "a2",
    "name": "港大站 A2 出口",
    "en": "HKU Station · Exit A2",
    "x": 409,
    "y": 244,
    "focus": "50% 50%",
    "hint": "这条天桥通往大学街上层，离黄克竞楼很近。",
    "tip": "从港铁站按 A1／A2 指示走，搭升降机到 FB 天桥层。过桥就是大学街上层，和黄克竞楼 5 楼相连。",
    "credit": {
      "title": "HKU Station Exit A2 2023 11 part1.jpg",
      "author": "Qwer132477",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "source": "https://commons.wikimedia.org/wiki/File:HKU_Station_Exit_A2_2023_11_part1.jpg"
    },
    "abbr": "A2"
  },
  {
    "id": "chi-wah",
    "name": "智华馆",
    "en": "Chi Wah Learning Commons",
    "x": 189,
    "y": 232,
    "focus": "36% 50%",
    "hint": "这处自习空间在百周年校园，靠近港大站 C1 出口。",
    "tip": "从 C1 过桥进入百周年校园，跟着 Chi Wah Learning Commons 的路牌走。赛马会教学楼 1 楼连接智华馆和百周年花园。",
    "credit": {
      "title": "HKU Centennial Campus Chi Wah Learning Commons Level 1 Entrance 201412.jpg",
      "author": "Wing1990hk",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0/",
      "source": "https://commons.wikimedia.org/wiki/File:HKU_Centennial_Campus_Chi_Wah_Learning_Commons_Level_1_Entrance_201412.jpg"
    },
    "abbr": "CWLC"
  },
  {
    "id": "steps",
    "name": "中山阶",
    "en": "Sun Yat-sen Steps",
    "x": 548,
    "y": 301,
    "focus": "45% 55%",
    "hint": "从图书馆和钮鲁诗楼之间的广场往南走，就到这组台阶。",
    "tip": "认准中山广场旁的宽阶梯。下阶梯回到广场，西边是图书馆，东边是钮鲁诗楼。去上方的平台则要上台阶。",
    "credit": {
      "title": "HKU 香港大學 Pokfulam compus Main Library footbridge n Dr Sun Yat Sen Step August 2022 Px3.jpg",
      "author": "LINAMWYZNAM Wangrim",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "source": "https://commons.wikimedia.org/wiki/File:HKU_香港大學_Pokfulam_compus_Main_Library_footbridge_n_Dr_Sun_Yat_Sen_Step_August_2022_Px3.jpg"
    },
    "abbr": "SYS"
  },
  {
    "id": "eliot",
    "name": "仪礼堂",
    "en": "Eliot Hall",
    "x": 712,
    "y": 326,
    "focus": "50% 50%",
    "hint": "红砖楼前有白色的石栏杆。它在本部校园东南侧，靠近月明泉。",
    "tip": "从明华综合大楼（Meng Wah Complex）1 楼靠近 T4、T5 课室的出口可到仪礼堂。去附近的梅堂则要从 3 楼过桥。",
    "credit": {
      "title": "HKU Eliot Hall 1.JPG",
      "author": "LiCYM",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "source": "https://commons.wikimedia.org/wiki/File:HKU_Eliot_Hall_1.JPG"
    },
    "abbr": "EH"
  },
  {
    "id": "c1",
    "name": "港大站 C1 出口",
    "en": "HKU Station · Exit C1",
    "x": 192,
    "y": 112,
    "focus": "38% 50%",
    "hint": "看港铁标志和扶梯。这处出口隔着薄扶林道，正对百周年校园。",
    "tip": "去百周年校园可从 C1 出站，乘扶梯上天桥。过桥后搭升降机到 G 层，再沿指示往大学街上层或教学楼。",
    "credit": {
      "title": "HKU Station Exit C1 2014.jpg",
      "author": "Wpcpey",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "source": "https://commons.wikimedia.org/wiki/File:HKU_Station_Exit_C1_2014.jpg"
    },
    "abbr": "C1"
  },
  {
    "id": "library",
    "name": "图书馆总馆",
    "en": "Main Library",
    "x": 518,
    "y": 230,
    "focus": "54% 60%",
    "hint": "它面向中山广场，位于本部大楼南边。",
    "tip": "从 A2 过天桥后左转，沿大学街往东走到总馆新翼。主入口在 2 楼，G 层通往中山广场。照片是较早的外观。",
    "credit": {
      "title": "HKU 香港大學 Sun Yat-sen Place 中山廣場 Main Library facade March-2012 Ip4.jpg",
      "author": "CEdaRZ 1702",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "source": "https://commons.wikimedia.org/wiki/File:HKU_香港大學_Sun_Yat-sen_Place_中山廣場_Main_Library_facade_March-2012_Ip4.jpg"
    },
    "abbr": "LE"
  },
  {
    "id": "knowles",
    "name": "钮鲁诗楼",
    "en": "Knowles Building",
    "x": 583,
    "y": 246,
    "focus": "40% 60%",
    "hint": "楼前是中山广场，向西望就是图书馆。",
    "tip": "课表上的 KB 就是钮鲁诗楼。先找到图书馆新翼 G 层外的中山广场，穿过广场往东就是这座楼。",
    "credit": {
      "title": "HKU University of Hong Kong Pok Fu Lam campus Knowles Building Sun Yat Sen Place August 2021 SS2 06.jpg",
      "author": "HOWOHGMHA TOAH",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "source": "https://commons.wikimedia.org/wiki/File:HKU_University_of_Hong_Kong_Pok_Fu_Lam_campus_Knowles_Building_Sun_Yat_Sen_Place_August_2021_SS2_06.jpg"
    },
    "abbr": "KB"
  },
  {
    "id": "museum",
    "name": "冯平山楼",
    "en": "Fung Ping Shan Building",
    "x": 650,
    "y": 197,
    "focus": "53% 58%",
    "hint": "这座红砖建筑临近东闸，沿般咸道走可以找到它。",
    "tip": "找港大美术博物馆时，认准东闸旁的冯平山楼和徐展堂楼。从西营盘站 C 出口可沿般咸道向西走来。",
    "credit": {
      "title": "Fung Ping Shan Building and T.T Tsui Building.jpg",
      "author": "University Museum and Art Gallery (The University of Hong Kong)",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Fung_Ping_Shan_Building_and_T.T_Tsui_Building.jpg"
    },
    "abbr": "FP"
  },
  {
    "id": "grand-hall",
    "name": "李兆基会议中心大会堂",
    "en": "Grand Hall · Lee Shau Kee Lecture Centre",
    "x": 171,
    "y": 221,
    "focus": "43% 60%",
    "hint": "看墙上的校徽。这里在百周年校园，靠近智华馆。",
    "tip": "从港大站 C1 过天桥，到百周年校园后找 LG 层。赛马会教学楼 LG 层连着大学街下层和李兆基会议中心。",
    "credit": {
      "title": "HKU 香港大學 SYP Sai Ying Pun 薄扶林校園 Pok Fu Lam campus Grand Hall August 2021 SS2 01.jpg",
      "author": "Him Him Leonmans",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "source": "https://commons.wikimedia.org/wiki/File:HKU_香港大學_SYP_Sai_Ying_Pun_薄扶林校園_Pok_Fu_Lam_campus_Grand_Hall_August_2021_SS2_01.jpg"
    },
    "abbr": "LSK"
  },
  {
    "id": "haking",
    "name": "黄克竞楼",
    "en": "Haking Wong Building",
    "x": 378,
    "y": 276,
    "focus": "50% 48%",
    "hint": "这栋楼紧挨 A2 天桥，是大学街上下两层的转换点。",
    "tip": "去大学街上层走黄克竞楼 5 楼，去下层走 4 楼。要回到薄扶林道的街面，则到 G 层。",
    "credit": {
      "title": "HKU 香港大學 night campus 黃克競大樓 Haking Wong Building August 2017 Lnv2 01.jpg",
      "author": "Kok Ka Shing M",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "source": "https://commons.wikimedia.org/wiki/File:HKU_香港大學_night_campus_黃克競大樓_Haking_Wong_Building_August_2017_Lnv2_01.jpg"
    },
    "abbr": "HW"
  },
  {
    "id": "hung",
    "name": "孔庆荧楼",
    "en": "Hung Hing Ying Building",
    "x": 530,
    "y": 101,
    "focus": "52% 45%",
    "hint": "小圆顶朝向本部大楼，楼的另一侧就是般咸道。",
    "tip": "从本部大楼正面向北看，圆顶和白柱就是孔庆荧楼。沿般咸道走时，可以用它辨认本部大楼一带。",
    "credit": {
      "title": "Hung Hing Ying Building hku.JPG",
      "author": "Tksteven",
      "license": "CC BY-SA 2.5",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5/",
      "source": "https://commons.wikimedia.org/wiki/File:Hung_Hing_Ying_Building_hku.JPG"
    },
    "abbr": "HH"
  },
  {
    "id": "jockey",
    "name": "赛马会教学楼",
    "en": "The Jockey Club Tower",
    "x": 199,
    "y": 255,
    "focus": "41% 40%",
    "hint": "留意门楣上的英文名。这座楼在百周年校园，入口临近大学街。",
    "tip": "从这里的 G 层可到大学街上层。上一层通智华馆，下一层到 LG 可去大会堂。先看楼层，再找出口。",
    "credit": {
      "title": "HKU Pokfulam campus March 2022 Px3 042.jpg",
      "author": "OBEROM Barbealoam SUHFAI",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "source": "https://commons.wikimedia.org/wiki/File:HKU_Pokfulam_campus_March_2022_Px3_042.jpg"
    },
    "abbr": "CJT"
  },
  {
    "id": "physics",
    "name": "庄月明物理楼",
    "en": "Chong Yuet Ming Physics Building",
    "x": 727,
    "y": 249,
    "focus": "47% 55%",
    "hint": "看树后的浅色楼。它在本部校园东侧，靠近庄月明化学楼。",
    "tip": "从中山广场向东经过钮鲁诗楼，往庄月明科学楼方向走。看英文招牌上的 Physics，隔壁的 Chemistry 是化学楼。",
    "credit": {
      "title": "HKU Chong Yuet Ming Chemistry Physics tree Building facade Jan-2016 DSC.JPG",
      "author": "Zidanle Rookia Madrido",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "source": "https://commons.wikimedia.org/wiki/File:HKU_Chong_Yuet_Ming_Chemistry_Physics_tree_Building_facade_Jan-2016_DSC.JPG"
    },
    "abbr": "CYP"
  },
  {
    "id": "heritage",
    "name": "逸夫苑",
    "en": "Run Run Shaw Heritage House",
    "x": 199,
    "y": 181,
    "focus": "50% 50%",
    "hint": "这座石屋在百周年校园北边，离百周年闸不远。",
    "tip": "从百周年闸往校园里走，留意逸夫教学楼旁的石墙和瓦顶。路牌上的 Heritage House 指的是这座石屋。",
    "credit": {
      "title": "Elliot Pumping Station and Filters Senior Staff Quarters.jpg",
      "author": "Tksteven",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Elliot_Pumping_Station_and_Filters_Senior_Staff_Quarters.jpg"
    }
  },
  {
    "id": "chow",
    "name": "周亦卿楼",
    "en": "Chow Yei Ching Building",
    "x": 276,
    "y": 266,
    "hint": "这里在本部与百周年校园之间，入口靠近大学街的西段。",
    "tip": "沿大学街由黄克竞楼往西，经过综合大楼后就是周亦卿楼。再往西是赛马会教学楼。",
    "focus": "50% 48%",
    "credit": {
      "title": "HKU 香港大學 PFL campus 薄扶林校園 Chow Yei Ching Building 周亦卿樓 interior evening April 2019 SSG 01.jpg",
      "author": "WoVhuman Fauor",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "source": "https://commons.wikimedia.org/wiki/File:HKU_%E9%A6%99%E6%B8%AF%E5%A4%A7%E5%AD%B8_PFL_campus_%E8%96%84%E6%89%B6%E6%9E%97%E6%A0%A1%E5%9C%92_Chow_Yei_Ching_Building_%E5%91%A8%E4%BA%A6%E5%8D%BF%E6%A8%93_interior_evening_April_2019_SSG_01.jpg"
    },
    "abbr": "CB"
  },
  {
    "id": "hui",
    "name": "许爱周科学馆",
    "en": "Hui Oi Chow Science Building",
    "x": 506,
    "y": 296,
    "hint": "门前的行人通道在总馆旧翼南边。",
    "tip": "许爱周科学馆与图书馆旧翼之间有换层点。往东找中山阶，往西可回到大学街。",
    "focus": "50% 48%",
    "credit": {
      "title": "HKU Campus Hui Oi Chow Science Building RainyD.JPG",
      "author": "RainyD",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "source": "https://commons.wikimedia.org/wiki/File:HKU_Campus_Hui_Oi_Chow_Science_Building_RainyD.JPG"
    },
    "abbr": "HC"
  },
  {
    "id": "lee-science",
    "name": "厉树雄科学馆",
    "en": "James Hsioung Lee Science Building",
    "x": 481,
    "y": 325,
    "hint": "开幕纪念牌上有楼名。这栋楼在许爱周科学馆西南方。",
    "tip": "从大学道看，厉树雄科学馆处在研究生堂与许爱周科学馆之间。找许士芬地质博物馆也认这栋楼。",
    "focus": "50% 48%",
    "credit": {
      "title": "HKU Campus James Hsioung Lee Science Building Grand Opening in 1982.JPG",
      "author": "Wonnova",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "source": "https://commons.wikimedia.org/wiki/File:HKU_Campus_James_Hsioung_Lee_Science_Building_Grand_Opening_in_1982.JPG"
    },
    "abbr": "JL"
  },
  {
    "id": "leung",
    "name": "梁銶琚楼",
    "en": "K.K. Leung Building",
    "x": 647,
    "y": 243,
    "hint": "高楼靠近通往太古堂的行人桥。",
    "tip": "从中山广场往东，依次是钮鲁诗楼和梁銶琚楼。课表上的 KK 指后者。",
    "focus": "50% 48%",
    "credit": {
      "title": "HK Mid-levels Pokfulam Road 香港大學 HKU campus Leung Kau Kui Building n Swire bridge June 2023 Px3.jpg",
      "author": "Likchemen TONG",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "source": "https://commons.wikimedia.org/wiki/File:HK_Mid-levels_Pokfulam_Road_%E9%A6%99%E6%B8%AF%E5%A4%A7%E5%AD%B8_HKU_campus_Leung_Kau_Kui_Building_n_Swire_bridge_June_2023_Px3.jpg"
    },
    "abbr": "KK"
  },
  {
    "id": "lily",
    "name": "荷花池",
    "en": "Lily Pond",
    "x": 587,
    "y": 296,
    "hint": "这片小水池在中山阶东面，靠近黄丽松讲堂。",
    "tip": "面对地图，中山阶右边、钮鲁诗楼下方就是荷花池。可以用它区分广场和山坡两侧的教学楼。",
    "focus": "50% 48%",
    "credit": {
      "title": "HK SYP Sai Ying Pun Pokfulam Road HKU campus Lotus Pond trees December 2021 Px3 01.jpg",
      "author": "CHAN 20063",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "source": "https://commons.wikimedia.org/wiki/File:HK_SYP_Sai_Ying_Pun_Pokfulam_Road_HKU_campus_Lotus_Pond_trees_December_2021_Px3_01.jpg"
    },
    "abbr": "LP"
  },
  {
    "id": "may",
    "name": "梅堂",
    "en": "May Hall",
    "x": 725,
    "y": 353,
    "hint": "山上的两座红砖楼里，它更靠近大学道上段。",
    "tip": "仪礼堂和梅堂都在校园东南角。北边靠月明泉的是仪礼堂，南边靠山的是梅堂。",
    "focus": "50% 48%",
    "credit": {
      "title": "HKU May Hall front.JPG",
      "author": "Tksteven",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "source": "https://commons.wikimedia.org/wiki/File:HKU_May_Hall_front.JPG"
    },
    "abbr": "MH"
  },
  {
    "id": "rayson",
    "name": "黄丽松讲堂",
    "en": "Rayson Huang Theatre",
    "x": 574,
    "y": 331,
    "hint": "看砖墙上的大字。它在两栋名字很像的邵氏大楼中间。",
    "tip": "从西往东依次是邵逸夫楼、黄丽松讲堂、邵仁枚楼。面向北边的是荷花池。",
    "focus": "50% 48%",
    "credit": {
      "title": "HKU Campus 黃麗松講堂 Rayson Huang Theatre 1 a.jpg",
      "author": "Wonnova",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "source": "https://commons.wikimedia.org/wiki/File:HKU_Campus_%E9%BB%83%E9%BA%97%E6%9D%BE%E8%AC%9B%E5%A0%82_Rayson_Huang_Theatre_1_a.jpg"
    },
    "abbr": "RHT"
  },
  {
    "id": "runme",
    "name": "邵仁枚楼",
    "en": "Runme Shaw Building",
    "x": 604,
    "y": 331,
    "hint": "它在黄丽松讲堂东边，和明华综合大楼相邻。",
    "tip": "RM 的英文名只有一个 Run。往西过黄丽松讲堂才是邵逸夫楼，百周年校园还有一座逸夫教学楼。",
    "focus": "50% 48%",
    "credit": {
      "title": "HKU 香港大學 PFL campus 博扶林校園 the 邵仁枚樓 Runme Shaw Building April 2019 SSG 001.jpg",
      "author": "KwunKwun Kwan",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "source": "https://commons.wikimedia.org/wiki/File:HKU_%E9%A6%99%E6%B8%AF%E5%A4%A7%E5%AD%B8_PFL_campus_%E5%8D%9A%E6%89%B6%E6%9E%97%E6%A0%A1%E5%9C%92_the_%E9%82%B5%E4%BB%81%E6%9E%9A%E6%A8%93_Runme_Shaw_Building_April_2019_SSG_001.jpg"
    },
    "abbr": "RM"
  },
  {
    "id": "run-run",
    "name": "邵逸夫楼",
    "en": "Run Run Shaw Building",
    "x": 541,
    "y": 329,
    "hint": "它在中山阶上方，黄丽松讲堂西侧。",
    "tip": "RR 在本部校园。名称相近的 Run Run Shaw Tower 是另一栋楼，在百周年校园。",
    "focus": "50% 48%",
    "credit": {
      "title": "Run Run Shaw Building, The University Of Hong Kong.JPG",
      "author": "Rimanho",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Run_Run_Shaw_Building%2C_The_University_Of_Hong_Kong.JPG"
    },
    "abbr": "RR"
  },
  {
    "id": "fong",
    "name": "方树泉文娱中心",
    "en": "Fong Shu Chuen Amenities Centre",
    "x": 713,
    "y": 185,
    "hint": "这是本部东边的文娱中心，和太古堂在同一组建筑里。",
    "tip": "找聚英臺或清真餐点时，先在般咸道旁找到太古楼，再看文娱中心的楼层指引。",
    "focus": "50% 48%",
    "credit": {
      "title": "HKU Fong Shu Chuen Amenities Centre Swire Building.JPG",
      "author": "Kongnamhong",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "source": "https://commons.wikimedia.org/wiki/File:HKU_Fong_Shu_Chuen_Amenities_Centre_Swire_Building.JPG"
    },
    "abbr": "FSCAC"
  },
  {
    "id": "swire",
    "name": "太古堂",
    "en": "Swire Hall",
    "x": 711,
    "y": 207,
    "hint": "留意红砖高楼。旁边有一座小得多的历史建筑。",
    "tip": "太古堂在梁銶琚楼东北边，靠近邓志昂楼。宿舍内部有出入限制，请在公共区域认路。",
    "focus": "50% 48%",
    "credit": {
      "title": "HK Mid-levels Pokfulam Road 香港大學 HKU campus 太古樓 Swire Hall Building n 鄧志昂樓 Tang Chi Ngong Building January 2023 Px3.jpg",
      "author": "Hoanseum ShekymrE",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "source": "https://commons.wikimedia.org/wiki/File:HK_Mid-levels_Pokfulam_Road_%E9%A6%99%E6%B8%AF%E5%A4%A7%E5%AD%B8_HKU_campus_%E5%A4%AA%E5%8F%A4%E6%A8%93_Swire_Hall_Building_n_%E9%84%A7%E5%BF%97%E6%98%82%E6%A8%93_Tang_Chi_Ngong_Building_January_2023_Px3.jpg"
    },
    "abbr": "SH"
  },
  {
    "id": "tsui",
    "name": "徐展堂楼",
    "en": "T.T. Tsui Building",
    "x": 680,
    "y": 175,
    "hint": "这面红砖外墙靠近东闸，与冯平山楼相邻。",
    "tip": "港大美术博物馆横跨两座楼。靠东、接近太古楼的是徐展堂楼，另一边是冯平山楼。",
    "focus": "50% 48%",
    "credit": {
      "title": "Exterior of T.T Tsui Building.jpg",
      "author": "University Museum and Art Gallery (The University of Hong Kong)",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Exterior_of_T.T_Tsui_Building.jpg"
    },
    "abbr": "TT"
  },
  {
    "id": "tang",
    "name": "邓志昂楼",
    "en": "Tang Chi Ngong Building",
    "x": 740,
    "y": 213,
    "hint": "从般咸道看进去，通往这座旧楼的石阶在太古楼旁。",
    "tip": "它在太古堂东边、庄月明物理楼北边。照片里的旧招牌可帮助辨认楼前台阶。",
    "focus": "50% 48%",
    "credit": {
      "title": "HKU Tang Chi Ngong Building Centre of Asian Studies outdoor stairs.JPG",
      "author": "Wonnova",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "source": "https://commons.wikimedia.org/wiki/File:HKU_Tang_Chi_Ngong_Building_Centre_of_Asian_Studies_outdoor_stairs.JPG"
    },
    "abbr": "TC"
  },
  {
    "id": "kadoorie",
    "name": "嘉道理生物科学大楼",
    "en": "Kadoorie Biological Sciences Building",
    "x": 447,
    "y": 223,
    "hint": "楼身狭长，靠近港大站 A2 和西闸。",
    "tip": "从港大站 A2 的天桥看，东侧就是嘉道理楼。再往东是图书馆总馆。",
    "focus": "50% 48%",
    "credit": {
      "title": "HK PFL campus 香港大學 HKU 黃克競大樓 Haking Wong Building view 嘉道理生物科學大樓 Kadoorie Biological Sciences Building October 2018 IX2.jpg",
      "author": "Hacibuee",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "source": "https://commons.wikimedia.org/wiki/File:HK_PFL_campus_%E9%A6%99%E6%B8%AF%E5%A4%A7%E5%AD%B8_HKU_%E9%BB%83%E5%85%8B%E7%AB%B6%E5%A4%A7%E6%A8%93_Haking_Wong_Building_view_%E5%98%89%E9%81%93%E7%90%86%E7%94%9F%E7%89%A9%E7%A7%91%E5%AD%B8%E5%A4%A7%E6%A8%93_Kadoorie_Biological_Sciences_Building_October_2018_IX2.jpg"
    },
    "abbr": "KA"
  },
  {
    "id": "cym",
    "name": "庄月明文娱中心",
    "en": "Chong Yuet Ming Amenities Centre",
    "x": 650,
    "y": 306,
    "hint": "看服务处门楣上的英文。这里可以吃饭，也有文娱设施。",
    "tip": "庄月明文娱中心在梁銶琚楼以南。去文化中心、餐厅或咖啡店前先看楼层指示。",
    "focus": "50% 48%",
    "credit": {
      "title": "HKU Mid-levels 香港大學 Pok Fu Lam Road campus 莊月明文娛中心 Chong Yuet Ming Building Chong Yuet Ming Amenities Centre General Office 百頁窗 window CYMCC Amenities Centre General Office August 2023 Px3 01.jpg",
      "author": "GUALAMP Yeemenal",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "source": "https://commons.wikimedia.org/wiki/File:HKU_Mid-levels_%E9%A6%99%E6%B8%AF%E5%A4%A7%E5%AD%B8_Pok_Fu_Lam_Road_campus_%E8%8E%8A%E6%9C%88%E6%98%8E%E6%96%87%E5%A8%9B%E4%B8%AD%E5%BF%83_Chong_Yuet_Ming_Building_Chong_Yuet_Ming_Amenities_Centre_General_Office_%E7%99%BE%E9%A0%81%E7%AA%97_window_CYMCC_Amenities_Centre_General_Office_August_2023_Px3_01.jpg"
    },
    "abbr": "CYMAC CYMCC"
  },
  {
    "id": "meng",
    "name": "明华综合大楼",
    "en": "Meng Wah Complex",
    "x": 657,
    "y": 347,
    "hint": "它在庄月明文娱中心的南边，靠近两座老宿舍。",
    "tip": "从月明泉向西南找 MW。去梅堂和仪礼堂时，可以用明华综合大楼作为转向的参照。",
    "focus": "50% 48%",
    "credit": {
      "title": "HKU Mid-levels 香港大學 Pok Fu Lam Road campus 明華綜合大樓 Meng Wah Complex Building.February 2023 Px3 01.jpg",
      "author": "Honahjs LWUEIMAHAG",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "source": "https://commons.wikimedia.org/wiki/File:HKU_Mid-levels_%E9%A6%99%E6%B8%AF%E5%A4%A7%E5%AD%B8_Pok_Fu_Lam_Road_campus_%E6%98%8E%E8%8F%AF%E7%B6%9C%E5%90%88%E5%A4%A7%E6%A8%93_Meng_Wah_Complex_Building.February_2023_Px3_01.jpg"
    },
    "abbr": "MW"
  },
  {
    "id": "chemistry",
    "name": "庄月明化学楼",
    "en": "Chong Yuet Ming Chemistry Building",
    "x": 751,
    "y": 280,
    "hint": "这座楼内的红色标识对应化学学科，在校园东端。",
    "tip": "化学楼与物理楼相邻。靠般咸道的一侧是物理楼，靠月明泉的一侧是化学楼。",
    "focus": "50% 48%",
    "credit": {
      "title": "HKU Chong Yuet Ming Chemistry Building facade Jan-2016 DSC 001.JPG",
      "author": "Zidanle Rookia Madrido",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "source": "https://commons.wikimedia.org/wiki/File:HKU_Chong_Yuet_Ming_Chemistry_Building_facade_Jan-2016_DSC_001.JPG"
    },
    "abbr": "CYC"
  },
  {
    "id": "yam",
    "name": "任白楼",
    "en": "Yam Pak Building",
    "x": 272,
    "y": 145,
    "hint": "照片中的低层建筑在薄扶林道弯道外侧。",
    "tip": "它在周亦卿楼北边，与百周年校园隔着薄扶林道。过马路请留意行人过路设施。",
    "focus": "50% 48%",
    "credit": {
      "title": "Yam Pak Building 03-09-2026(1).jpg",
      "author": "LN9267",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Yam_Pak_Building_03-09-2026(1).jpg"
    },
    "abbr": "YP"
  },
  {
    "id": "visitor",
    "name": "港大访客中心",
    "en": "HKU Visitor Centre",
    "x": 152,
    "y": 176,
    "hint": "红砖小屋在百周年校园入口，旁边还有一处历史建筑。",
    "tip": "从百周年闸进入后留意原水务署工人宿舍。西边是访客中心，东边是逸夫苑。",
    "focus": "50% 48%",
    "credit": {
      "title": "HKU Pokfulam campus March 2022 Px3 029.jpg",
      "author": "OBEROM Barbealoam SUHFAI",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "source": "https://commons.wikimedia.org/wiki/File:HKU_Pokfulam_campus_March_2022_Px3_029.jpg"
    },
    "abbr": "VC"
  },
  {
    "id": "shaw-tower",
    "name": "逸夫教学楼",
    "en": "Run Run Shaw Tower",
    "x": 167,
    "y": 205,
    "hint": "楼门旁的柱廊靠近港大站 C1 和百周年闸。",
    "tip": "逸夫教学楼是百周年校园北侧的长楼。隔着中央平台，南侧是赛马会教学楼。",
    "focus": "50% 48%",
    "credit": {
      "title": "HKU Pokfulam campus 龍虎山 Lung Fu Shan 逸夫教學樓 Run Run Shaw Tower March 2022 Px3 01.jpg",
      "author": "OBEROM Barbealoam SUHFAI",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "source": "https://commons.wikimedia.org/wiki/File:HKU_Pokfulam_campus_%E9%BE%8D%E8%99%8E%E5%B1%B1_Lung_Fu_Shan_%E9%80%B8%E5%A4%AB%E6%95%99%E5%AD%B8%E6%A8%93_Run_Run_Shaw_Tower_March_2022_Px3_01.jpg"
    },
    "abbr": "CRT"
  },
  {
    "id": "lodge",
    "name": "大学道一号校长寓所",
    "en": "University Lodge",
    "x": 751,
    "y": 444,
    "hint": "这座独立大宅在大学道靠近旭龢道的一端。",
    "tip": "由柏立基学院沿大学道往东走，可以在地图上找到校长寓所。它是私人住所，请勿进入。",
    "focus": "50% 48%",
    "credit": {
      "title": "香港大學 HKU 大學道一號 1 University Drive 校長寓所 University Lodge, 2021.jpg",
      "author": "Lord Jaraxxus",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "source": "https://commons.wikimedia.org/wiki/File:%E9%A6%99%E6%B8%AF%E5%A4%A7%E5%AD%B8_HKU_%E5%A4%A7%E5%AD%B8%E9%81%93%E4%B8%80%E8%99%9F_1_University_Drive_%E6%A0%A1%E9%95%B7%E5%AF%93%E6%89%80_University_Lodge%2C_2021.jpg"
    },
    "abbr": "UL"
  },
  {
    "id": "garden",
    "name": "百周年花园",
    "en": "Centennial Garden",
    "x": 187,
    "y": 282,
    "hint": "这片草地在百周年校园南边，背靠山坡。",
    "tip": "先找到赛马会教学楼，在它靠山的一边找草坪。与中山广场相比，这里离港大站 C1 更近。",
    "focus": "50% 48%",
    "credit": {
      "title": "HKU Centennial Campus Centennial Garden 201412.jpg",
      "author": "Wing1990hk",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0/",
      "source": "https://commons.wikimedia.org/wiki/File:HKU_Centennial_Campus_Centennial_Garden_201412.jpg"
    },
    "abbr": "CG"
  },
  {
    "id": "podium",
    "name": "百周年校园中央平台",
    "en": "Central Podium Levels",
    "x": 206,
    "y": 229,
    "hint": "照片里的连廊和庭院位于百周年校园的教学楼之间。",
    "tip": "课室号以 CPD 开头时，先到中央平台找相应楼层。平台在逸夫教学楼和赛马会教学楼之间。",
    "focus": "50% 48%",
    "credit": {
      "title": "HKU Centennial Campus L3 Podium 201412.jpg",
      "author": "Wing1990hk",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0/",
      "source": "https://commons.wikimedia.org/wiki/File:HKU_Centennial_Campus_L3_Podium_201412.jpg"
    },
    "abbr": "CPD"
  },
  {
    "id": "cheng",
    "name": "郑裕彤教学楼",
    "en": "Cheng Yu Tung Tower",
    "x": 100,
    "y": 240,
    "hint": "照片里的扶梯在百周年校园最西侧的教学楼。",
    "tip": "从中央平台往西走是郑裕彤教学楼，靠近小花园。向东回到赛马会教学楼一带。",
    "focus": "50% 48%",
    "credit": {
      "title": "HKU Pokfulam campus March 2022 Px3 026.jpg",
      "author": "OBEROM Barbealoam SUHFAI",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "source": "https://commons.wikimedia.org/wiki/File:HKU_Pokfulam_campus_March_2022_Px3_026.jpg"
    },
    "abbr": "CCT"
  },
  {
    "id": "sun",
    "name": "中山广场",
    "en": "Sun Yat-sen Place",
    "x": 555,
    "y": 237,
    "hint": "两边是图书馆和钮鲁诗楼。要标的是开阔的地面。",
    "tip": "中山广场又称 Happy Park。向南是中山阶，向西是图书馆新翼，向东是钮鲁诗楼。",
    "focus": "50% 48%",
    "credit": {
      "title": "HKU campus 香港大學 Sun Yat-Sen Steps 中山階 Sun Yat-sen Place 中山廣場 April 2017.jpg",
      "author": "Harnai Winniem",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "source": "https://commons.wikimedia.org/wiki/File:HKU_campus_香港大學_Sun_Yat-Sen_Steps_中山階_Sun_Yat-sen_Place_中山廣場_April_2017.jpg"
    },
    "abbr": "SYP"
  },
  {
    "id": "simon",
    "name": "李国贤堂",
    "en": "Simon K.Y. Lee Hall",
    "x": 320,
    "y": 275,
    "hint": "宿舍名称在玻璃门上。它紧挨综合大楼。",
    "tip": "从大学街看，李国贤堂和综合大楼都在黄克竞楼与周亦卿楼之间。请勿进入宿舍非公共区域。",
    "focus": "50% 48%",
    "credit": {
      "title": "HKU Mid-levels 香港大學 Pok Fu Lam campus Simon K.Y. Lee Hall name sign August 2023 Px3.jpg",
      "author": "GUALAMP Yeemenal",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "source": "https://commons.wikimedia.org/wiki/File:HKU_Mid-levels_%E9%A6%99%E6%B8%AF%E5%A4%A7%E5%AD%B8_Pok_Fu_Lam_campus_Simon_K.Y._Lee_Hall_name_sign_August_2023_Px3.jpg"
    },
    "abbr": "SKYL"
  },
  {
    "id": "university-street",
    "name": "大学街黄克竞平台段",
    "en": "University Street · Haking Wong Podium",
    "x": 376,
    "y": 256,
    "hint": "长廊通往港大站 A2 天桥，旁边紧挨黄克竞楼。",
    "tip": "找黄克竞平台附近的大学街。上层接 5 楼，下层接 4 楼。先确认自己在哪一层，再沿长廊找出口。",
    "focus": "50% 48%",
    "credit": {
      "title": "HKU campus 香港大學 covered footbridge April 2017 IX1 01.jpg",
      "author": "Harnai Winniem",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "source": "https://commons.wikimedia.org/wiki/File:HKU_campus_香港大學_covered_footbridge_April_2017_IX1_01.jpg"
    },
    "abbr": "US"
  },
  {
    "id": "west-gate",
    "name": "西闸",
    "en": "West Gate",
    "x": 440,
    "y": 161,
    "hint": "校名石墙在薄扶林道一侧，离港大站 A 出口较近。",
    "tip": "西闸在本部大楼西面、嘉道理楼以北。前往百周年校园可留意大学街及港铁出口的指示。",
    "focus": "50% 48%",
    "credit": {
      "title": "University of Hong Kong West Gate 1.jpg",
      "author": "Minghong",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "source": "https://commons.wikimedia.org/wiki/File:University_of_Hong_Kong_West_Gate_1.jpg"
    },
    "abbr": "WG"
  },
  {
    "id": "old-library",
    "name": "图书馆总馆旧翼",
    "en": "Main Library · Old Wing",
    "x": 512,
    "y": 266,
    "hint": "目标是下中山阶时左边、与阶顶相邻的图书馆一侧。",
    "tip": "从中山阶往广场看，左边是图书馆，右边是钮鲁诗楼。旧翼靠近阶顶和许爱周科学馆，新翼靠近广场和本部大楼。",
    "focus": "50% 48%",
    "credit": {
      "title": "HKU 香港大學 Sun Yat-Sen Steps stairs 中山階 Sun Yat-sen Place 中山廣場 March-2017 Lnv2 02.jpg",
      "author": "Hanswimae Yeung",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "source": "https://commons.wikimedia.org/wiki/File:HKU_香港大學_Sun_Yat-Sen_Steps_stairs_中山階_Sun_Yat-sen_Place_中山廣場_March-2017_Lnv2_02.jpg"
    },
    "abbr": "ML"
  }
];

const FOOD = [
  {
    "id": "food-cym",
    "name": "庄月明饭堂",
    "en": "CYM Canteen · 庄月明文化中心 4/F",
    "x": 650,
    "y": 306,
    "hint": "这家饭堂在月明泉西侧，附近还有剧场。",
    "tip": "在庄月明楼群里找文化中心的四楼。照片摄于 2023 年，烧味档的菜式可能已更换。",
    "focus": "50% 48%",
    "credit": {
      "title": "HKU 香港大學 Pok Fu Lam Road campus 莊月明文娛中心 Chong Yuet Ming Building 餐廳 Canteen 午餐 Lunch 燒味 siu mei 叉燒飯 Char Siu Rice February 2023 Px3 02.jpg",
      "author": "Honahjs LWUEIMAHAG",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "source": "https://commons.wikimedia.org/wiki/File:HKU_%E9%A6%99%E6%B8%AF%E5%A4%A7%E5%AD%B8_Pok_Fu_Lam_Road_campus_%E8%8E%8A%E6%9C%88%E6%98%8E%E6%96%87%E5%A8%9B%E4%B8%AD%E5%BF%83_Chong_Yuet_Ming_Building_%E9%A4%90%E5%BB%B3_Canteen_%E5%8D%88%E9%A4%90_Lunch_%E7%87%92%E5%91%B3_siu_mei_%E5%8F%89%E7%87%92%E9%A3%AF_Char_Siu_Rice_February_2023_Px3_02.jpg"
    },
    "menu": "https://catering.hku.hk/en/eateries/cymr/",
    "group": "餐厅",
    "dish": "叉烧饭 · 文化中心的烧味档",
    "site": "庄月明文娱中心",
    "real": true,
    "restricted": false
  },
  {
    "id": "food-union",
    "name": "黄克竞楼餐厅",
    "en": "Union Restaurant · 黄克竞楼 4/F 平台",
    "x": 378,
    "y": 276,
    "hint": "这家餐厅在大学街下层旁边。",
    "tip": "先找到黄克竞楼，再看 4 楼平台的指引。照片为 2022 年的校内档口实拍。",
    "focus": "50% 48%",
    "credit": {
      "title": "HK PFL campus 香港大學 HKU 黃克競大樓 Haking Wong Building catering Canteen 燒味 siu mei food 燒鴨 roasted duck August 2022 Px3.jpg",
      "author": "FAIWOODAS Shaumi",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "source": "https://commons.wikimedia.org/wiki/File:HK_PFL_campus_%E9%A6%99%E6%B8%AF%E5%A4%A7%E5%AD%B8_HKU_%E9%BB%83%E5%85%8B%E7%AB%B6%E5%A4%A7%E6%A8%93_Haking_Wong_Building_catering_Canteen_%E7%87%92%E5%91%B3_siu_mei_food_%E7%87%92%E9%B4%A8_roasted_duck_August_2022_Px3.jpg"
    },
    "menu": "https://catering.hku.hk/en/eateries/UR/",
    "group": "餐厅",
    "dish": "烧鸭 · 靠近 A2 的平台饭堂",
    "site": "黄克竞楼",
    "real": true,
    "restricted": false
  },
  {
    "id": "food-tai",
    "name": "台台果腹",
    "en": "TAI TAI FOODTOPIA · 综合大楼 G/F · G02",
    "x": 322,
    "y": 258,
    "hint": "它在大学街沿线，与韩式小店和星巴克相邻。",
    "tip": "找综合大楼地下 G02 号铺。相邻的 G01 是韩式餐点，G03 是星巴克。",
    "focus": "50% 48%",
    "credit": {
      "title": "Taiwanese tapioca milk tea.jpg",
      "author": "Lirrel boyman",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Taiwanese_tapioca_milk_tea.jpg"
    },
    "menu": "https://catering.hku.hk/en/eateries/COBG02/",
    "group": "咖啡饮品",
    "dish": "珍珠奶茶 · 台式饮品和热食",
    "site": "综合大楼",
    "real": false,
    "restricted": false
  },
  {
    "id": "food-starbucks",
    "name": "星巴克",
    "en": "Starbucks Coffee · 综合大楼 G/F · G03",
    "x": 322,
    "y": 258,
    "hint": "找周亦卿楼和黄克竞楼之间的咖啡店。",
    "tip": "本部这家星巴克在综合大楼地下。由大学街到达后先确认出口楼层，再找 G03。",
    "focus": "50% 48%",
    "credit": {
      "title": "Starbucks Iced Coffee (2522922905).jpg",
      "author": "Mack Male from Edmonton, AB, Canada",
      "license": "CC BY-SA 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Starbucks_Iced_Coffee_(2522922905).jpg"
    },
    "menu": "https://catering.hku.hk/en/eateries/COBG03/",
    "group": "咖啡饮品",
    "dish": "冰咖啡 · 认认杯子上的标志",
    "site": "综合大楼",
    "real": false,
    "restricted": false
  },
  {
    "id": "food-urban",
    "name": "Urban Coffee Roaster",
    "en": "图书馆总馆旧翼 G/F",
    "x": 512,
    "y": 266,
    "hint": "与书架和自习空间相邻。认准旧翼，别停在新翼门前。",
    "tip": "图书馆总馆有新旧两翼。靠许爱周科学馆的一侧是旧翼，店在 G 层。",
    "focus": "50% 48%",
    "credit": {
      "title": "Two croissants on a plate (7326367390).jpg",
      "author": "Scott Dexter from Brooklyn, US",
      "license": "CC BY-SA 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Two_croissants_on_a_plate_(7326367390).jpg"
    },
    "menu": "https://catering.hku.hk/en/eateries/mlc/",
    "group": "咖啡饮品",
    "dish": "牛角包 · 旧翼的烘焙咖啡店",
    "site": "图书馆总馆旧翼",
    "real": false,
    "restricted": false
  },
  {
    "id": "food-so",
    "name": "so330",
    "en": "庄月明文娱中心 2/F",
    "x": 650,
    "y": 306,
    "hint": "它在校园东面，与一处剧场和饭堂同属一个建筑群。",
    "tip": "先到庄月明文娱中心，咖啡店在 2 楼。去饭堂和香江冰室要找 4 楼。",
    "focus": "50% 48%",
    "credit": {
      "title": "Iced Latte.jpg",
      "author": "Dredre Lovee",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Iced_Latte.jpg"
    },
    "menu": "https://catering.hku.hk/en/eateries/cymc/",
    "group": "咖啡饮品",
    "dish": "冰拿铁 · 店名里有三个数字",
    "site": "庄月明文娱中心",
    "real": false,
    "restricted": false
  },
  {
    "id": "food-samgor",
    "name": "谭仔三哥米线",
    "en": "TamJai SamGor · 赛马会教学楼 G/F",
    "x": 199,
    "y": 255,
    "hint": "百周年校园靠山的一座教学楼，下面一层也有西餐外卖。",
    "tip": "在赛马会教学楼 G 层找店，大学街上层也接这一层。别和研究生堂旁的赛马会楼混淆。",
    "focus": "50% 48%",
    "credit": {
      "title": "米线 Rice Noodles - 原味小吃 Yuanwei Xiaochi Y3.jpg",
      "author": "Alpha",
      "license": "CC BY-SA 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
      "source": "https://commons.wikimedia.org/wiki/File:%E7%B1%B3%E7%BA%BF_Rice_Noodles_-_%E5%8E%9F%E5%91%B3%E5%B0%8F%E5%90%83_Yuanwei_Xiaochi_Y3.jpg"
    },
    "menu": "https://catering.hku.hk/en/eateries/CCOutletB/",
    "group": "餐厅",
    "dish": "汤米线 · 名字里有「三哥」",
    "site": "赛马会教学楼",
    "real": false,
    "restricted": false
  },
  {
    "id": "food-juying",
    "name": "聚英臺",
    "en": "JuYing Tai · 方树泉文娱中心 2/F",
    "x": 713,
    "y": 185,
    "hint": "在太古楼内，楼下有一家清真餐厅。",
    "tip": "从梁銶琚楼往东北找太古楼。聚英臺在方树泉文娱中心 2 楼。",
    "focus": "50% 48%",
    "credit": {
      "title": "Malatang.jpg",
      "author": "Kcjsew0928",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Malatang.jpg"
    },
    "menu": "https://catering.hku.hk/en/eateries/FSCACR/",
    "group": "餐厅",
    "dish": "麻辣烫 · 也能自选称重中菜",
    "site": "方树泉文娱中心",
    "real": false,
    "restricted": false
  },
  {
    "id": "food-asian",
    "name": "Asian Gourmet",
    "en": "逸夫教学楼 G/F",
    "x": 167,
    "y": 205,
    "hint": "它在百周年校园靠百周年闸的一侧，附近也能吃素。",
    "tip": "沿中央平台找到逸夫教学楼 G 层。英文楼名最后一个词是 Tower。",
    "focus": "50% 48%",
    "credit": {
      "title": "Hainanese Chicken rice.jpg",
      "author": "Tyler Bayley",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Hainanese_Chicken_rice.jpg"
    },
    "menu": "https://catering.hku.hk/en/eateries/CCOutletC/",
    "group": "餐厅",
    "dish": "鸡饭 · 东南亚风味档",
    "site": "逸夫教学楼",
    "real": false,
    "restricted": false
  },
  {
    "id": "food-alfafa",
    "name": "alfafa bistro",
    "en": "赛马会教学楼 LG/F",
    "x": 199,
    "y": 255,
    "hint": "这家位于百周年校园，比大学街上层低一层。",
    "tip": "取餐点在赛马会教学楼 LG。校方目录标为只接受线上外卖订单，去之前请核实取餐安排。",
    "focus": "50% 48%",
    "credit": {
      "title": "Tiramisù serving on a white plate, June 2008.jpg",
      "author": "Kimberly Vardeman",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Tiramis%C3%B9_serving_on_a_white_plate%2C_June_2008.jpg"
    },
    "menu": "https://catering.hku.hk/en/eateries/CCOutletA/",
    "group": "轻食",
    "dish": "西式甜点 · 线上下单取餐",
    "site": "赛马会教学楼",
    "real": false,
    "restricted": false
  },
  {
    "id": "food-daily",
    "name": "香江冰室",
    "en": "Hong Kong Daily · 庄月明文化中心 4/F",
    "x": 650,
    "y": 306,
    "hint": "它与庄月明饭堂在同一层。",
    "tip": "到庄月明文化中心 4 楼，找冰室的招牌。这里和楼下的咖啡店是两家店。",
    "focus": "50% 48%",
    "credit": {
      "title": "Hong Kong milk tea.jpg",
      "author": "K.C. Tang",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Hong_Kong_milk_tea.jpg"
    },
    "menu": "https://catering.hku.hk/en/eateries/hkdaily/",
    "group": "咖啡饮品",
    "dish": "港式奶茶 · 与剧场同楼的冰室",
    "site": "庄月明文娱中心",
    "real": false,
    "restricted": false
  },
  {
    "id": "food-subway",
    "name": "Subway",
    "en": "邵逸夫平台",
    "x": 545,
    "y": 313,
    "hint": "小食亭在中山阶附近的平台上，与另一家三文治亭相邻。",
    "tip": "到中山阶上方找邵逸夫平台的小食亭。注意本部的邵逸夫楼和百周年的逸夫教学楼位置不同。",
    "focus": "50% 48%",
    "credit": {
      "title": "Sandwich from Subway.jpg",
      "author": "Aerous",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Sandwich_from_Subway.jpg"
    },
    "menu": "https://catering.hku.hk/en/eateries/COII/",
    "group": "轻食",
    "dish": "长面包三文治 · 可选馅料的连锁店",
    "site": "邵逸夫平台",
    "real": false,
    "restricted": false
  },
  {
    "id": "food-club",
    "name": "The Sandwich Club",
    "en": "Kiosk by The Sandwich Club · 邵逸夫平台",
    "x": 545,
    "y": 313,
    "hint": "小食亭在黄丽松讲堂附近，旁边还有 Subway。",
    "tip": "先找邵逸夫平台。若从图书馆过来，可用中山阶定位，再找小食亭的标志。",
    "focus": "50% 48%",
    "credit": {
      "title": "Ham and cheese sandwich (1).jpg",
      "author": "jeffreyw",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Ham_and_cheese_sandwich_(1).jpg"
    },
    "menu": "https://catering.hku.hk/en/eateries/COIII/",
    "group": "轻食",
    "dish": "三文治 · 也卖便当的露天小食亭",
    "site": "邵逸夫平台",
    "real": false,
    "restricted": false
  },
  {
    "id": "food-kebab",
    "name": "27 Kebab House",
    "en": "方树泉文娱中心 1/F",
    "x": 713,
    "y": 185,
    "hint": "这家主打清真食物，位于太古楼内。",
    "tip": "先到方树泉文娱中心。烤肉在 1 楼，聚英臺在 2 楼。",
    "focus": "50% 48%",
    "credit": {
      "title": "Döner kebab.jpg",
      "author": "de:Benutzer:Wollschaf",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "source": "https://commons.wikimedia.org/wiki/File:D%C3%B6ner_kebab.jpg"
    },
    "menu": "https://catering.hku.hk/en/eateries/halalcorner/",
    "group": "餐厅",
    "dish": "烤肉夹饼 · 店名以 27 开头",
    "site": "方树泉文娱中心",
    "real": false,
    "restricted": false
  },
  {
    "id": "food-oori",
    "name": "OORI HANSIK",
    "en": "综合大楼 G/F · G01",
    "x": 322,
    "y": 258,
    "hint": "旁边是台式饮品店，三家相邻小店里它的铺号最小。",
    "tip": "到综合大楼地下找 G01。隔壁依次是台台果腹和星巴克。",
    "focus": "50% 48%",
    "credit": {
      "title": "Korean Chicken.jpg",
      "author": "Douglas Paul Perkins",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Korean_Chicken.jpg"
    },
    "menu": "https://catering.hku.hk/en/eateries/COBG01/",
    "group": "餐厅",
    "dish": "炸鸡 · 韩式热食小店",
    "site": "综合大楼",
    "real": false,
    "restricted": false
  },
  {
    "id": "food-nook",
    "name": "Vending Nook",
    "en": "综合大楼 G/F · G05–G06",
    "x": 322,
    "y": 258,
    "hint": "紧靠综合大楼的三家餐饮店。",
    "tip": "在综合大楼地下找 G05 和 G06 号铺。这里是自助售卖区，实际库存以机器为准。",
    "focus": "50% 48%",
    "credit": {
      "title": "Japanese rice balls (onigiri).jpg",
      "author": "tednmiki",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Japanese_rice_balls_(onigiri).jpg"
    },
    "menu": "https://catering.hku.hk/en/eateries/COBG05/",
    "group": "自助",
    "dish": "日式饭团 · 两个相邻铺位的售卖区",
    "site": "综合大楼",
    "real": false,
    "restricted": false
  },
  {
    "id": "food-bijas",
    "name": "素食 BIJAS",
    "en": "BIJAS Vegetarian · 逸夫教学楼 G/F",
    "x": 167,
    "y": 205,
    "hint": "店在百周年校园北边，靠近访客中心。",
    "tip": "找逸夫教学楼 G 层。记住这里除了素食，还有果汁和咖啡可选。",
    "focus": "50% 48%",
    "credit": {
      "title": "Glass of Fresh Orange Juice.jpg",
      "author": "Rebeloasisx",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Glass_of_Fresh_Orange_Juice.jpg"
    },
    "menu": "https://catering.hku.hk/en/eateries/CCOutletD/",
    "group": "咖啡饮品",
    "dish": "鲜榨果汁 · 也卖中式素食",
    "site": "逸夫教学楼",
    "real": false,
    "restricted": false
  },
  {
    "id": "food-hub",
    "name": "Vending Hub",
    "en": "庄月明文娱中心 G/F",
    "x": 650,
    "y": 306,
    "hint": "在 so330 楼下，还能买到罐装饮品。",
    "tip": "到庄月明文娱中心地下找自助售卖区。这里与综合大楼的 Vending Nook 分属校园两端。",
    "focus": "50% 48%",
    "credit": {
      "title": "Bento 20210305 114446.jpg",
      "author": "Ka23 13",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Bento_20210305_114446.jpg"
    },
    "menu": "https://catering.hku.hk/en/eateries/CYMGF/",
    "group": "自助",
    "dish": "日式热便当 · 文娱中心的售卖区",
    "site": "庄月明文娱中心",
    "real": false,
    "restricted": false
  },
  {
    "id": "food-bridge",
    "name": "The Good Bridge",
    "en": "赛马会教学楼 4/F",
    "x": 199,
    "y": 255,
    "hint": "在百周年校园靠山一侧，比米线店高几层。",
    "tip": "校方目录标示为教职员餐厅。学生开放时段可能有调整，到访前请查店方最新安排。",
    "focus": "50% 48%",
    "credit": {
      "title": "Pain au Chocolat.jpg",
      "author": "Andre lleo",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Pain_au_Chocolat.jpg"
    },
    "menu": "https://catering.hku.hk/en/eateries/bridge/",
    "group": "限定",
    "dish": "咖啡配酥点 · 教职员餐厅",
    "site": "赛马会教学楼",
    "real": false,
    "restricted": true
  },
  {
    "id": "food-ming",
    "name": "Ming Pavilion",
    "en": "Senior Common Room · Ming Pavilion · 梁銶琚楼 14/F",
    "x": 647,
    "y": 243,
    "hint": "高楼能望向维港，附近是钮鲁诗楼和太古桥。",
    "tip": "在梁銶琚楼 14 楼，属于 Senior Common Room。限会员及符合规定的来宾使用。",
    "focus": "50% 48%",
    "credit": {
      "title": "Shrimp dumplings 蝦餃 Tim Ho Wan, the Dim-Sum Specialists, Sham Shui Po 添好運點心專門店, 深水埗 SML.20120820.G12.00091 (7885001908).jpg",
      "author": "See-ming Lee from Hong Kong SAR, China",
      "license": "CC BY-SA 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Shrimp_dumplings_%E8%9D%A6%E9%A4%83_Tim_Ho_Wan%2C_the_Dim-Sum_Specialists%2C_Sham_Shui_Po_%E6%B7%BB%E5%A5%BD%E9%81%8B%E9%BB%9E%E5%BF%83%E5%B0%88%E9%96%80%E5%BA%97%2C_%E6%B7%B1%E6%B0%B4%E5%9F%97_SML.20120820.G12.00091_(7885001908).jpg"
    },
    "menu": "https://catering.hku.hk/en/eateries/SCR/",
    "group": "限定",
    "dish": "虾饺 · 会员会所的中餐厅",
    "site": "梁銶琚楼",
    "real": false,
    "restricted": true
  },
  {
    "id": "food-cafe",
    "name": "Café 1951",
    "en": "Senior Common Room · Café 1951 · 梁銶琚楼 15/F",
    "x": 647,
    "y": 243,
    "hint": "与 Ming Pavilion 同一栋楼，比中餐厅高一层。",
    "tip": "在梁銶琚楼 15 楼，属于 Senior Common Room。限会员及符合规定的来宾使用。",
    "focus": "50% 48%",
    "credit": {
      "title": "Cappucino with coloured latte art.jpg",
      "author": "Jazzbobrown",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Cappucino_with_coloured_latte_art.jpg"
    },
    "menu": "https://catering.hku.hk/en/eateries/SCR/",
    "group": "限定",
    "dish": "咖啡 · 以年份命名的会所咖啡厅",
    "site": "梁銶琚楼",
    "real": false,
    "restricted": true
  }
];

// These photos stay at HKU. This optional set never enters the offline deck.
const ALBUMS=[
  {id:'album-su',name:'综合大楼',en:'Composite Building',abbr:'COB',x:322,y:258,
   album:'https://www.estates.hku.hk/newmap/su.html',
   hint:'与李国贤堂相连，地下有台式饮品、韩式小店及星巴克。',
   tip:'综合大楼在黄克竞楼以西、周亦卿楼以东。沿大学街找 COB，李国贤堂就在旁边。'},
  {id:'album-psl',name:'包兆龙楼',en:'Pao Siu Loong Building',abbr:'PS PSL',x:487,y:103,
   album:'https://www.estates.hku.hk/newmap/psl.html',
   hint:'这座老楼在本部大楼的正门附近，紧邻孔庆荧楼。',
   tip:'般咸道南面有两座相邻的低楼。面向地图，左边是包兆龙楼，右边是孔庆荧楼。'},
  {id:'album-gh',name:'研究生堂',en:'Graduate House · The Jockey Club Building',abbr:'GH 赛马会楼 王赓武讲堂',x:488,y:377,
   album:'https://www.estates.hku.hk/newmap/gh.html',
   hint:'大学道在这组建筑旁回弯，旁边还有王赓武讲堂。',
   tip:'从厉树雄科学馆往南，在大学道回弯处找研究生堂。这里的赛马会楼属于研究生堂建筑群，和百周年校园的赛马会教学楼分处两地。'},
  {id:'album-rb',name:'柏立基学院',en:'Robert Black College',abbr:'RBC',x:657,y:411,
   album:'https://www.estates.hku.hk/newmap/rb.html',
   hint:'它在明华综合大楼上方的山坡，邻近校长寓所。',
   tip:'沿大学道上段找柏立基学院。它在梅堂的西南面，继续往东才到大学道一号。'}
];
