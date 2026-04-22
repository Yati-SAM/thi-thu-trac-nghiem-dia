const quizData = [
  {
    number: 1,
    question: "Theo tài liệu, ngành dịch vụ chiếm bao nhiêu % trong GDP năm 2024?",
    options: {
      A: "38,9%",
      B: "42,6%",
      C: "50,5%",
      D: "61,5%"
    },
    answer: "B"
  },
  {
    number: 2,
    question: "Nhân tố nào ảnh hưởng đến quy mô, cơ cấu và chất lượng của ngành dịch vụ?",
    options: {
      A: "Vị trí địa lí",
      B: "Đặc điểm dân số",
      C: "Trình độ phát triển kinh tế",
      D: "Lịch sử, văn hóa"
    },
    answer: "C"
  },
  {
    number: 3,
    question: "Hai đầu mối giao thông đường bộ quan trọng nhất nước ta là:",
    options: {
      A: "Đà Nẵng và Cần Thơ",
      B: "Hà Nội và Hải Phòng",
      C: "Hà Nội và TP Hồ Chí Minh",
      D: "TP Hồ Chí Minh và Đà Nẵng"
    },
    answer: "C"
  },
  {
    number: 4,
    question: "Tuyến đường sắt dài nhất nước ta là:",
    options: {
      A: "Hà Nội - Hải Phòng",
      B: "Hà Nội - Lào Cai",
      C: "Bắc - Nam (Thống Nhất)",
      D: "Hà Nội - Lạng Sơn"
    },
    answer: "C"
  },
  {
    number: 5,
    question: "Loại hình vận tải nào có khối lượng vận chuyển và luân chuyển hàng hóa đứng đầu?",
    options: {
      A: "Đường bộ",
      B: "Đường sắt",
      C: "Đường hàng không",
      D: "Đường biển"
    },
    answer: "D"
  },
  {
    number: 6,
    question: "Đến tháng 7/2025, cả nước ta có bao nhiêu cảng biển?",
    options: {
      A: "23 cảng",
      B: "34 cảng",
      C: "12 cảng",
      D: "70 cảng"
    },
    answer: "B"
  },
  {
    number: 7,
    question: "Cảng biển nào được quy hoạch thành cảng trung chuyển quốc tế?",
    options: {
      A: "Cảng Hải Phòng",
      B: "Cảng Đà Nẵng",
      C: "Cảng Vân Phong",
      D: "Cảng Sài Gòn"
    },
    answer: "C"
  },
  {
    number: 8,
    question: "Năm 2025, Việt Nam có bao nhiêu cảng hàng không quốc tế?",
    options: {
      A: "10 cảng",
      B: "12 cảng",
      C: "23 cảng",
      D: "34 cảng"
    },
    answer: "B"
  },
  {
    number: 9,
    question: "Doanh thu bưu chính năm 2024 đạt bao nhiêu?",
    options: {
      A: "32,3 nghìn tỉ đồng",
      B: "38,9 nghìn tỉ đồng",
      C: "42,6 nghìn tỉ đồng",
      D: "50,5 nghìn tỉ đồng"
    },
    answer: "B"
  },
  {
    number: 10,
    question: "Ngày Chuyển đổi số quốc gia là ngày nào?",
    options: {
      A: "09/07",
      B: "10/10",
      C: "20/04",
      D: "16/01"
    },
    answer: "B"
  },
  {
    number: 11,
    question: "Mạng lưới truyền dẫn viễn thông nước ta hội nhập quốc tế qua mấy tuyến cáp quang?",
    options: {
      A: "5 tuyến",
      B: "7 tuyến",
      C: "9 tuyến",
      D: "12 tuyến"
    },
    answer: "B"
  },
  {
    number: 12,
    question: "Vùng nào sau đây có hoạt động nội thương phát triển mạnh?",
    options: {
      A: "Tây Nguyên",
      B: "Trung du và miền núi Bắc Bộ",
      C: "Đông Nam Bộ",
      D: "Bắc Trung Bộ"
    },
    answer: "C"
  },
  {
    number: 13,
    question: "Thị trường xuất khẩu chủ yếu của Việt Nam gồm:",
    options: {
      A: "Hoa Kỳ, Trung Quốc, Hàn Quốc, Nhật Bản",
      B: "Thái Lan, In-đô-nê-xi-a, Nga, Đức",
      C: "Anh, Pháp, Canada, Úc",
      D: "Ấn Độ, Brazil, Ý, Lào"
    },
    answer: "A"
  },
  {
    number: 14,
    question: "Hàng nhập khẩu của nước ta chủ yếu là:",
    options: {
      A: "Hàng tiêu dùng",
      B: "Nông sản thô",
      C: "Tư liệu sản xuất",
      D: "Khoáng sản"
    },
    answer: "C"
  },
  {
    number: 15,
    question: "Ngành du lịch Việt Nam thực sự phát triển từ khi nào?",
    options: {
      A: "Sau năm 1954",
      B: "Sau năm 1975",
      C: "Từ khi tiến hành công cuộc Đổi mới",
      D: "Từ sau năm 2022"
    },
    answer: "C"
  },
  {
    number: 16,
    question: "Ngày truyền thống của ngành du lịch Việt Nam là:",
    options: {
      A: "09/07",
      B: "10/10",
      C: "19/05",
      D: "22/12"
    },
    answer: "A"
  },
  {
    number: 17,
    question: "Sản phẩm du lịch chính của nước ta KHÔNG bao gồm:",
    options: {
      A: "Du lịch biển đảo",
      B: "Du lịch văn hóa",
      C: "Du lịch sinh thái",
      D: "Du lịch thám hiểm vũ trụ"
    },
    answer: "D"
  },
  {
    number: 18,
    question: "Tỷ lệ điểm du lịch ở vùng ven biển chiếm bao nhiêu % cả nước?",
    options: {
      A: "42,6%",
      B: "50%",
      C: "61,5%",
      D: "70%"
    },
    answer: "C"
  },
  {
    number: 19,
    question: "Có bao nhiêu khu du lịch quốc gia đã được công nhận tính đến năm 2023?",
    options: {
      A: "7 khu",
      B: "9 khu",
      C: "61 khu",
      D: "70 khu"
    },
    answer: "B"
  },
  {
    number: 20,
    question: "Khu du lịch nào sau đây thuộc tỉnh Lâm Đồng?",
    options: {
      A: "Sa Pa",
      B: "Tam Đảo",
      C: "Tuyền Lâm",
      D: "Mộc Châu"
    },
    answer: "C"
  },
  {
    number: 21,
    question: "Tại sao khoa học - công nghệ lại làm thay đổi ngành dịch vụ?",
    options: {
      A: "Vì nó làm tăng quy mô dân số",
      B: "Vì nó thay đổi phương thức sản xuất và cung ứng dịch vụ",
      C: "Vì nó giúp mở rộng diện tích lãnh thổ",
      D: "Vì nó làm giảm nhu cầu tiêu dùng của người dân"
    },
    answer: "B"
  },
  {
    number: 22,
    question: "Điểm khác biệt trong định hướng phát triển đường sắt hiện nay là gì?",
    options: {
      A: "Thu hẹp mạng lưới để tiết kiệm chi phí",
      B: "Chỉ tập trung vận chuyển khách du lịch",
      C: "Đầu tư hiện đại hóa và xây dựng đường sắt tốc độ cao",
      D: "Ngừng kết nối với các cảng biển"
    },
    answer: "C"
  },
  {
    number: 23,
    question: "Mạng lưới đường thủy nội địa nước ta phân bố chủ yếu ở đâu?",
    options: {
      A: "Vùng núi cao phía Bắc",
      B: "Các tỉnh Tây Nguyên",
      C: "Đồng bằng sông Hồng và Đồng bằng sông Cửu Long",
      D: "Dọc các cao nguyên miền Trung"
    },
    answer: "C"
  },
  {
    number: 24,
    question: "Vai trò của bưu chính trong giai đoạn hiện nay là gì?",
    options: {
      A: "Chỉ thực hiện nhiệm vụ chuyển phát thư từ truyền thống",
      B: "Trụ cột hỗ trợ phát triển chính phủ số, kinh tế số",
      C: "Thay thế hoàn toàn cho ngành viễn thông",
      D: "Giảm bớt số lượng điểm phục vụ để tăng doanh thu"
    },
    answer: "B"
  },
  {
    number: 25,
    question: "Cơ cấu hàng nhập khẩu phản ánh điều gì về nền kinh tế nước ta?",
    options: {
      A: "Phụ thuộc hoàn toàn vào hàng tiêu dùng nước ngoài",
      B: "Đang trong quá trình đẩy mạnh sản xuất và công nghiệp hóa",
      C: "Nền kinh tế chưa có nhu cầu về máy móc thiết bị",
      D: "Chủ yếu nhập khẩu nguyên liệu để xuất khẩu lại ngay"
    },
    answer: "B"
  },
  {
    number: 26,
    question: "Vì sao du lịch được coi là ngành kinh tế mũi nhọn?",
    options: {
      A: "Vì nó không gây ra bất cứ tác động nào tới môi trường",
      B: "Vì nó có đóng góp trực tiếp vào GDP và thúc đẩy các ngành khác",
      C: "Vì nó chỉ phục vụ cho người nước ngoài",
      D: "Vì nó không cần vốn đầu tư ban đầu"
    },
    answer: "B"
  },
  {
    number: 27,
    question: "Sự phục hồi nhanh chóng của du lịch từ năm 2022 đến nay chủ yếu do:",
    options: {
      A: "Người dân không còn muốn đi làm",
      B: "Các chính sách mở cửa sau đại dịch COVID-19",
      C: "Biến đổi khí hậu làm thời tiết đẹp hơn",
      D: "Sự biến mất của các loại hình du lịch truyền thống"
    },
    answer: "B"
  },
  {
    number: 28,
    question: "Đặc điểm nào xác định một \"Khu du lịch quốc gia\"?",
    options: {
      A: "Chỉ cần có một khách sạn 5 sao",
      B: "Có tài nguyên đặc biệt hấp dẫn và hạ tầng chất lượng cao đồng bộ",
      C: "Phải nằm ở thủ đô Hà Nội",
      D: "Có diện tích lớn nhất trong tỉnh"
    },
    answer: "B"
  },
  {
    number: 29,
    question: "Tại sao cần phát triển du lịch bền vững?",
    options: {
      A: "Để thu học phí từ khách du lịch cao hơn",
      B: "Để bảo vệ tài nguyên, môi trường và phát huy giá trị văn hóa",
      C: "Để hạn chế số lượng khách du lịch quốc tế",
      D: "Để thay thế hoàn toàn ngành công nghiệp khai khoáng"
    },
    answer: "B"
  },
  {
    number: 30,
    question: "Hoạt động nội thương nước ta hiện nay có xu hướng:",
    options: {
      A: "Quay trở lại hoàn toàn với mô hình chợ truyền thống",
      B: "Số hóa, công nghệ mới và tham gia chuỗi cung ứng toàn cầu",
      C: "Chỉ tập trung bán lẻ tại các vùng nông thôn sâu xa",
      D: "Giảm bớt các siêu thị để tiết kiệm điện"
    },
    answer: "B"
  },
  {
    number: 31,
    question: "Việc hình thành các trục đường bộ Đông - Tây (Quốc lộ 7, 8, 9...) có ý nghĩa chủ yếu nào?",
    options: {
      A: "Chỉ để phục vụ du lịch ngắn ngày",
      B: "Tăng cường giao lưu kinh tế giữa vùng nội địa với các cảng biển và nước bạn",
      C: "Thay thế hoàn toàn cho trục Bắc - Nam",
      D: "Giảm bớt mật độ dân cư tại các đô thị lớn"
    },
    answer: "B"
  },
  {
    number: 32,
    question: "Tại sao các dịch vụ viễn thông lại chuyển dịch mạnh sang hạ tầng số?",
    options: {
      A: "Do mạng điện thoại cố định đã quá đắt đỏ",
      B: "Để đáp ứng yêu cầu của chuyển đổi số quốc gia và kinh tế số",
      C: "Vì các vệ tinh không còn hoạt động hiệu quả",
      D: "Nhằm giảm bớt sự kết nối với quốc tế"
    },
    answer: "B"
  },
  {
    number: 33,
    question: "Nếu một doanh nghiệp muốn xuất khẩu hàng hóa sang Hoa Kỳ, họ nên chú trọng điều gì nhất dựa trên xu hướng ngoại thương?",
    options: {
      A: "Chỉ cần giá rẻ mà không cần thương hiệu",
      B: "Xây dựng uy tín, thương hiệu và đáp ứng tiêu chuẩn chuỗi giá trị toàn cầu",
      C: "Tìm kiếm các phương thức vận chuyển bằng đường bộ qua biên giới",
      D: "Tập trung vào các mặt hàng tư liệu sản xuất thô"
    },
    answer: "B"
  },
  {
    number: 34,
    question: "Việc phát triển du lịch cộng đồng đóng góp như thế nào vào sự phát triển bền vững?",
    options: {
      A: "Giúp tập trung lợi nhuận vào các công ty lớn",
      B: "Tạo việc làm tại chỗ, tăng thu nhập và bảo tồn văn hóa địa phương",
      C: "Loại bỏ sự tham gia của người dân địa phương",
      D: "Tập trung khai thác tối đa tài nguyên thiên nhiên trong thời gian ngắn"
    },
    answer: "B"
  },
  {
    number: 35,
    question: "Ý nghĩa của việc xây dựng đường sắt tốc độ cao Bắc - Nam đối với kinh tế là gì?",
    options: {
      A: "Làm giảm nhu cầu đi lại của người dân",
      B: "Tăng năng lực vận tải, rút ngắn thời gian và kết nối các trung tâm kinh tế",
      C: "Thay thế toàn bộ hệ thống quốc lộ 1",
      D: "Chỉ để phục vụ khách du lịch hạng sang"
    },
    answer: "B"
  },
  {
    number: 36,
    question: "Nhân tố nào đóng vai trò quan trọng nhất để một vùng trở thành trung tâm dịch vụ lớn?",
    options: {
      A: "Có nhiều tài nguyên khoáng sản",
      B: "Trình độ phát triển kinh tế cao và dân cư đông đúc",
      C: "Có nhiều diện tích đất nông nghiệp",
      D: "Có lịch sử hình thành lâu đời nhất"
    },
    answer: "B"
  },
  {
    number: 37,
    question: "Tác động tích cực của việc tham gia vào chuỗi giá trị toàn cầu đối với nội thương Việt Nam là:",
    options: {
      A: "Hạn chế hàng hóa nước ngoài vào Việt Nam",
      B: "Nâng cao năng lực cạnh tranh và hiện đại hóa hệ thống phân phối",
      C: "Giảm bớt số lượng các doanh nghiệp trong nước",
      D: "Chỉ tập trung vào các mặt hàng truyền thống"
    },
    answer: "B"
  },
  {
    number: 38,
    question: "Sự phân bố các điểm du lịch tập trung nhiều ở ven biển (61,5%) cho thấy:",
    options: {
      A: "Du lịch biển đảo là thế mạnh hàng đầu của du lịch Việt Nam",
      B: "Các vùng núi không có tiềm năng phát triển du lịch",
      C: "Người dân Việt Nam chỉ thích đi biển",
      D: "Hạ tầng du lịch ở vùng núi đã hoàn thiện nên không cần thêm điểm mới"
    },
    answer: "A"
  },
  {
    number: 39,
    question: "Việc phát triển mạng lưới bưu chính đến tận các xã vùng sâu, vùng xa có ý nghĩa xã hội gì?",
    options: {
      A: "Chỉ để tăng doanh thu cho nhà nước",
      B: "Thu hẹp khoảng cách tiếp cận thông tin và phục vụ xã hội số",
      C: "Để thay thế các hình thức dạy học trực tiếp",
      D: "Giảm bớt nhu cầu đi lại của người dân nông thôn"
    },
    answer: "B"
  },
  {
    number: 40,
    question: "Tại sao Hà Nội và TP.HCM luôn là các trung tâm dịch vụ lớn nhất cả nước?",
    options: {
      A: "Vì có diện tích rộng nhất",
      B: "Vì có vị trí địa lí thuận lợi, kinh tế phát triển và hạ tầng đồng bộ",
      C: "Vì có nhiều tài nguyên thiên nhiên nhất",
      D: "Vì chỉ có hai thành phố này có cảng hàng không quốc tế"
    },
    answer: "B"
  }
];

