import { TopicItem, Badge } from "../types";

export const BADGES_DATA: Badge[] = [
  {
    id: "body_explorer",
    name: "Hiệp Sĩ Cơ Thể",
    description: "Nắm vững các thay đổi sinh học tuổi dậy thì và tự tin chăm sóc bản thân.",
    icon: "HeartHandshake",
    color: "from-amber-500 to-orange-500",
    requiredExp: 100,
    category: "anatomy",
  },
  {
    id: "hygiene_master",
    name: "Bậc Thầy Chăm Sóc",
    description: "Thực hành vệ sinh cá nhân, chăm sóc da và sức khỏe vùng kín khoa học.",
    icon: "Sparkles",
    color: "from-cyan-500 to-blue-500",
    requiredExp: 250,
    category: "anatomy",
  },
  {
    id: "emotion_pilot",
    name: "Chuyên Gia Cảm Xúc",
    description: "Nhận biết và điều hòa tâm trạng khi hormone tuổi dậy thì biến đổi.",
    icon: "SmilePlus",
    color: "from-emerald-500 to-teal-600",
    requiredExp: 450,
    category: "psychology",
  },
  {
    id: "boundary_shield",
    name: "Lá Chắn Ranh Giới",
    description: "Thông thạo Quy tắc 5 ngón tay, tôn trọng vùng đồ bơi và dũng cảm nói 'KHÔNG'.",
    icon: "ShieldCheck",
    color: "from-indigo-500 to-blue-600",
    requiredExp: 700,
    category: "safety",
  },
  {
    id: "consent_pro",
    name: "Sứ Giả Tôn Trọng",
    description: "Hiểu sâu sắc về sự đồng thuận (Consent), xây dựng tình bạn lành mạnh.",
    icon: "HandHeart",
    color: "from-pink-500 to-rose-600",
    requiredExp: 1000,
    category: "relationship",
  },
  {
    id: "cyber_guardian",
    name: "Hiệp Sĩ Không Gian Mạng",
    description: "Bảo vệ thông tin cá nhân, phòng tránh bẫy mạng và quấy rối trực tuyến.",
    icon: "GlobeLock",
    color: "from-violet-500 to-purple-600",
    requiredExp: 1400,
    category: "digital",
  },
  {
    id: "grow_ambassador",
    name: "Đại Sứ Trưởng Thành FPT",
    description: "Hoàn thành toàn bộ lộ trình kiến thức và đạt mốc trưởng thành tự tin vững vàng!",
    icon: "Award",
    color: "from-amber-400 via-orange-500 to-red-500",
    requiredExp: 2000,
    category: "master",
  },
];

