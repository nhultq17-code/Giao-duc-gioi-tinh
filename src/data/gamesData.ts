import { QuizQuestion, TrueFalseCard, MatchPair, ScenarioItem, MemoryFactCard } from "../types";

// 1. QUIZ QUESTIONS
export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q1",
    grade: 6,
    category: "Cơ thể dậy thì",
    question: "Nguyên nhân chính dẫn đến những thay đổi thể chất vượt bậc ở tuổi dậy thì là gì?",
    options: [
      "Do tuyến yên tiết ra hormone tăng trưởng và hormone giới tính",
      "Do thời tiết và khí hậu thay đổi",
      "Do xem nhiều phim ảnh trên mạng xã hội",
      "Do ăn quá nhiều đồ ngọt hàng ngày",
    ],
    correctIndex: 0,
    explanation:
      "Chính xác! Tuyến yên ở não chỉ huy buồng trứng (ở nữ) tiết Estrogen và tinh hoàn (ở nam) tiết Testosterone, kích hoạt sự phát triển toàn diện của cơ thể.",
    tip: "Ngủ đủ giấc giúp tuyến yên hoạt động tối ưu nhất nhé!",
  },
  {
    id: "q2",
    grade: 6,
    category: "Vệ sinh cá nhân",
    question: "Bạn nữ nên thay băng vệ sinh sau bao lâu trong những ngày kinh nguyệt?",
    options: [
      "Chỉ cần thay 1 lần duy nhất vào cuối ngày",
      "Sau mỗi 3 - 4 tiếng, kể cả khi lượng máu ít",
      "Khi nào băng vệ sinh tràn ra ngoài mới thay",
      "Thay sau mỗi 12 tiếng để tiết kiệm",
    ],
    correctIndex: 1,
    explanation:
      "Chuẩn xác! Môi trường ẩm ướt là nơi vi khuẩn sinh sôi rất nhanh sau 3-4 tiếng. Thay băng định kỳ giúp ngăn ngừa viêm nhiễm và mùi hôi.",
    tip: "Luôn mang theo túi nhỏ đựng băng vệ sinh dự phòng trong ba lô.",
  },
  {
    id: "q3",
    grade: 7,
    category: "Ranh giới an toàn",
    question: "Theo 'Quy tắc 5 ngón tay', ngón út đại diện cho hành động nào khi gặp người có hành vi bất an?",
    options: [
      "Ôm thật chặt để làm hòa",
      "Bắt tay chào hỏi lịch sự",
      "Xua tay từ chối, hét to và bỏ chạy nếu bị chạm vào vùng đồ bơi",
      "Nắm tay đi theo người đó",
    ],
    correctIndex: 2,
    explanation:
      "Tuyệt vời! Ngón út là lá chắn bảo vệ em: Xua tay, nói 'KHÔNG' dứt khoát và báo ngay cho người lớn đáng tin cậy.",
    tip: "Không ai có quyền yêu cầu em giữ bí mật về những hành vi khiến em sợ hãi.",
  },
  {
    id: "q4",
    grade: 7,
    category: "Tâm lý dậy thì",
    question: "Khi cảm thấy tức giận, thất vọng hoặc bực bội vô cớ, cách giải tỏa nào là khoa học và lành mạnh nhất?",
    options: [
      "Đập phá đồ đạc và la hét vào mặt người khác",
      "Nhịn ăn và giam mình trong phòng tối cả ngày",
      "Hít thở sâu, đi bộ, chơi thể thao hoặc viết nhật ký chia sẻ",
      "Lên mạng xã hội đăng bài nói xấu bạn bè",
    ],
    correctIndex: 2,
    explanation:
      "Rất chính xác! Vận động thể chất kích thích não bộ tiết endorphin và dopamine giúp xoa dịu cơn giận một cách tự nhiên.",
    tip: "Áp dụng quy tắc 5 giây: Đếm từ 1 đến 5 trước khi phản ứng.",
  },
  {
    id: "q5",
    grade: 8,
    category: "Sự đồng thuận (Consent)",
    question: "Thế nào là 'Sự đồng thuận' (Consent) thực sự trong giao tiếp và các mối quan hệ?",
    options: [
      "Đối phương im lặng không nói gì tức là đã đồng ý",
      "Sự đồng ý tự nguyện, thoải mái, không bị ép buộc và có thể thay đổi bất cứ lúc nào",
      "Đã đồng ý một lần thì vĩnh viễn phải đồng ý mọi lần sau",
      "Chỉ cần một người thích là đủ, người kia phải chiều theo",
    ],
    correctIndex: 1,
    explanation:
      "Chính xác tuyệt đối! Công thức đồng thuận: Tự nguyện + Rõ ràng + Thoải mái + Có quyền rút lại bất kỳ lúc nào.",
    tip: "Tôn trọng từ chối của người khác là biểu hiện của người trưởng thành văn minh.",
  },
  {
    id: "q6",
    grade: 8,
    category: "Tình bạn & Tình yêu",
    question: "Biểu hiện nào sau đây chứng minh một mối quan hệ tình bạn/tình cảm tuổi học trò là LÀNH MẠNH?",
    options: [
      "Kiểm soát mật khẩu mạng xã hội và cấm bạn chơi với người khác",
      "Bắt bạn phải chi tiền mua quà đắt tiền để chứng minh tình cảm",
      "Cùng nhau tiến bộ trong học tập, tôn trọng sở thích và không gian riêng của nhau",
      "Rủ nhau trốn học đi chơi ở những nơi vắng vẻ",
    ],
    correctIndex: 2,
    explanation:
      "Quá chuẩn! Tình bạn đẹp là chỗ dựa tinh thần, giúp nhau hoàn thiện bản thân và cùng nhau học tập tốt.",
    tip: "Mối quan hệ tốt đẹp không bao giờ bắt em phải đánh đổi việc học hay gia đình.",
  },
  {
    id: "q7",
    grade: 9,
    category: "An toàn mạng",
    question: "Nếu có một người bạn quen qua mạng yêu cầu em gửi ảnh chụp cơ thể nhạy cảm để 'chứng minh tình cảm', em nên làm gì?",
    options: [
      "Chụp ảnh rồi dùng hiệu ứng che mặt để gửi",
      "Gửi ngay vì sợ người đó giận và nghỉ chơi",
      "Tuyệt đối KHÔNG gửi, chụp màn hình tin nhắn, chặn tài khoản và báo với cha mẹ/thầy cô",
      "Chuyển tiếp yêu cầu đó cho bạn thân trong lớp",
    ],
    correctIndex: 2,
    explanation:
      "Xuất sắc! Bất kỳ bức ảnh nào gửi lên không gian mạng đều có nguy cơ bị phát tán và tống tiền (Sextortion). Tuyệt đối không gửi!",
    tip: "Nhớ số Tổng đài Quốc gia 111 luôn sẵn sàng hỗ trợ bảo vệ trẻ em 24/7.",
  },
  {
    id: "q8",
    grade: 9,
    category: "Tự bảo vệ",
    question: "Số điện thoại của Tổng đài Quốc gia Bảo vệ Trẻ em tại Việt Nam là gì?",
    options: ["113", "114", "111", "115"],
    correctIndex: 2,
    explanation:
      "Chính xác! 111 là số điện thoại miễn phí, trực 24/7 của Tổng đài Quốc gia Bảo vệ Trẻ em Việt Nam.",
    tip: "Hãy lưu số 111 vào danh bạ điện thoại của em ngay hôm nay nhé!",
  },
];