const quizForm = document.getElementById("quiz-form");
const questionTemplate = document.getElementById("question-template");
const answeredCount = document.getElementById("answered-count");
const remainingCount = document.getElementById("remaining-count");
const timerElement = document.getElementById("timer");
const submitButton = document.getElementById("submit-btn");
const resetButton = document.getElementById("reset-btn");
const resultPanel = document.getElementById("result-panel");
const resultTitle = document.getElementById("result-title");
const resultText = document.getElementById("result-text");
const resultMeta = document.getElementById("result-meta");
const reviewList = document.getElementById("review-list");

const totalQuestions = quizData.length;
const examDurationSeconds = 30 * 60;
let timeLeft = examDurationSeconds;
let timerId = null;
let submitted = false;

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60)
    .toString()
    .padStart(2, "0");
  const seconds = (totalSeconds % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function renderQuiz() {
  quizForm.innerHTML = "";

  quizData.forEach((item) => {
    const fragment = questionTemplate.content.cloneNode(true);
    const card = fragment.querySelector(".question-card");
    const number = fragment.querySelector(".question-number");
    const status = fragment.querySelector(".question-status");
    const question = fragment.querySelector(".question-text");
    const options = fragment.querySelector(".options");

    card.dataset.question = String(item.number);
    number.textContent = `Câu ${item.number}`;
    status.textContent = "Chưa chọn";
    question.textContent = item.question;

    Object.entries(item.options).forEach(([key, value]) => {
      const option = document.createElement("label");
      option.className = "option";

      option.innerHTML = `
        <input type="radio" name="question-${item.number}" value="${key}">
        <span class="option-label">
          <span class="option-key">${key}</span>
          <span class="option-text">${value}</span>
        </span>
      `;

      options.appendChild(option);
    });

    quizForm.appendChild(fragment);
  });
}

function getSelections() {
  const selections = {};

  quizData.forEach((item) => {
    const checked = quizForm.querySelector(`input[name="question-${item.number}"]:checked`);
    selections[item.number] = checked ? checked.value : null;
  });

  return selections;
}

function updateProgress() {
  const selections = getSelections();
  const answered = Object.values(selections).filter(Boolean).length;
  answeredCount.textContent = `${answered}/${totalQuestions}`;
  remainingCount.textContent = String(totalQuestions - answered);

  quizData.forEach((item) => {
    const card = quizForm.querySelector(`[data-question="${item.number}"]`);
    const status = card.querySelector(".question-status");
    const choice = selections[item.number];

    if (!submitted) {
      status.textContent = choice ? `Đã chọn ${choice}` : "Chưa chọn";
      card.classList.remove("correct", "incorrect", "unanswered");
      card.querySelector(".answer-note").classList.add("hidden");
      card.querySelector(".answer-note").textContent = "";
      card.querySelectorAll(".option-label").forEach((label) => {
        label.classList.remove("option-correct", "option-wrong");
      });
    }
  });
}

function buildReviewItem(item, choice) {
  const wrapper = document.createElement("div");
  wrapper.className = "review-item";

  if (!choice) {
    wrapper.textContent = `Câu ${item.number}: bạn chưa chọn. Đáp án đúng là ${item.answer}. ${item.options[item.answer]}.`;
    return wrapper;
  }

  wrapper.textContent = `Câu ${item.number}: bạn chọn ${choice}, đáp án đúng là ${item.answer}. ${item.options[item.answer]}.`;
  return wrapper;
}

function submitQuiz(autoSubmit = false) {
  submitted = true;
  clearInterval(timerId);
  quizForm.querySelectorAll("input").forEach((input) => {
    input.disabled = true;
  });

  const selections = getSelections();
  let correctCount = 0;
  let unanswered = 0;
  const reviewItems = [];

  quizData.forEach((item) => {
    const card = quizForm.querySelector(`[data-question="${item.number}"]`);
    const status = card.querySelector(".question-status");
    const note = card.querySelector(".answer-note");
    const choice = selections[item.number];
    const correctInput = card.querySelector(`input[value="${item.answer}"] + .option-label`);

    if (correctInput) {
      correctInput.classList.add("option-correct");
    }

    if (!choice) {
      unanswered += 1;
      card.classList.add("unanswered");
      status.textContent = "Chưa trả lời";
      note.textContent = `Đáp án đúng: ${item.answer}. ${item.options[item.answer]}.`;
      note.classList.remove("hidden");
      reviewItems.push(buildReviewItem(item, choice));
      return;
    }

    if (choice === item.answer) {
      correctCount += 1;
      card.classList.add("correct");
      status.textContent = `Đúng: ${choice}`;
      note.textContent = "Bạn làm đúng câu này.";
      note.classList.remove("hidden");
      return;
    }

    card.classList.add("incorrect");
    status.textContent = `Sai: ${choice}`;
    const wrongInput = card.querySelector(`input[value="${choice}"] + .option-label`);
    if (wrongInput) {
      wrongInput.classList.add("option-wrong");
    }
    note.textContent = `Đáp án đúng: ${item.answer}. ${item.options[item.answer]}.`;
    note.classList.remove("hidden");
    reviewItems.push(buildReviewItem(item, choice));
  });

  const percent = ((correctCount / totalQuestions) * 100).toFixed(1);
  const wrongCount = totalQuestions - correctCount;

  resultTitle.textContent = autoSubmit ? "Hết giờ, bài đã được nộp tự động" : "Bạn đã hoàn thành bài thi";
  resultText.textContent = `Bạn trả lời đúng ${correctCount}/${totalQuestions} câu (${percent}%).`;
  resultMeta.innerHTML = `
    <span class="pill">Sai hoặc bỏ trống: ${wrongCount}</span>
    <span class="pill">Bỏ trống: ${unanswered}</span>
    <span class="pill">Thời gian còn lại: ${formatTime(timeLeft)}</span>
  `;

  reviewList.innerHTML = "";
  if (reviewItems.length === 0) {
    const perfect = document.createElement("div");
    perfect.className = "review-item";
    perfect.textContent = "Bạn đã làm đúng toàn bộ 40 câu. Rất đẹp.";
    reviewList.appendChild(perfect);
  } else {
    reviewItems.forEach((item) => reviewList.appendChild(item));
  }

  resultPanel.classList.remove("hidden");
  resultPanel.scrollIntoView({ behavior: "smooth", block: "start" });
}

function startTimer() {
  timerElement.textContent = formatTime(timeLeft);
  timerId = setInterval(() => {
    timeLeft -= 1;
    timerElement.textContent = formatTime(Math.max(timeLeft, 0));

    if (timeLeft <= 0) {
      submitQuiz(true);
    }
  }, 1000);
}

function resetQuiz() {
  submitted = false;
  clearInterval(timerId);
  timeLeft = examDurationSeconds;
  timerElement.textContent = formatTime(timeLeft);
  resultPanel.classList.add("hidden");
  resultMeta.innerHTML = "";
  reviewList.innerHTML = "";
  renderQuiz();
  updateProgress();
  startTimer();
}

quizForm.addEventListener("change", () => {
  if (!submitted) {
    updateProgress();
  }
});

submitButton.addEventListener("click", () => {
  if (!submitted) {
    submitQuiz(false);
  }
});

resetButton.addEventListener("click", resetQuiz);

renderQuiz();
updateProgress();
startTimer();
