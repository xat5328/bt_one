// Danh sách bài học mẫu về blockchain và crypto
export const lessons = [
  {
    id: 'intro-blockchain',
    title: 'Giới thiệu về Blockchain',
    summary: 'Tìm hiểu khái niệm cơ bản về blockchain, cách hoạt động và ứng dụng.',
    content: `Blockchain là một cơ sở dữ liệu phân tán, lưu trữ thông tin trong các khối (block) được liên kết với nhau bằng mã hóa. Mỗi khối chứa một tập hợp giao dịch và được xác thực bởi mạng lưới các node. Blockchain đảm bảo tính minh bạch, bảo mật và không thể thay đổi dữ liệu.`
  },
  {
    id: 'crypto-wallet',
    title: 'Ví Crypto là gì?',
    summary: 'Giới thiệu về ví crypto, các loại ví và cách sử dụng.',
    content: `Ví crypto là công cụ giúp bạn lưu trữ, gửi và nhận tiền mã hóa. Có hai loại ví chính: ví nóng (hot wallet) và ví lạnh (cold wallet). Ví nóng kết nối internet, tiện lợi nhưng kém an toàn hơn ví lạnh.`
  },
  {
    id: 'defi',
    title: 'DeFi là gì?',
    summary: 'Khám phá tài chính phi tập trung (DeFi) và các ứng dụng phổ biến.',
    content: `DeFi (Decentralized Finance) là hệ sinh thái các ứng dụng tài chính xây dựng trên blockchain, cho phép giao dịch, vay, cho vay, và nhiều dịch vụ khác mà không cần trung gian.`
  }
];

// Quiz mẫu
export const quizzes = [
  {
    id: 'quiz-1',
    question: 'Blockchain là gì?',
    options: [
      'Một loại tiền mã hóa',
      'Cơ sở dữ liệu phân tán',
      'Một sàn giao dịch',
      'Một loại ví crypto'
    ],
    answer: 1
  },
  {
    id: 'quiz-2',
    question: 'Ví lạnh (cold wallet) có đặc điểm gì?',
    options: [
      'Kết nối internet liên tục',
      'Bảo mật cao hơn ví nóng',
      'Dễ bị hack hơn',
      'Chỉ dùng cho Bitcoin'
    ],
    answer: 1
  }
];