// 2. TRUE OR FALSE CARDS
export const TRUE_FALSE_CARDS: TrueFalseCard[] = [
  {
    id: "tf1",
    grade: 6,
    statement: "Mụn trứng cá ở tuổi dậy thì là do ở bẩn, chỉ cần cậy nặn thật mạnh là sẽ hết.",
    isTrue: false,
    explanation: "SAI! Mụn hình thành do tuyến bã nhờn tăng tiết và vi khuẩn P.acnes. Tự ý cậy nặn bằng tay bẩn sẽ gây viêm nhiễm, lây lan và để lại sẹo lõm.",
    category: "Vệ sinh da",
  },
  {
    id: "tf2",
    grade: 6,
    statement: "Mộng tinh (xuất tinh trong giấc ngủ) là hiện tượng sinh lý bình thường, chứng tỏ cơ thể nam giới bắt đầu sản xuất tinh trùng.",
    isTrue: true,
    explanation: "ĐÚNG! Đây là cơ chế xả bớt lượng tinh dịch dư thừa tự nhiên của cơ thể. Bạn nam không cần lo lắng hay xấu hổ.",
    category: "Sinh học nam",
  },
  {
    id: "tf3",
    grade: 7,
    statement: "Người thân trong gia đình hoặc bạn bè thân thiết có quyền chạm vào vùng đồ bơi của em bất cứ lúc nào.",
    isTrue: false,
    explanation: "SAI! Vùng đồ bơi là bất khả xâm phạm. Trừ khi bác sĩ khám bệnh có sự chứng kiến của cha mẹ, không ai được phép chạm vào.",
    category: "Ranh giới cơ thể",
  },
  {
    id: "tf4",
    grade: 7,
    statement: "Nói 'KHÔNG' khi ai đó rủ rê làm việc mình không thích là hành vi dũng cảm và biết tôn trọng bản thân.",
    isTrue: true,
    explanation: "ĐÚNG! Kỹ năng từ chối (Refusal skills) là lá chắn quan trọng nhất giúp em tránh xa các rủi ro nguy hiểm.",
    category: "Kỹ năng sống",
  },
  {
    id: "tf5",
    grade: 8,
    statement: "Nếu hai người đã là người yêu thì không cần hỏi ý kiến khi muốn cầm tay, ôm hay hôn.",
    isTrue: false,
    explanation: "SAI! Dù ở bất kỳ mối quan hệ nào, sự đồng thuận tự nguyện của cả hai bên tại thời điểm đó luôn là điều bắt buộc.",
    category: "Đồng thuận",
  },
  {
    id: "tf6",
    grade: 8,
    statement: "Tình bạn khác giới có thể giúp các bạn học sinh thấu hiểu tâm lý của giới kia và hỗ trợ nhau học tập tốt hơn.",
    isTrue: true,
    explanation: "ĐÚNG! Tình bạn khác giới lành mạnh giúp mở rộng thế giới quan và trau dồi kỹ năng giao tiếp xã hội.",
    category: "Tình bạn",
  },
  {
    id: "tf7",
    grade: 9,
    statement: "Ảnh gửi trong chế độ tin nhắn 'tự biến mất' (Vanish mode) thì người khác không thể lưu lại được.",
    isTrue: false,
    explanation: "SAI! Người nhận hoàn toàn có thể dùng một chiếc điện thoại khác để chụp lại màn hình mà ứng dụng không hề cảnh báo.",
    category: "An toàn mạng",
  },
  {
    id: "tf8",
    grade: 9,
    statement: "Khi bị bắt nạt trên mạng hoặc đe dọa tống tiền, nạn nhân không bao giờ có lỗi và cần tìm sự trợ giúp ngay.",
    isTrue: true,
    explanation: "ĐÚNG! Thủ phạm là kẻ vi phạm pháp luật. Em hãy mạnh dạn chia sẻ với người lớn tin cậy để được bảo vệ.",
    category: "Phòng chống xâm hại",
  },
];

