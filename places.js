// Coordinates in metres from the north-west corner of assets/campus.svg.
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
  },
  {
    "id": "hung",
    "name": "孔庆荧楼",
    "en": "Hung Hing Ying Building",
    "x": 552,
    "y": 97,
    "focus": "52% 45%",
    "hint": "小圆顶朝向本部大楼，楼的另一侧就是般咸道。",
    "tip": "从本部大楼正面向北看，圆顶和白柱就是孔庆荧楼。沿般咸道走时，可以用它辨认本部大楼一带。",
    "credit": {
      "title": "Hung Hing Ying Building hku.JPG",
      "author": "Tksteven",
      "license": "CC BY-SA 2.5",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5/",
      "source": "https://commons.wikimedia.org/wiki/File:Hung_Hing_Ying_Building_hku.JPG"
    }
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
    }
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
    }
  },
  {
    "id": "heritage",
    "name": "逸夫苑",
    "en": "Run Run Shaw Heritage House",
    "x": 201,
    "y": 186,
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
  }
];