export const TOPICS_DATA: TopicItem[] = [
  // KHỐI 6
  {
    id: "g6_puberty_body",
    grade: 6,
    title: "Kỳ Diệu Tuổi Dậy Thì: Cơ Thể Em Đang Lớn Lên",
    shortDesc: "Khám phá nguyên nhân khoa học đằng sau sự phát triển chiều cao, vỡ giọng, ngực nở và lông mao.",
    category: "body",
    icon: "Activity",
    readTime: "4 phút",
    expReward: 60,
    bannerColor: "bg-gradient-to-r from-orange-500 to-amber-500 text-white",
    overview:
      "Tuổi dậy thì (thường từ 10-14 tuổi) là giai đoạn tuyến yên phát tín hiệu giải phóng hormone tăng trưởng và hormone giới tính (Estrogen ở nữ, Testosterone ở nam). Cơ thể bắt đầu có những bước chuyển mình kỳ diệu để chuẩn bị cho giai đoạn trưởng thành.",
    keyPoints: [
      {
        title: "Tăng vọt chiều cao & cơ bắp",
        description: "Xương dài ra nhanh chóng, cân nặng và vóc dáng thay đổi rõ nét.",
        tip: "Ngủ đủ 8-9 tiếng mỗi đêm trước 22h để hormone tăng trưởng GH tiết ra nhiều nhất!",
      },
      {
        title: "Sự thay đổi đặc trưng",
        description:
          "Ở bạn nữ: Tuyến vú bắt đầu nhú, hông mở rộng, xuất hiện lông mu và lông nách. Ở bạn nam: Tinh hoàn phát triển, vỡ giọng (giọng ồm hơn), vai rộng ra và có thể có ria mép.",
      },
      {
        title: "Mỗi người có nhịp độ riêng",
        description: "Có bạn dậy thì sớm hơn (10 tuổi), có bạn muộn hơn (14-15 tuổi). Tất cả đều hoàn toàn bình thường!",
        tip: "Tuyệt đối không so sánh hay chọc ghẹo ngoại hình của bạn bè (Body Shaming).",
      },
    ],
    scientificMythVsFact: {
      myth: "Dậy thì muộn hơn các bạn trong lớp là bị bệnh hoặc bất thường?",
      fact: "KHÔNG ĐÚNG! Mỗi người có 'đồng hồ sinh học' và gen di truyền riêng. Chậm hơn 1-2 năm là rất phổ biến.",
      explanation: "Chỉ cần em ăn uống cân bằng, tập luyện thể thao và ngủ đủ giấc, cơ thể sẽ tự động phát triển đúng thời điểm.",
    },
    safetyRule: {
      title: "Tôn trọng cơ thể chính mình",
      action: "Yêu thương sự thay đổi của bản thân, mặc trang phục thoải mái, vừa vặn và không mặc áo lót/quần lót quá chật.",
    },
    recommendedGameId: "quiz",
  },
  {
    id: "g6_daily_hygiene",
    grade: 6,
    title: "Vệ Sinh Cơ Thể & Chăm Sóc Vùng Riêng Tư",
    shortDesc: "Bí kíp xử lý mùi mồ hôi, chăm sóc da mụn và vệ sinh cơ quan sinh dục đúng cách mỗi ngày.",
    category: "hygiene",
    icon: "Sparkles",
    readTime: "5 phút",
    expReward: 60,
    bannerColor: "bg-gradient-to-r from-cyan-600 to-blue-500 text-white",
    overview:
      "Khi dậy thì, tuyến mồ hôi dầu và tuyến bã nhờn hoạt động mạnh mẽ hơn gấp 3 lần. Vệ sinh đúng cách giúp em luôn sạch sẽ, thơm tho, tự tin hòa nhập và ngăn ngừa viêm nhiễm.",
    keyPoints: [
      {
        title: "Xử lý mùi cơ thể & da mụn",
        description: "Tắm rửa mỗi ngày sau khi chơi thể thao, dùng lăn khử mùi nhẹ dịu và rửa mặt bằng sữa rửa mặt phù hợp 2 lần/ngày.",
        tip: "Không tự ý nặn mụn bằng tay bẩn để tránh nhiễm trùng và để lại sẹo thâm.",
      },
      {
        title: "Vệ sinh vùng kín cho bạn nữ",
        description: "Rửa nhẹ nhàng bên ngoài bằng nước sạch từ trước ra sau (từ âm hộ về phía hậu môn) để tránh vi khuẩn lây lan.",
        tip: "Luôn lau khô bằng khăn mềm sạch và thay đồ lót khô thoáng mỗi ngày.",
      },
      {
        title: "Vệ sinh vùng kín cho bạn nam",
        description: "Kéo nhẹ bao quy đầu ra sau khi tắm để rửa sạch chất bẩn sinh dục (bựa sinh dục) bằng nước ấm.",
      },
    ],
    scientificMythVsFact: {
      myth: "Dùng xà phòng thơm chà sát mạnh vào vùng kín sẽ càng sạch?",
      fact: "HOÀN TOÀN SAI! Xà phòng có độ kiềm cao phá hủy độ pH tự nhiên và tiêu diệt vi khuẩn có lợi.",
      explanation: "Chỉ cần dùng nước sạch hoặc dung dịch vệ sinh dịu nhẹ chuyên dụng có độ pH phù hợp (3.8 - 4.5 cho nữ).",
    },
    safetyRule: {
      title: "Nguyên tắc đồ lót sạch",
      action: "Chọn đồ lót vải cotton 100% thấm hút mồ hôi, phơi dưới ánh nắng mặt trời và thay mới sau mỗi 6 tháng.",
    },
    recommendedGameId: "true_false",
  },
  {
    id: "g6_first_period_wetdream",
    grade: 6,
    title: "Kinh Nguyệt Đầu Đời & Mộng Tinh: Bình Thường Nhé!",
    shortDesc: "Hiểu đúng về 'ngày đèn đỏ' ở nữ và hiện tượng 'giấc mơ ướt' ở nam để không hoang mang.",
    category: "body",
    icon: "HeartPulse",
    readTime: "5 phút",
    expReward: 70,
    bannerColor: "bg-gradient-to-r from-rose-500 to-pink-600 text-white",
    overview:
      "Kinh nguyệt và Mộng tinh là hai cột mốc sinh lý tự nhiên chứng minh cơ thể em đang vận hành khỏe mạnh. Hãy đón nhận với tâm lý bình tĩnh và tự hào!",
    keyPoints: [
      {
        title: "Hiện tượng kinh nguyệt ở nữ",
        description: "Là lớp niêm mạc tử cung bong ra kèm theo máu thoát ra ngoài âm đạo theo chu kỳ khoảng 28-35 ngày.",
        tip: "Hãy luôn chuẩn bị 1-2 miếng băng vệ sinh trong ngăn nhỏ của ba lô khi đến trường.",
      },
      {
        title: "Cách dùng & thay băng vệ sinh",
        description: "Dán băng vào đáy quần lót, thay sau mỗi 3-4 tiếng kể cả khi lượng máu ít để ngăn ngừa vi khuẩn sinh sôi.",
      },
      {
        title: "Mộng tinh (Giấc mơ ướt) ở nam",
        description: "Là hiện tượng xuất tinh tự nhiên trong lúc ngủ. Đây là cơ chế giải phóng tinh dịch thừa khi cơ thể bắt đầu sản xuất tinh trùng.",
        tip: "Đây KHÔNG phải là bệnh hay hành vi xấu, chỉ cần thay đồ và giặt sạch sẽ vào sáng hôm sau.",
      },
    ],
    scientificMythVsFact: {
      myth: "Đến ngày 'đèn đỏ' thì con gái không được tắm gội hay vận động?",
      fact: "SAI LẦM! Tắm rửa bằng nước ấm giúp cơ thể thoải mái và giảm đau bụng kinh hiệu quả.",
      explanation: "Vận động nhẹ nhàng như đi bộ, yoga còn giúp tăng cường lưu thông máu và giải phóng endorphin giảm đau.",
    },
    safetyRule: {
      title: "Chăm sóc cơ thể chu đáo",
      action: "Ghi chép chu kỳ kinh nguyệt trên sổ hoặc ứng dụng điện thoại để theo dõi sức khỏe và chuẩn bị trước.",
    },
    recommendedGameId: "match",
  },

  // KHỐI 7
  {
    id: "g7_emotional_storm",
    grade: 7,
    title: "Bão Cảm Xúc & Hormone: Thấu Hiểu Tâm Trạng Mình",
    shortDesc: "Tại sao em đôi khi bỗng dưng bực bội, nhạy cảm hay muốn ở một mình? Cách làm chủ cảm xúc tích cực.",
    category: "emotion",
    icon: "Smile",
    readTime: "4 phút",
    expReward: 65,
    bannerColor: "bg-gradient-to-r from-emerald-600 to-teal-500 text-white",
    overview:
      "Sự gia tăng đột biến của hormone cùng sự phát triển mạnh mẽ của vùng não hạnh nhân (Amydala) khiến cảm xúc của tuổi dậy thì dễ bùng nổ, vui buồn thất thường. Đây là trải nghiệm mà bất cứ ai cũng từng trải qua.",
    keyPoints: [
      {
        title: "Nhận diện cơn lốc cảm xúc",
        description: "Cảm giác muốn khẳng định cái tôi, nhạy cảm với lời nhận xét, dễ cáu gắt với người thân.",
        tip: "Quy tắc 5 giây: Khi tức giận, hít sâu thở chậm trong 5 giây trước khi thốt ra lời nói.",
      },
      {
        title: "Kênh xả stress lành mạnh",
        description: "Chơi thể thao (bóng rổ, cầu lông, chạy bộ), nghe nhạc, viết nhật ký, vẽ tranh hoặc chia sẻ với bạn thân.",
      },
      {
        title: "Học cách nói về cảm xúc của mình",
        description: "Dùng câu mở đầu 'Con cảm thấy...' thay vì 'Mẹ luôn luôn...' để giao tiếp hòa nhã với cha mẹ.",
      },
    ],
    scientificMythVsFact: {
      myth: "Người hay buồn bực ở tuổi dậy thì là người khó tính, tính nết hư?",
      fact: "KHÔNG! Đó là do cấu trúc não bộ đang tái tổ chức và nồng độ hormone chưa ổn định.",
      explanation: "Hiểu được điều này giúp em chủ động tìm cách thư giãn thay vì tự trách móc bản thân.",
    },
    safetyRule: {
      title: "Tìm kiếm sự giúp đỡ khi cần",
      action: "Nếu cảm giác buồn bã, lo âu kéo dài trên 2 tuần, hãy tâm sự với phòng tham vấn tâm lý học đường FPT hoặc thầy cô.",
    },
    recommendedGameId: "scenario",
  },
  {
    id: "g7_five_fingers_boundary",
    grade: 7,
    title: "Quy Tắc 5 Ngón Tay & Ranh Giới Cá Nhân",
    shortDesc: "Bảo vệ không gian an toàn của bản thân và tôn trọng ranh giới cơ thể của người khác.",
    category: "boundary",
    icon: "ShieldAlert",
    readTime: "5 phút",
    expReward: 75,
    bannerColor: "bg-gradient-to-r from-indigo-600 to-blue-600 text-white",
    overview:
      "Cơ thể em là của riêng em! Không một ai có quyền chạm vào vùng riêng tư hay làm em cảm thấy khó chịu, sợ hãi, dù là người quen hay người lạ.",
    keyPoints: [
      {
        title: "Ngón cái - Ôm hôn thân mật",
        description: "Dành cho người thân ruột thịt trong gia đình (ông bà, bố mẹ, anh chị em ruột).",
      },
      {
        title: "Ngón trỏ - Nắm tay",
        description: "Dành cho bạn bè cùng lớp, thầy cô giáo khi trò chuyện, học tập.",
      },
      {
        title: "Ngón giữa - Bắt tay",
        description: "Dành cho người quen biết (hàng xóm, bạn của cha mẹ).",
      },
      {
        title: "Ngón áp út - Vẫy tay chào",
        description: "Dành cho người lạ mới gặp lần đầu.",
      },
      {
        title: "Ngón út - Xua tay & Từ chối",
        description: "Dành cho bất kỳ ai có hành vi chạm vào vùng đồ bơi, ép buộc làm điều khó chịu hoặc khiến em bất an.",
      },
    ],
    scientificMythVsFact: {
      myth: "Người lớn quen biết trong họ hàng chạm vào người thì không được từ chối?",
      fact: "SAI HOÀN TOÀN! Em có toàn quyền từ chối mọi cái ôm/chạm nếu em cảm thấy không thoải mái.",
      explanation: "Người lớn tử tế sẽ luôn tôn trọng khi em nói 'Cháu xin phép bắt tay thôi ạ'.",
    },
    safetyRule: {
      title: "Quy tắc ĐÈN ĐỎ - BẢO VỆ VÙNG ĐỒ BƠI",
      action: "Vùng đồ bơi (ngực, mông, giữa hai đùi, miệng) là VÙNG CẤM. Nếu ai chạm vào: HÉT LÊN - BỎ CHẠY - KỂ NGAY!",
    },
    recommendedGameId: "runner",
  },

  // KHỐI 8
  {
    id: "g8_crush_and_friendship",
    grade: 8,
    title: "Tình Bạn Hay Tình Yêu: Rung Động Đầu Đời Trong Sáng",
    shortDesc: "Phân biệt giữa thích một người và tình bạn thân thiết. Giữ gìn những cảm xúc đẹp tuổi học trò.",
    category: "relationship",
    icon: "Sparkle",
    readTime: "5 phút",
    expReward: 75,
    bannerColor: "bg-gradient-to-r from-pink-500 to-orange-500 text-white",
    overview:
      "Có 'crush' hay rung động trước một bạn khác giới/cùng giới là dấu hiệu tâm lý rất đáng yêu ở tuổi 13-14. Quan trọng là em biết cách chăm sóc cảm xúc để cùng nhau tiến bộ trong học tập.",
    keyPoints: [
      {
        title: "Rung động (Crush) là gì?",
        description: "Là cảm giác ngưỡng mộ, thích ở cạnh hoặc muốn gây ấn tượng với một ai đó.",
        tip: "Biến crush thành động lực: Cùng nhau học giỏi, cùng rèn luyện thể thao và hoàn thiện bản thân!",
      },
      {
        title: "Tình bạn khác giới lành mạnh",
        description: "Tôn trọng sở thích, giúp đỡ nhau bài vở, không ghen tuông vô cớ hay cô lập bạn bè.",
      },
      {
        title: "Xử lý khi bị từ chối hoặc chia tay",
        description: "Từ chối không có nghĩa là em kém cỏi. Tôn trọng quyết định của bạn và tiếp tục yêu thương chính mình.",
      },
    ],
    scientificMythVsFact: {
      myth: "Thích một người ở tuổi THCS là hư hỏng hoặc làm hỏng tương lai?",
      fact: "KHÔNG! Cảm xúc rung động là tự nhiên. Quan trọng là hành vi và cách em ứng xử với cảm xúc đó.",
      explanation: "Giữ tình cảm trong sáng, tôn trọng giới hạn lứa tuổi và không để ảnh hưởng đến việc học.",
    },
    safetyRule: {
      title: "Ranh giới tình cảm an toàn",
      action: "Không đi vào phòng kín riêng tư với bạn khác giới, không để tình cảm lấn át các mối quan hệ gia đình, bạn bè.",
    },
    recommendedGameId: "scenario",
  },
  {
    id: "g8_consent_and_peer_pressure",
    grade: 8,
    title: "Sự Đồng Thuận (Consent) & Vượt Qua Áp Lực Bạn Bè",
    shortDesc: "Hiểu thế nào là đồng thuận thực sự, tôn trọng sự từ chối và bản lĩnh khi bị bạn bè lôi kéo.",
    category: "boundary",
    icon: "CheckCircle",
    readTime: "5 phút",
    expReward: 80,
    bannerColor: "bg-gradient-to-r from-purple-600 to-indigo-600 text-white",
    overview:
      "Sự đồng thuận (Consent) là nền tảng của mọi mối quan hệ văn minh. Công thức FRIES: Tự do (Freely given), Có thể rút lại (Reversible), Hiểu rõ (Informed), Hào hứng (Enthusiastic), Cụ thể (Specific).",
    keyPoints: [
      {
        title: "Im lặng KHÔNG phải là đồng ý",
        description: "Nếu đối phương ngập ngừng, nhìn đi chỗ khác hoặc im lặng, đó là 'KHÔNG'. Chỉ có tiếng 'Có' rõ ràng mới là đồng ý.",
      },
      {
        title: "Quyền thay đổi quyết định bất cứ lúc nào",
        description: "Dù đã đồng ý đi chơi hay cầm tay trước đó, em vẫn có quyền nói dừng lại bất cứ lúc nào cảm thấy bất an.",
      },
      {
        title: "Bản lĩnh trước áp lực bạn bè (Peer Pressure)",
        description: "Khi bị thách thức 'Dám xem/thử cái này không, nhát thế?', dũng cảm nói: 'Mình không thích và mình có quyền quyết định!'.",
      },
    ],
    scientificMythVsFact: {
      myth: "Bạn bè thân hoặc người yêu thì không cần hỏi ý kiến trước khi chạm/ôm?",
      fact: "SAI LẦM! Mọi tương tác chạm đều cần sự đồng thuận thoải mái từ cả hai người.",
      explanation: "Hỏi một câu đơn giản: 'Mình ôm bạn một cái nhé?' thể hiện sự lịch thiệp và tôn trọng tối cao.",
    },
    safetyRule: {
      title: "Tự chủ thân thể",
      action: "Không bao giờ để người khác lợi dụng sự 'nể nang' hay 'sợ mất bạn' để ép buộc em vượt qua ranh giới an toàn.",
    },
    recommendedGameId: "quiz",
  },

  // KHỐI 9
  {
    id: "g9_cyber_safety_sexting",
    grade: 9,
    title: "An Toàn Mạng Xã Hội: Phòng Tránh Bẫy 'Ảnh Nhạy Cảm'",
    shortDesc: "Nhận diện chiêu trò tống tiền trên mạng, không chia sẻ hình ảnh nhạy cảm và bảo mật danh tính số.",
    category: "cyber",
    icon: "Shield",
    readTime: "6 phút",
    expReward: 85,
    bannerColor: "bg-gradient-to-r from-red-500 to-rose-600 text-white",
    overview:
      "Không gian mạng không bao giờ quên (Digital Footprint). Bất kỳ hình ảnh nhạy cảm nào được gửi đi, dù trên tin nhắn tự hủy, đều có thể bị chụp màn hình và phát tán ngoài tầm kiểm soát.",
    keyPoints: [
      {
        title: "Quy tắc Vàng: KHÔNG BAO GIỜ gửi ảnh nhạy cảm",
        description: "Dù đối phương là người yêu, bạn thân hay hứa hẹn giữ bí mật. Tuyệt đối không chụp, lưu trữ hay gửi ảnh vùng riêng tư.",
        tip: "Nếu một bức ảnh em không dám chiếu trước cả trường, đừng bao giờ gửi nó qua mạng!",
      },
      {
        title: "Chiêu trò dụ dỗ & tống tiền (Sextortion)",
        description: "Kẻ xấu giả danh bạn cùng tuổi, khen ngợi, tặng quà game để đòi ảnh nhạy cảm, sau đó đe dọa gửi cho cha mẹ/thầy cô để tống tiền.",
      },
      {
        title: "Cách xử lý khi bị đe dọa trên mạng",
        description: "1. KHÔNG gửi thêm tiền/ảnh; 2. CHỤP MÀN HÌNH làm chứng cứ; 3. CHẶN tài khoản; 4. BÁO NGAY cho cha mẹ, thầy cô hoặc công an.",
      },
    ],
    scientificMythVsFact: {
      myth: "Dùng chế độ tin nhắn tự biến mất (Vanish mode) thì gửi ảnh nhạy cảm là an toàn?",
      fact: "CỰC KỲ NGUY HIỂM! Người nhận hoàn toàn có thể dùng máy khác chụp lại màn hình mà em không hề biết.",
      explanation: "Không có bức ảnh số nào là an toàn 100% khi đã rời khỏi thiết bị của em.",
    },
    safetyRule: {
      title: "Đường dây nóng hỗ trợ 24/7",
      action: "Lưu ngay số Tổng đài Quốc gia Bảo vệ Trẻ em: 111 (miễn phí) hoặc Trung tâm An toàn Mạng Quốc gia khi cần giúp đỡ.",
    },
    recommendedGameId: "true_false",
  },
  {
    id: "g9_abuse_prevention_advocate",
    grade: 9,
    title: "Phòng Chống Xâm Hại & Tự Bảo Vệ Tuổi Vị Thành Niên",
    shortDesc: "Nhận biết các hình thức quấy rối, kỹ năng tự vệ, bảo vệ bạn bè và xây dựng lối sống lành mạnh.",
    category: "safety",
    icon: "AlertTriangle",
    readTime: "6 phút",
    expReward: 90,
    bannerColor: "bg-gradient-to-r from-amber-600 to-red-600 text-white",
    overview:
      "Xâm hại không chỉ là bạo lực thể xác mà còn bao gồm lời nói khiếm nhã, nhìn chằm chằm quấy rối, ép xem văn hóa phẩm đồi trụy. Học cách nhận diện và dũng cảm lên tiếng là sức mạnh bảo vệ em và mọi người.",
    keyPoints: [
      {
        title: "4 Dấu hiệu xâm hại tình dục",
        description: "1. Nhìn (Nhìn vào vùng đồ bơi); 2. Nói (Kể chuyện bậy, bình phẩm cơ thể); 3. Chạm (Đụng chạm cơ thể); 4. Ép buộc/Đe dọa.",
      },
      {
        title: "Kỹ năng thoát hiểm 3 bước (NO - GO - TELL)",
        description: "NÓI 'KHÔNG' dứt khoát -> RỜI KHỎI nơi nguy hiểm ngay lập tức -> KỂ LẠI cho người lớn tin cậy.",
      },
      {
        title: "Sức khỏe sinh sản & Tương lai tươi sáng",
        description: "Quan hệ tình dục sớm khi cơ thể và tâm lý chưa sẵn sàng mang lại nguy cơ mang thai ngoài ý muốn, bệnh lây truyền qua đường tình dục (STIs) và sang chấn tâm lý.",
      },
    ],
    scientificMythVsFact: {
      myth: "Bị quấy rối là do ăn mặc hoặc do bản thân không cẩn thận?",
      fact: "HOÀN TOÀN SAI! Nạn nhân KHÔNG BAO GIỜ có lỗi. Lỗi 100% thuộc về kẻ có hành vi xâm hại.",
      explanation: "Đừng bao giờ cảm thấy tội lỗi hay xấu hổ. Hãy tự tin lên tiếng để kẻ xấu bị xử lý theo pháp luật.",
    },
    safetyRule: {
      title: "Bí mật an toàn vs Bí mật độc hại",
      action: "Bí mật làm em sợ hãi, bứt rứt, lo lắng là 'BÍ MẬT ĐỘC HẠI'. Hãy phá vỡ sự im lặng và kể ngay với thầy cô!",
    },
    recommendedGameId: "scenario",
  },
];

export const DAILY_FACTS = [
  {
    fact: "Trong giai đoạn dậy thì, mỗi bạn có thể cao thêm từ 8 - 12 cm/năm nhờ hormone tăng trưởng tiết ra nhiều nhất từ 22h - 2h sáng!",
    author: "Khoa học Dậy thì FPT",
    category: "Sinh học",
  },
  {
    fact: "Não bộ con người chỉ thực sự hoàn thiện vùng vỏ não trước trán (kiểm soát cảm xúc và quyết định) vào khoảng 25 tuổi!",
    author: "Tâm lý Lứa tuổi",
    category: "Não bộ",
  },
  {
    fact: "Tổng đài 111 là số điện thoại Quốc gia Bảo vệ Trẻ em tại Việt Nam, trực 24/7 và hoàn toàn miễn phí cước gọi!",
    author: "Kỹ năng An toàn",
    category: "Pháp luật & An toàn",
  },
  {
    fact: "Cơ thể con người có hơn 2-4 triệu tuyến mồ hôi. Vệ sinh sạch sẽ và thay đồ lót mỗi ngày giúp ngăn ngừa 99% vi khuẩn gây mùi!",
    author: "Chăm sóc Cá nhân",
    category: "Vệ sinh",
  },
];