// 3. MATCHING PAIRS
export const MATCH_PAIRS: MatchPair[] = [
  {
    id: "m1",
    left: "Tuyến yên tiết Estrogen",
    right: "Kích thích ngực nở, xuất hiện kinh nguyệt ở nữ",
    category: "Sinh học",
  },
  {
    id: "m2",
    left: "Tuyến yên tiết Testosterone",
    right: "Phát triển cơ bắp, vỡ giọng, ria mép ở nam",
    category: "Sinh học",
  },
  {
    id: "m3",
    left: "Quy tắc 5 ngón tay - Ngón cái",
    right: "Ôm hôn thân mật người thân ruột thịt",
    category: "Ranh giới",
  },
  {
    id: "m4",
    left: "Quy tắc 5 ngón tay - Ngón út",
    right: "Xua tay, từ chối người lạ có hành vi bất thường",
    category: "Ranh giới",
  },
  {
    id: "m5",
    left: "Tổng đài Quốc gia 111",
    right: "Bảo vệ trẻ em và tư vấn tâm lý miễn phí 24/7",
    category: "An toàn",
  },
  {
    id: "m6",
    left: "Vệ sinh vùng kín đúng cách",
    right: "Rửa nhẹ bằng nước sạch từ trước ra sau",
    category: "Vệ sinh",
  },
];

// 4. SCENARIO ITEMS
export const SCENARIO_ITEMS: ScenarioItem[] = [
  {
    id: "sc1",
    grade: 6,
    title: "Sự Cố Giờ Thể Dục",
    character: "Lan (Lớp 6A2)",
    context: "Trong tiết thể dục chạy bền, Lan bỗng thấy bụng dưới hơi đau quặn và cảm giác ẩm ướt ở đáy quần. Khi vào nhà vệ sinh kiểm tra, Lan phát hiện một vệt máu nhỏ trên quần lót.",
    situation: "Đây là lần đầu tiên Lan gặp hiện tượng này và bạn đang rất lo lắng, sợ hãi không biết phải làm sao.",
    choices: [
      {
        text: "Ngồi khóc một mình trong nhà vệ sinh và trốn luôn tiết học sau",
        isSafe: false,
        feedback: "Khóc và trốn tránh sẽ làm em thêm hoảng loạn và bỏ lỡ sự hỗ trợ cần thiết từ cô giáo.",
        points: 10,
      },
      {
        text: "Bình tĩnh, tìm gặp cô giáo Thể dục hoặc cô Y tế trường FPT để xin băng vệ sinh và được hướng dẫn",
        isSafe: true,
        feedback: "Xuất sắc! Thầy cô và nhân viên y tế trường học luôn chuẩn bị sẵn sàng dụng cụ và kinh nghiệm để hỗ trợ em.",
        points: 50,
      },
      {
        text: "Lấy giấy vệ sinh cứng chà xát thật mạnh vào vùng kín rồi mặc kệ",
        isSafe: false,
        feedback: "Giấy vệ sinh có thể chứa bụi giấy gây xước và kích ứng vùng da nhạy cảm. Em cần dùng băng vệ sinh chuyên dụng.",
        points: 15,
      },
    ],
    expertTakeaway:
      "Kinh nguyệt lần đầu là bước ngoặt đáng tự hào! Hãy luôn giữ 1 chiếc băng vệ sinh trong cặp và tự tin nhờ sự hỗ trợ từ cô giáo hoặc bạn nữ thân thiết.",
  },
  {
    id: "sc2",
    grade: 7,
    title: "Lời Rủ Rê Xem Video 'Lạ'",
    character: "Minh (Lớp 7A3)",
    context: "Trong giờ ra chơi, một nhóm bạn nam cùng lớp tụ tập ở góc cuối hành lang, chuyền tay nhau một chiếc điện thoại đang phát video người lớn với những cảnh nhạy cảm.",
    situation: "Các bạn vẫy tay gọi Minh: 'Ê Minh, lại đây xem cái này hay lắm nè, không xem là đồ con nít nhát cáy!'",
    choices: [
      {
        text: "Tò mò chạy lại xem cùng để không bị chê là nhát",
        isSafe: false,
        feedback: "Xem văn hóa phẩm độc hại ở tuổi này dễ làm sai lệch nhận thức về giới tính và tình dục lành mạnh.",
        points: 10,
      },
      {
        text: "Dứt khoát trả lời: 'Mình không thích xem mấy cái này đâu!' rồi quay về chỗ ngồi đọc sách hoặc chơi cầu lông",
        isSafe: true,
        feedback: "Tuyệt vời! Em đã thể hiện bản lĩnh làm chủ bản thân và không bị áp lực bạn bè lôi kéo.",
        points: 50,
      },
      {
        text: "Đứng quay video các bạn lại để đăng lên Facebook bóc phốt",
        isSafe: false,
        feedback: "Quay lén và phát tán có thể vi phạm quyền riêng tư và làm bùng nổ mâu thuẫn bạo lực học đường.",
        points: 20,
      },
    ],
    expertTakeaway:
      "Bản lĩnh của người trưởng thành thể hiện ở khả năng nói 'KHÔNG' với những thứ độc hại, bất chấp lời thách đố của đám đông.",
  },
  {
    id: "sc3",
    grade: 8,
    title: "Thử Thách 'Gửi Ảnh Đổi Quà Game'",
    character: "Huy (Lớp 8A1)",
    context: "Huy quen một người bạn trên một tựa game online nổi tiếng. Người này tặng Huy nhiều skin súng xịn và thường xuyên nhắn tin khen ngợi Huy.",
    situation: "Hôm nay, người đó nhắn: 'Anh tặng em thẻ game 500k, đổi lại em chụp cho anh một tấm ảnh em đang tắm hoặc không mặc áo nhé, anh chỉ xem một mình thôi.'",
    choices: [
      {
        text: "Chụp ảnh gửi ngay vì người đó đã tặng nhiều đồ xịn trong game",
        isSafe: false,
        feedback: "Cực kỳ nguy hiểm! Đây là cái bẫy điển hình của kẻ xấu để tống tiền và phát tán hình ảnh của em.",
        points: 0,
      },
      {
        text: "Từ chối, chụp lại bằng chứng tin nhắn, chặn tài khoản đó và báo ngay cho cha mẹ",
        isSafe: true,
        feedback: "Quyết định chuẩn mực 100%! Em đã bảo vệ bản thân an toàn trước nguy cơ xâm hại tình dục qua mạng.",
        points: 50,
      },
      {
        text: "Mặc cả đòi thêm thẻ 1 triệu rồi mới gửi",
        isSafe: false,
        feedback: "Không có số tiền nào đánh đổi được danh dự, an toàn thân thể và tâm lý của em.",
        points: 0,
      },
    ],
    expertTakeaway:
      "Kẻ xấu trên mạng thường dùng quà tặng để thao túng tâm lý. Luôn nhớ: KHÔNG BAO GIỜ chia sẻ hình ảnh nhạy cảm với bất kỳ ai!",
  },
  {
    id: "sc4",
    grade: 9,
    title: "Cuộc Hẹn Ở Nơi Vắng Vẻ",
    character: "Mai (Lớp 9A4)",
    context: "Mai và một bạn nam lớp trên đang tìm hiểu nhau được 2 tuần. Hôm nay bạn nam rủ Mai đi xem phim, nhưng sau đó bất ngờ rẽ vào một con đường vắng và muốn đưa Mai vào một căn nhà trọ hoang để 'nói chuyện riêng'.",
    situation: "Mai cảm thấy tim đập nhanh, bất an và sợ hãi trước thái độ khác lạ của bạn nam.",
    choices: [
      {
        text: "Nể bạn và sợ bạn giận nên cứ đi theo vào phòng kín",
        isSafe: false,
        feedback: "Đi vào không gian kín, vắng người với người chưa đủ tin cậy đặt em vào nguy cơ bị xâm hại rất cao.",
        points: 5,
      },
      {
        text: "Nói to dứt khoát: 'Mình muốn ở chỗ đông người!', yêu cầu dừng xe ngay lập tức và đi vào quán nước gần nhất gọi người nhà đón",
        isSafe: true,
        feedback: "Rất thông minh và dũng cảm! Luôn ưu tiên sự an toàn của bản thân lên trên sự nể nang.",
        points: 50,
      },
      {
        text: "Im lặng ngồi khóc và mong người đó tự đổi ý",
        isSafe: false,
        feedback: "Sự im lặng của em có thể bị kẻ xấu hiểu lầm là đồng thuận hoặc dễ bị bắt nạt.",
        points: 10,
      },
    ],
    expertTakeaway:
      "Hãy tin vào trực giác mách bảo. Khi cảm thấy bất an, hãy ngay lập tức di chuyển đến nơi đông người và tìm kiếm sự trợ giúp.",
  },
];

// 5. RUNNER GAME ITEMS
export const RUNNER_ITEMS = [
  {
    id: "r1",
    type: "item_good",
    label: "🛡️ Quy tắc 5 ngón tay",
    points: 20,
    description: "Ranh giới bảo vệ thân thể an toàn!",
  },
  {
    id: "r2",
    type: "item_good",
    label: "🧼 Vệ sinh cá nhân mỗi ngày",
    points: 20,
    description: "Sạch sẽ, thơm tho và tự tin!",
  },
  {
    id: "r3",
    type: "item_good",
    label: "📞 Hotline 111 Bảo vệ Trẻ em",
    points: 30,
    description: "Đường dây trợ giúp miễn phí 24/7!",
  },
  {
    id: "r4",
    type: "item_good",
    label: "🤝 Tôn trọng sự Đồng thuận",
    points: 25,
    description: "Tình bạn văn minh và bình đẳng!",
  },
  {
    id: "r5",
    type: "item_bad",
    label: "⚠️ Bẫy xin ảnh nhạy cảm",
    points: -30,
    description: "Tránh xa kẻ dụ dỗ trên mạng!",
  },
  {
    id: "r6",
    type: "item_bad",
    label: "⚠️ Áp lực bạn bè tiêu cực",
    points: -20,
    description: "Đừng để bị lôi kéo làm việc xấu!",
  },
  {
    id: "r7",
    type: "item_bad",
    label: "⚠️ Chọc ghẹo cơ thể bạn (Body Shaming)",
    points: -25,
    description: "Hành vi xấu cần loại bỏ!",
  },
];

// 6. MEMORY FACT CARDS
export const MEMORY_FACT_CARDS: MemoryFactCard[] = [
  {
    id: "mem1_a",
    pairId: "pair1",
    title: "Hormone GH & Giấc ngủ",
    detail: "Tiết ra nhiều nhất 22h - 2h sáng giúp tăng chiều cao",
    icon: "Moon",
  },
  {
    id: "mem1_b",
    pairId: "pair1",
    title: "Cao lớn vượt trội",
    detail: "Ngủ đủ 8-9 tiếng mỗi đêm",
    icon: "TrendingUp",
  },
  {
    id: "mem2_a",
    pairId: "pair2",
    title: "Quy tắc Đồ bơi",
    detail: "Khu vực riêng tư bất khả xâm phạm",
    icon: "ShieldAlert",
  },
  {
    id: "mem2_b",
    pairId: "pair2",
    title: "Bảo vệ Vùng cấm",
    detail: "Hét to - Chạy nhanh - Kể ngay nếu bị chạm",
    icon: "UserCheck",
  },
  {
    id: "mem3_a",
    pairId: "pair3",
    title: "Tổng đài 111",
    detail: "Bảo vệ Trẻ em Việt Nam",
    icon: "PhoneCall",
  },
  {
    id: "mem3_b",
    pairId: "pair3",
    title: "Miễn phí 24/7",
    detail: "Tư vấn tâm lý & can thiệp khẩn cấp",
    icon: "LifeBuoy",
  },
  {
    id: "mem4_a",
    pairId: "pair4",
    title: "Sự Đồng Thuận (Consent)",
    detail: "Chỉ khi đối phương nói CÓ thoải mái",
    icon: "ThumbsUp",
  },
  {
    id: "mem4_b",
    pairId: "pair4",
    title: "Tôn trọng Ranh giới",
    detail: "Im lặng KHÔNG phải là đồng ý",
    icon: "HeartHandshake",
  },
];
