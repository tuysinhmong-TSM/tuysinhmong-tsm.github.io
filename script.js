(() => {
  const PRIVACY_URL_VI = 'https://tuysinhmong-tsm.github.io/privacy-policy/';
  const PRIVACY_URL_EN = 'https://tuysinhmong-tsm.github.io/privacy-policy/privacy_en.html';

  const translations = {
    vi: {
      pageTitle: 'Luyện gõ phím điện thoại — Lộ trình 5 cấp độ, đo WPM & 2 trò chơi',
      pageDesc:
        'Ứng dụng luyện gõ phím điện thoại trên Android: lộ trình 5 cấp độ, kiểm tra tốc độ WPM 6 hạng, luyện lỗi sai thông minh, nhập tệp văn bản và 2 trò chơi phản xạ. Hoạt động ngoại tuyến, dữ liệu lưu cục bộ.',
      brandName: 'Luyện gõ phím điện thoại',
      navFeatures: 'Tính năng',
      navRoadmap: 'Lộ trình',
      navGallery: 'Giao diện',
      navPrivacy: 'Riêng tư',
      navFaq: 'FAQ',
      navPolicy: 'Chính sách bảo mật',
      navDownload: 'Tải trên CH Play',
      menuToggleAria: 'Mở menu điều hướng',

      heroBadge: 'Android · Song ngữ Việt / Anh · Miễn phí',
      heroTitlePrefix: 'Luyện gõ phím điện thoại ',
      heroTitleAccent: 'nhanh và chuẩn xác',
      heroTitleSuffix: ' mỗi ngày',
      heroLead:
        'Ứng dụng luyện gõ bài bản dành riêng cho màn hình cảm ứng: lộ trình 5 cấp độ có bài tổng kết chấm sao, kiểm tra tốc độ WPM, luyện từ hay gõ sai và 2 trò chơi phản xạ — hoạt động mượt cả khi ngoại tuyến.',
      ctaPlaySub: 'Tải miễn phí trên',
      ctaPlayMain: 'Google Play',
      ctaExplore: 'Xem tính năng',
      heroPill1: 'Không cần tài khoản',
      heroPill2: 'Hoạt động ngoại tuyến',
      heroPill3: 'Dữ liệu lưu trên máy',
      heroScreenHome: 'Trang chủ',
      heroScreenPractice: 'Luyện gõ',
      heroScreenSpeed: 'Đo WPM',
      heroScreenGame: 'Trò chơi',

      stat1Num: '5 cấp độ',
      stat1Label: 'Lộ trình bài bản kèm bài tổng kết chấm sao',
      stat2Num: '6 hạng WPM',
      stat2Label: 'Kiểm tra gõ từ 15s, 30s, 60s và 120s',
      stat3Num: '6 nhóm lỗi',
      stat3Label: 'Tự động gom và ôn đúng từ hay gõ sai',
      stat4Num: '2 trò chơi',
      stat4Label: 'Bảo vệ thành & Lái xe vượt ải',

      featuresEyebrow: 'Tính năng chính',
      featuresTitle: 'Đầy đủ công cụ để gõ điện thoại mượt hơn mỗi ngày',
      featuresDesc:
        'Từ bài học nền tảng, luyện lỗi sai, kiểm tra tốc độ cho đến trò chơi và thống kê — tất cả gọn gàng trong một ứng dụng nhẹ, dễ dùng.',
      tabPractice: 'Luyện tập & Lỗi sai',
      tabSpeed: 'Kiểm tra tốc độ',
      tabGames: '2 Trò chơi',
      tabStats: 'Thống kê & Thói quen',

      p1Kicker: 'Luyện tập tự do & sửa lỗi',
      p1Title: 'Phản hồi tức thì từng ký tự, tập trung đúng điểm yếu',
      p1Desc:
        'Tô màu đúng/sai trực tiếp theo từng nhịp gõ, kèm âm thanh gõ phím và rung nhẹ khi sai (có thể bật/tắt tùy ý). Hỗ trợ đầy đủ tiếng Việt và tiếng Anh.',
      p1Card1Title: 'Luyện lỗi sai thông minh',
      p1Card1Desc:
        'Tự động tổng hợp các từ hay gõ nhầm theo 6 loại lỗi: thiếu ký tự, thừa ký tự, sai ký tự, sai dấu, sai hoa/thường và sai khoảng trắng; hỗ trợ ẩn hoặc khôi phục từ.',
      p1Card2Title: 'Thư viện văn bản 10 chủ đề',
      p1Card2Desc:
        'Gồm Đời sống, Khoa học, Công nghệ, Giáo dục, Văn học, Lịch sử, Thiên nhiên, Xã hội, Sức khỏe và Văn hóa — lọc theo độ khó, độ dài và đánh dấu yêu thích.',
      p1Card3Title: 'Văn bản tự chọn & nhập tệp',
      p1Card3Desc:
        'Nhập, dán đoạn văn của riêng bạn hoặc mở tệp TXT, DOCX, DOC, PDF, MD, HTML... trực tiếp trên máy để luyện đúng nội dung cần dùng.',
      p1Card4Title: 'Song ngữ Việt & Anh tách biệt',
      p1Card4Desc:
        'Chuyển đổi linh hoạt giữa tiếng Việt và tiếng Anh mà vẫn giữ nguyên tiến độ, lịch sử, thống kê lỗi và kỷ lục riêng của từng ngôn ngữ.',

      p2Kicker: 'Đo tốc độ & độ chính xác',
      p2Title: 'Hai chế độ kiểm tra tốc độ WPM rõ ràng, minh bạch',
      p2Desc:
        'Theo dõi năng lực gõ thực tế với đồng hồ WPM trực quan, tiêu chí qua bài hiển thị rõ trước khi bấm giờ và lưu chi tiết sau mỗi lượt.',
      p2Card1Title: 'Kiểm tra gõ từ — 6 hạng',
      p2Card1Desc:
        'Chinh phục từ Tập sự, Cơ bản, Trung cấp, Nâng cao, Chuyên gia đến Bậc thầy với 4 mốc thời gian: 15s, 30s, 60s và 120s.',
      p2Card2Title: 'Kiểm tra văn bản',
      p2Card2Desc:
        'Gõ trọn đoạn dài có chữ hoa, chữ số, dấu thanh và dấu câu theo 3 mức độ khó (Dễ, Thường, Khó) và 3 độ dài (Ngắn, Trung bình, Dài).',
      p2Card3Title: 'Ngưỡng đạt tăng dần hợp lý',
      p2Card3Desc:
        'Tốc độ tối thiểu từ 10 đến 45 WPM (tiếng Việt) hoặc 12 đến 52 WPM (tiếng Anh), cùng độ chính xác yêu cầu từ 90% đến 96%.',
      p2Card4Title: 'Chấm điểm công bằng',
      p2Card4Desc:
        'Chống dán văn bản và lọc kết quả bất thường để mọi kỷ lục WPM và trạng thái vượt hạng phản ánh đúng tốc độ gõ thật.',

      p3Kicker: 'Vừa chơi vừa luyện phản xạ',
      p3Title: '2 trò chơi gõ phím giúp giữ hứng thú mỗi ngày',
      p3Desc:
        'Đổi gió sau các bài học bằng hai trò chơi tốc độ giúp rèn phản xạ gõ phím và giữ độ chính xác dưới áp lực thời gian.',
      p3Card1Title: 'Bảo vệ thành (Typing Defense)',
      p3Card1Desc:
        'Gõ đúng từ trên xe tăng địch để pháo đài 3 nòng khai hỏa, bảo vệ căn cứ qua 3 đợt tấn công kịch tính mỗi màn.',
      p3Card2Title: 'Lái xe vượt ải (Typing Survival)',
      p3Card2Desc:
        'Phản xạ trên cao tốc 4 làn — gõ lệnh đổi làn, bắn đại pháo và bật khiên năng lượng để vượt chướng ngại vật và nối combo.',
      p3Card3Title: '5 màn & 3 mức độ khó',
      p3Card3Desc:
        'Tùy chọn Dễ, Thường hoặc Khó với nhịp độ và độ khó tăng dần, phù hợp cả người mới bắt đầu lẫn người đã gõ nhanh.',
      p3Card4Title: 'Lưu kỷ lục & tùy chọn hồi sinh',
      p3Card4Desc:
        'Ghi nhận điểm cao nhất, chuỗi combo và kết quả thắng/thua trong mục Thống kê. Có thể chủ động chọn xem quảng cáo có thưởng để hồi sinh khi muốn.',

      p4Kicker: 'Theo dõi tiến bộ dài hạn',
      p4Title: 'Thống kê trực quan & duy trì thói quen luyện tập',
      p4Desc:
        'Quan sát rõ sự tiến bộ qua từng ngày và biến vài phút luyện gõ mỗi ngày thành thói quen bền vững.',
      p4Card1Title: 'Biểu đồ tốc độ & độ chính xác',
      p4Card1Desc:
        'Theo dõi WPM trung bình, kỷ lục cao nhất, độ chính xác, tổng thời gian luyện, từ hay sai và lịch sử chi tiết từng phiên.',
      p4Card2Title: 'Mục tiêu ngày & Streak',
      p4Card2Desc:
        'Đặt mục tiêu phút luyện mỗi ngày, giữ chuỗi ngày liên tiếp và bật thông báo nhắc học cục bộ theo khung giờ bạn chọn.',
      p4Card3Title: 'Xuất báo cáo PDF',
      p4Card3Desc:
        'Tạo tệp PDF tóm tắt thành tích để lưu vào thiết bị (Downloads/TypingMobile) hoặc chia sẻ khi cần.',
      p4Card4Title: 'Giao diện Sáng / Tối dịu mắt',
      p4Card4Desc:
        'Hỗ trợ chế độ Sáng, Tối (Dark Mode) và Theo hệ thống, giúp luyện gõ thoải mái cả ban ngày lẫn buổi tối.',

      roadmapEyebrow: 'Lộ trình 5 cấp độ',
      roadmapTitle: 'Học có hệ thống từ nền tảng đến tốc độ cao',
      roadmapDesc:
        'Mỗi cấp độ chia thành các bài học ngắn gọn dễ luyện mỗi ngày và kết thúc bằng một bài tổng kết có bấm giờ.',
      lvl1Title: 'Cấp 1 — Nền tảng gõ phím & làm quen bố cục',
      lvl1Desc:
        'Làm quen vùng phím giữa, với hàng trên, hàng dưới và phím mép; rèn nhịp gõ đều và hạn chế trượt phím kề.',
      lvl2Title: 'Cấp 2 — Chữ biến thể & dấu thanh',
      lvl2Desc:
        'Rèn phản xạ gõ đ, â, ê, ô, ă, ơ, ư, thanh điệu tiếng Việt và ghép vần có dấu (ở bản tiếng Anh: cụm phím, từ dài và cụm từ ngắn).',
      lvl3Title: 'Cấp 3 — Tầng phím phụ & câu thực tế',
      lvl3Desc:
        'Chuyển tầng viết hoa, chữ số, dấu câu và ký hiệu công việc/email trong các câu giao tiếp thực tế.',
      lvl4Title: 'Cấp 4 — Phím xuống dòng & bố cục nhiều dòng',
      lvl4Desc:
        'Luyện danh sách theo dòng, mẫu thông tin có nhãn, thư ngắn và tin nhắn nhiều dòng mạch lạc.',
      lvl5Title: 'Cấp 5 — Tăng tải hiệu suất',
      lvl5Desc:
        'Bài tập nước rút, câu dài liền mạch, cụm phím dày dấu và số liệu mật độ cao để giữ tốc độ lẫn sức bền.',

      starsTitle: 'Cách chấm 1–3 sao bài tổng kết',
      starsDesc:
        'Bài tổng kết cuối mỗi cấp độ có bấm giờ và đánh giá đồng thời cả tốc độ thực (Net WPM) lẫn độ chính xác.',
      star1Label: 'Đạt chuẩn',
      star2Label: 'Làm chủ',
      star3Label: 'Xuất sắc',
      starsNote:
        'Quy tắc mở khóa: Hoàn thành trong thời gian quy định và đạt tối thiểu 1★ để mở khóa cấp độ tiếp theo. Hết giờ hoặc dưới ngưỡng 1★ sẽ tính 0★.',

      galleryEyebrow: 'Giao diện thực tế',
      galleryTitle: 'Ảnh chụp màn hình trực tiếp từ ứng dụng',
      galleryDesc:
        'Chạm hoặc nhấp vào bất kỳ ảnh nào để phóng to. Mọi ảnh đều được chụp trực tiếp từ ứng dụng ở chế độ tối.',
      galleryHint: 'Vuốt ngang để xem thêm · Chạm vào ảnh để phóng to',
      galleryPrevAria: 'Ảnh trước',
      galleryNextAria: 'Ảnh tiếp theo',
      lightboxCloseAria: 'Đóng',
      capHome: 'Màn hình chính & Tiến độ',
      capRoadmap: 'Chi tiết lộ trình bài học',
      capPractice: 'Luyện gõ phản hồi trực tiếp',
      capAssessment: 'Kết quả tổng kết chấm sao',
      capSpeed: 'Kiểm tra tốc độ WPM',
      capDefense: 'Trò chơi Bảo vệ thành',
      capSurvival: 'Trò chơi Lái xe vượt ải',
      capStats: 'Thống kê & Biểu đồ tiến bộ',

      privacyEyebrow: 'Riêng tư & Công bằng',
      privacyTitle: 'Minh bạch dữ liệu, tôn trọng quyền riêng tư của bạn',
      privacyDesc:
        'Mọi nội dung dưới đây khớp trực tiếp với cơ chế hoạt động của ứng dụng, Chính sách bảo mật và mục An toàn dữ liệu trên Google Play.',
      trust1Title: 'Dữ liệu luyện gõ lưu cục bộ trên máy',
      trust1Desc:
        'Tiến độ, lịch sử phiên gõ, thống kê lỗi và hồ sơ hiển thị nằm gọn trong bộ nhớ riêng trên thiết bị Android. Không yêu cầu tài khoản, không vận hành máy chủ riêng, không gửi nội dung gõ đi đâu và không tích hợp Firebase Analytics hay Crashlytics.',
      trust2Title: 'Không phải bàn phím hệ thống',
      trust2Desc:
        'Bạn gõ bằng bàn phím có sẵn của điện thoại ngay bên trong các màn hình luyện tập. Ứng dụng tuyệt đối không đọc, không ghi lại và không theo dõi những gì bạn gõ ở ứng dụng khác.',
      trust3Title: 'Hiển thị quảng cáo Google AdMob minh bạch',
      trust3Desc:
        'Để duy trì ứng dụng miễn phí, app dùng Google AdMob với 3 định dạng: biểu ngữ (không hiện lúc đang gõ), xen kẽ (giới hạn tần suất sau phiên luyện) và có thưởng (chỉ hiện khi bạn chủ động chọn xem để hồi sinh trong game), có Google UMP quản lý đồng thuận — khớp khai báo An toàn dữ liệu trên CH Play.',
      trust4Title: 'Chấm điểm công bằng & tin cậy',
      trust4Desc:
        'Áp dụng cơ chế chống dán văn bản & lọc kết quả bất thường để mọi kỷ lục WPM, sao tổng kết và biểu đồ thống kê phản ánh đúng tốc độ gõ thật của bạn.',
      privacyBarText:
        'Dành cho người dùng từ đủ 13 tuổi trở lên. Xem đầy đủ quy định về quyền Android, Google AdMob và quyền kiểm soát dữ liệu:',
      privacyBarBtn: 'Đọc Chính sách bảo mật',

      faqEyebrow: 'Câu hỏi thường gặp',
      faqTitle: 'Giải đáp nhanh trước khi tải ứng dụng',
      faq1Q: 'Ứng dụng có miễn phí không và có quảng cáo không?',
      faq1A:
        'Có, ứng dụng tải miễn phí và không yêu cầu đăng ký tài khoản. Để duy trì phát triển, app tích hợp Google AdMob gồm 3 định dạng: quảng cáo biểu ngữ tại một số màn hình (không hiển thị trong lúc đang gõ), quảng cáo xen kẽ giới hạn tần suất sau khi kết thúc phiên, và quảng cáo có thưởng chỉ hiện khi bạn chủ động chọn xem để nhận lượt hồi sinh trong trò chơi.',
      faq2Q: 'Vì sao một số lượt kiểm tra báo "không hợp lệ" hoặc không tính vào kỷ lục?',
      faq2A:
        'Để đảm bảo công bằng, hệ thống chống dán văn bản / tự điền hàng loạt và lọc kết quả bất thường: lượt có tốc độ vượt ngưỡng gõ cảm ứng hợp lệ (> 90 WPM) hoặc chưa đủ số ký tự tối thiểu vẫn hiển thị số liệu tham khảo nhưng không tính đạt hạng hay lưu kỷ lục. Ngoài ra, mốc nhanh 15 giây dùng để khởi động (chỉ lưu kỷ lục 15s khi độ chính xác ≥ 90%) — hãy chọn từ 30 giây trở lên để vượt hạng.',
      faq3Q: 'Dữ liệu luyện tập lưu ở đâu? Cách xóa dữ liệu hoặc lưu thành tích thế nào?',
      faq3A:
        'Toàn bộ dữ liệu luyện tập được lưu cục bộ trên thiết bị Android của bạn; ứng dụng tắt sao lưu đám mây tự động và không lưu dữ liệu người dùng trên máy chủ. Bạn có thể đặt lại tiến trình hoặc đặt lại toàn bộ dữ liệu ngay trong Cài đặt, hoặc gỡ ứng dụng để xóa sạch. Khi muốn lưu giữ/chia sẻ thành tích, bạn có thể xuất báo cáo PDF (lưu tại Downloads/TypingMobile; tệp PDF dùng để xem/in, không dùng để nhập lại khôi phục).',
      faq4Q: 'Ứng dụng có dùng được khi không có Internet không?',
      faq4A:
        'Có. Toàn bộ lộ trình 5 cấp độ, bài tổng kết, thư viện văn bản, luyện lỗi sai, kiểm tra tốc độ WPM và cả 2 trò chơi đều hoạt động mượt khi ngoại tuyến. Kết nối Internet chỉ dùng để tải quảng cáo Google AdMob hoặc khi bạn chủ động mở trang Google Play.',
      faq5Q: 'Có luyện được cả tiếng Việt và tiếng Anh không? Có nhập được tệp văn bản riêng không?',
      faq5A:
        'Có. Ứng dụng hỗ trợ song ngữ tiếng Việt và tiếng Anh với lộ trình, lịch sử, thống kê lỗi và kỷ lục tách biệt hoàn toàn. Trong mục Luyện văn bản, bạn cũng có thể dán đoạn văn hoặc nhập tệp TXT, DOCX, DOC, PDF, MD, HTML... để luyện ngay trên máy (ứng dụng chỉ đối chiếu trong phiên, không lưu nguyên bản tệp).',

      devEyebrow: 'Nhà phát triển & Hỗ trợ',
      devTitle: 'Đại Mộng Trường Sinh',
      devDesc:
        'Ứng dụng được xây dựng và duy trì với tiêu chí rõ ràng, dễ dùng và tôn trọng quyền riêng tư người dùng. Nếu bạn phát hiện lỗi hoặc có góp ý tính năng, vui lòng gửi email cho chúng tôi.',
      devLabelName: 'Nhà phát triển:',
      devLabelEmail: 'Email hỗ trợ:',
      devLabelPlatform: 'Nền tảng:',
      devPlatformVal: 'Android (Google Play)',
      devLabelVersion: 'Phiên bản:',
      copyEmail: 'Sao chép',
      copiedEmail: 'Đã sao chép',

      ctaTitle: 'Bắt đầu luyện gõ phím điện thoại ngay hôm nay',
      ctaDesc:
        'Chỉ cần vài phút mỗi ngày để nhắn tin, ghi chú và làm việc trên điện thoại nhanh hơn, ít lỗi sai hơn.',
      ctaAppSub: 'Android · Miễn phí · Song ngữ Việt / Anh',

      footerCopy: '© 2026 Đại Mộng Trường Sinh.',
      footerPlay: 'Google Play',
      footerPolicy: 'Chính sách bảo mật',
      footerContact: 'Liên hệ hỗ trợ'
    },

    en: {
      pageTitle: 'Typing Mobile — 5-Level Roadmap, WPM Tests & 2 Reflex Games',
      pageDesc:
        'Structured mobile typing app for Android: 5-level roadmap, 6-tier WPM speed tests, smart mistake drills, custom file import, and 2 reflex games. Works offline with local on-device storage.',
      brandName: 'Typing Mobile',
      navFeatures: 'Features',
      navRoadmap: 'Roadmap',
      navGallery: 'Screenshots',
      navPrivacy: 'Privacy',
      navFaq: 'FAQ',
      navPolicy: 'Privacy Policy',
      navDownload: 'Get on Play',
      menuToggleAria: 'Toggle navigation menu',

      heroBadge: 'Android · English & Vietnamese · Free',
      heroTitlePrefix: 'Type ',
      heroTitleAccent: 'faster and cleaner',
      heroTitleSuffix: ' on your phone every day',
      heroLead:
        'A structured typing trainer built specifically for mobile touchscreens: a 5-level roadmap with star-graded assessments, WPM speed tests, smart mistake drills, and 2 reflex games — smoothly usable offline.',
      ctaPlaySub: 'Get it free on',
      ctaPlayMain: 'Google Play',
      ctaExplore: 'Explore features',
      heroPill1: 'No account required',
      heroPill2: 'Works offline',
      heroPill3: 'Stored locally on device',
      heroScreenHome: 'Home',
      heroScreenPractice: 'Practice',
      heroScreenSpeed: 'WPM Test',
      heroScreenGame: 'Games',

      stat1Num: '5 Levels',
      stat1Label: 'Structured roadmap with star assessments',
      stat2Num: '6 WPM Tiers',
      stat2Label: 'Word tests in 15s, 30s, 60s & 120s',
      stat3Num: '6 Error Types',
      stat3Label: 'Automatically drill your mistyped words',
      stat4Num: '2 Games',
      stat4Label: 'Typing Defense & Typing Survival',

      featuresEyebrow: 'Core Features',
      featuresTitle: 'Everything you need to type smoothly on your phone',
      featuresDesc:
        'Guided lessons, targeted mistake drills, speed tests, reflex games, and clear statistics — organized cleanly inside one lightweight app.',
      tabPractice: 'Practice & Drills',
      tabSpeed: 'Speed Tests',
      tabGames: '2 Games',
      tabStats: 'Stats & Habits',

      p1Kicker: 'Free Practice & Error Repair',
      p1Title: 'Instant character feedback focused on your weak spots',
      p1Desc:
        'Live right/wrong highlighting on every keystroke, with optional sound and light vibration feedback. Full support for both English and Vietnamese.',
      p1Card1Title: 'Smart Mistake Drills',
      p1Card1Desc:
        'Automatically gathers your most mistyped words across 6 error types: missing, extra, wrong character, wrong accent, wrong case, and spacing — with hide/restore controls.',
      p1Card2Title: '10-Topic Text Library',
      p1Card2Desc:
        'Daily Life, Science, Technology, Education, Literature, History, Nature, Society, Health, and Culture — filter by difficulty, length, and favorites offline.',
      p1Card3Title: 'Custom Text & File Import',
      p1Card3Desc:
        'Type or paste your own text, or open TXT, DOCX, DOC, PDF, MD, HTML files directly on your device to practice the exact content you need.',
      p1Card4Title: 'Separate EN & VI Progress',
      p1Card4Desc:
        'Switch freely between English and Vietnamese while keeping each language’s roadmap, history, weak words, and records completely separate.',

      p2Kicker: 'Speed & Precision',
      p2Title: 'Two transparent WPM test modes',
      p2Desc:
        'Measure real-world mobile typing speed with a live WPM gauge, clear pass targets shown before starting, and saved details after every run.',
      p2Card1Title: 'Word Speed Test — 6 Tiers',
      p2Card1Desc:
        'Climb from Novice, Basic, Intermediate, Advanced, and Expert to Master across 15s, 30s, 60s, and 120s durations.',
      p2Card2Title: 'Text Test',
      p2Card2Desc:
        'Type full multi-sentence passages with capitalization, numbers, and punctuation across 3 difficulties (Easy, Normal, Hard) and 3 lengths (Short, Medium, Long).',
      p2Card3Title: 'Progressive Pass Targets',
      p2Card3Desc:
        'Minimum speed scales from 12 to 52 WPM (English) or 10 to 45 WPM (Vietnamese), alongside 90%–96% accuracy targets.',
      p2Card4Title: 'Fair & Reliable Scoring',
      p2Card4Desc:
        'Anti-paste protection and anomaly filtering ensure every WPM record and passed tier reflects genuine typing skill.',

      p3Kicker: 'Learn While Playing',
      p3Title: '2 reflex typing games that keep practice engaging',
      p3Desc:
        'Take a break between lessons with two fast-paced typing games built to sharpen reflexes and accuracy under time pressure.',
      p3Card1Title: 'Typing Defense',
      p3Card1Desc:
        'Type the words on advancing enemy tanks to fire your 3-barrel fortress and defend your base across 3 waves per stage.',
      p3Card2Title: 'Typing Survival',
      p3Card2Desc:
        'React on a 4-lane highway — type commands to switch lanes, fire the cannon, and activate your energy shield past obstacles while chaining combos.',
      p3Card3Title: '5 Stages & 3 Difficulties',
      p3Card3Desc:
        'Pick Easy, Normal, or Hard with smooth pacing progression suited for both beginners and fast typists.',
      p3Card4Title: 'Saved Records & Optional Revive',
      p3Card4Desc:
        'Tracks high scores, max combos, and wins inside Statistics. Optionally choose to watch a rewarded ad to revive during a game.',

      p4Kicker: 'Long-Term Progress',
      p4Title: 'Clear analytics & effortless daily habits',
      p4Desc:
        'Track measurable progress day by day and turn a few focused minutes into a lasting habit.',
      p4Card1Title: 'Daily Speed & Accuracy Charts',
      p4Card1Desc:
        'Monitor average WPM, personal records, accuracy trends, total practice time, weak words, and full session history.',
      p4Card2Title: 'Daily Goals & Streaks',
      p4Card2Desc:
        'Set a daily minute target, build your streak, and schedule optional local practice reminders at your preferred time.',
      p4Card3Title: 'PDF Achievement Reports',
      p4Card3Desc:
        'Export a clean PDF summary saved locally (Downloads/TypingMobile) or share it whenever you like.',
      p4Card4Title: 'Light & Dark Themes',
      p4Card4Desc:
        'Choose Light, Dark, or System themes for comfortable typing day or night.',

      roadmapEyebrow: '5-Level Roadmap',
      roadmapTitle: 'Structured progression from basics to endurance',
      roadmapDesc:
        'Each level breaks skills into short, bite-sized exercises and concludes with a timed assessment.',
      lvl1Title: 'Level 1 — QWERTY Keyboard Foundations',
      lvl1Desc:
        'Build central-zone rhythm, reach upper/lower rows and edges smoothly, and reduce neighbor-key slips.',
      lvl2Title: 'Level 2 — Key Chunks, Long Words & Phrases',
      lvl2Desc:
        'Develop fluency on digraph chunks, common endings, and longer words (plus Vietnamese diacritics in VI mode).',
      lvl3Title: 'Level 3 — Secondary Layers & Real Sentences',
      lvl3Desc:
        'Switch smoothly between capitalization, numbers, punctuation, and work/email symbols in everyday sentences.',
      lvl4Title: 'Level 4 — Multiline Text & Layouts',
      lvl4Desc:
        'Practice line-by-line lists, labelled fields, short emails, and realistic multi-line messages.',
      lvl5Title: 'Level 5 — Speed, Density & Endurance',
      lvl5Desc:
        'Tackle sprints, long sentences, awkward sequences, and number-dense text to sustain speed and stamina.',

      starsTitle: 'How 1–3 Star Grading Works',
      starsDesc:
        'Each timed Level Assessment evaluates both Net WPM and Accuracy together.',
      star1Label: 'Pass',
      star2Label: 'Mastery',
      star3Label: 'Excellence',
      starsNote:
        'Unlock rule: Finish before time runs out and earn at least 1★ to unlock the next level. Timing out or falling below 1★ awards 0★.',

      galleryEyebrow: 'App Preview',
      galleryTitle: 'Real screenshots straight from the app',
      galleryDesc:
        'Tap or click any screen to zoom in. Every image is captured directly from the app in dark mode.',
      galleryHint: 'Swipe sideways to browse · Tap any screenshot to zoom',
      galleryPrevAria: 'Previous screenshot',
      galleryNextAria: 'Next screenshot',
      lightboxCloseAria: 'Close',
      capHome: 'Home & Progress Overview',
      capRoadmap: 'Level & Lesson Details',
      capPractice: 'Live Typing Practice',
      capAssessment: 'Star-Graded Assessment',
      capSpeed: 'WPM Speed Test',
      capDefense: 'Typing Defense Game',
      capSurvival: 'Typing Survival Game',
      capStats: 'Daily Stats & Charts',

      privacyEyebrow: 'Privacy & Fairness',
      privacyTitle: 'Transparent data practices built for trust',
      privacyDesc:
        'Every statement below aligns directly with how the app runs, its Privacy Policy, and its Google Play Data Safety declarations.',
      trust1Title: 'Typing data stays locally on your device',
      trust1Desc:
        'Progress, session history, mistake stats, and display profile stay in private on-device Android storage. No account is required, we run no backend servers, typed content is never sent anywhere, and we do not integrate Firebase Analytics or Crashlytics.',
      trust2Title: 'Not a system keyboard',
      trust2Desc:
        'You type using your phone’s built-in keyboard inside the app’s screens. Typing Mobile never reads, logs, or monitors anything you type in other apps.',
      trust3Title: 'Transparent Google AdMob ads',
      trust3Desc:
        'To stay free, the app uses Google AdMob in 3 formats: banners (never shown while typing), frequency-capped interstitials after sessions, and rewarded ads (only when you actively choose to watch for a game revive), with Google UMP consent support — matching Google Play Data Safety.',
      trust4Title: 'Fair & reliable scoring',
      trust4Desc:
        'Built-in anti-paste protection and anomaly filtering ensure your WPM records, stars, and progress charts reflect genuine typing speed.',
      privacyBarText:
        'Intended for users aged 13 and older. Read full details on Android permissions, Google AdMob, and your data controls:',
      privacyBarBtn: 'Read Privacy Policy',

      faqEyebrow: 'Frequently Asked Questions',
      faqTitle: 'Quick answers before you install',
      faq1Q: 'Is the app free, and does it show ads?',
      faq1A:
        'Yes, it is free to download with no sign-up required. To support ongoing maintenance, it uses Google AdMob in 3 formats: banners on select screens (never while typing), frequency-capped interstitials after finishing a session, and rewarded ads that appear only when you actively choose to watch for a game revive.',
      faq2Q: 'Why are some test runs marked "not eligible" or excluded from records?',
      faq2A:
        'To keep scoring fair, the app blocks pasting/bulk autofill and filters abnormal results: runs exceeding the valid touch-typing cap (> 90 WPM) or below the minimum character count still display reference metrics but do not count toward records or tier passes. Also, the 15s quick mode is a warm-up (saves 15s records at ≥ 90% accuracy only); choose 30s or longer to pass a tier.',
      faq3Q: 'Where is my practice data stored? How do I delete data or export milestones?',
      faq3A:
        'All practice data is stored locally on your Android device; automatic cloud backup is disabled and no user server is operated. You can reset lesson progress or all local data in Settings, or uninstall the app to clear everything. To keep or share milestones, export a PDF report (saved to Downloads/TypingMobile; PDFs are for viewing/printing and cannot be re-imported).',
      faq4Q: 'Does Typing Mobile work offline?',
      faq4A:
        'Yes. All 5 roadmap levels, assessments, the Text Library, Mistake Practice, WPM tests, and both games work smoothly offline. Internet access is only used to load Google AdMob ads or open the Google Play page when you choose to.',
      faq5Q: 'Can I practice both English and Vietnamese, or import my own files?',
      faq5A:
        'Yes. English and Vietnamese are fully supported with completely separate roadmaps, history, error stats, and records. In Text Practice, you can also paste text or import TXT, DOCX, DOC, PDF, MD, HTML files locally on your device (processed only during the session; originals are not stored).',

      devEyebrow: 'Developer & Support',
      devTitle: 'Đại Mộng Trường Sinh',
      devDesc:
        'Built and maintained with a focus on clarity, reliability, and respect for user privacy. Found a bug or have a suggestion? Reach out via email below.',
      devLabelName: 'Developer:',
      devLabelEmail: 'Support email:',
      devLabelPlatform: 'Platform:',
      devPlatformVal: 'Android (Google Play)',
      devLabelVersion: 'Version:',
      copyEmail: 'Copy',
      copiedEmail: 'Copied',

      ctaTitle: 'Start improving your phone typing today',
      ctaDesc:
        'Just a few minutes a day to message, take notes, and type on your phone faster with fewer typos.',
      ctaAppSub: 'Android · Free · English & Vietnamese',

      footerCopy: '© 2026 Đại Mộng Trường Sinh.',
      footerPlay: 'Google Play',
      footerPolicy: 'Privacy Policy',
      footerContact: 'Contact Support'
    }
  };

  let currentLang = 'vi';
  let currentHeroScreen = 'home';

  const heroImg = document.getElementById('hero-screen-img');
  const heroChips = document.querySelectorAll('.hero-switch .chip-btn');
  const langButtons = document.querySelectorAll('.lang-btn');
  const privacyLinks = document.querySelectorAll('[data-privacy-link]');
  const langScreens = document.querySelectorAll('[data-screen]');
  const tabButtons = Array.from(document.querySelectorAll('.tab-btn'));
  const tabPanels = document.querySelectorAll('.feature-panel');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const siteHeader = document.querySelector('.site-header');
  const navAnchors = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  const spyTargets = navAnchors
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  const galleryItems = Array.from(document.querySelectorAll('#gallery-grid .gallery-item'));
  let lightboxIndex = -1;
  let lastFocusedEl = null;

  function screenPath(lang, key) {
    return `./assets/screens/${lang}/${key}.webp`;
  }

  function renderLightbox(index) {
    if (!lightbox || !lightboxImg || !lightboxCaption || !galleryItems.length) return;
    lightboxIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[lightboxIndex];
    const img = item.querySelector('img');
    const cap = item.querySelector('figcaption');
    if (img) {
      const key = img.getAttribute('data-screen');
      lightboxImg.setAttribute('src', key ? screenPath(currentLang, key) : img.getAttribute('src') || '');
      lightboxImg.setAttribute('alt', cap ? cap.textContent : img.alt);
    }
    lightboxCaption.textContent = cap ? cap.textContent : '';
  }

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'vi';
    const dict = translations[currentLang];

    document.documentElement.lang = currentLang;
    document.title = dict.pageTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', dict.pageDesc);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (key && dict[key] !== undefined) {
        el.setAttribute('aria-label', dict[key]);
      }
    });

    langButtons.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === currentLang));
    });

    const policyHref = currentLang === 'en' ? PRIVACY_URL_EN : PRIVACY_URL_VI;
    privacyLinks.forEach((link) => {
      link.setAttribute('href', policyHref);
    });

    langScreens.forEach((img) => {
      const key = img.getAttribute('data-screen');
      if (key) img.setAttribute('src', screenPath(currentLang, key));
    });

    if (heroImg) {
      heroImg.setAttribute('src', screenPath(currentLang, currentHeroScreen));
    }

    if (lightbox && lightbox.classList.contains('open') && lightboxIndex >= 0) {
      renderLightbox(lightboxIndex);
    }

    try {
      localStorage.setItem('tm_lang', currentLang);
    } catch (_) {
      // Ignore storage errors in private browsing
    }
  }

  // Language switcher
  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  // Hero preview switcher
  heroChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const next = chip.dataset.heroScreen || 'home';
      if (next === currentHeroScreen) return;
      currentHeroScreen = next;
      heroChips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
      if (heroImg) {
        heroImg.classList.add('is-switching');
        window.setTimeout(() => {
          heroImg.setAttribute('src', screenPath(currentLang, currentHeroScreen));
          heroImg.classList.remove('is-switching');
        }, 100);
      }
    });
  });

  // Feature tabs with keyboard arrow support
  function activateTab(btn, focusTab) {
    const targetId = btn.getAttribute('aria-controls');
    tabButtons.forEach((b) => {
      const active = b === btn;
      b.setAttribute('aria-selected', String(active));
      b.setAttribute('tabindex', active ? '0' : '-1');
    });
    tabPanels.forEach((panel) => {
      panel.classList.toggle('active', panel.id === targetId);
    });
    if (focusTab) btn.focus();
  }

  tabButtons.forEach((btn, idx) => {
    btn.setAttribute('tabindex', idx === 0 ? '0' : '-1');
    btn.addEventListener('click', () => activateTab(btn, false));
    btn.addEventListener('keydown', (e) => {
      let nextIdx = null;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabButtons.length;
      else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabButtons.length) % tabButtons.length;
      else if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = tabButtons.length - 1;
      if (nextIdx !== null) {
        e.preventDefault();
        activateTab(tabButtons[nextIdx], true);
      }
    });
  });

  // Mobile menu
  if (menuToggle && mobileMenu) {
    const closeMenu = () => {
      mobileMenu.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    };

    menuToggle.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });

    document.addEventListener('click', (e) => {
      if (!mobileMenu.classList.contains('open')) return;
      if (mobileMenu.contains(e.target) || menuToggle.contains(e.target)) return;
      closeMenu();
    });
  }

  // Copy support email
  if (copyEmailBtn) {
    let resetTimer;
    copyEmailBtn.addEventListener('click', async () => {
      const email = 'tuysinhmong@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
      } catch (_) {
        const temp = document.createElement('input');
        temp.value = email;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      copyEmailBtn.textContent = translations[currentLang].copiedEmail;
      clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        copyEmailBtn.textContent = translations[currentLang].copyEmail;
      }, 2000);
    });
  }

  // Lightbox
  function openLightbox(index) {
    if (!lightbox) return;
    lastFocusedEl = document.activeElement;
    renderLightbox(index);
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  galleryItems.forEach((item, idx) => {
    const thumb = item.querySelector('.gallery-thumb');
    if (!thumb) return;
    thumb.addEventListener('click', () => openLightbox(idx));
  });

  if (lightbox && lightboxClose && lightboxPrev && lightboxNext) {
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', () => renderLightbox(lightboxIndex - 1));
    lightboxNext.addEventListener('click', () => renderLightbox(lightboxIndex + 1));
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    // Touch swipe inside lightbox
    let touchStartX = 0;
    lightbox.addEventListener(
      'touchstart',
      (e) => {
        touchStartX = e.changedTouches[0].clientX;
      },
      { passive: true }
    );
    lightbox.addEventListener(
      'touchend',
      (e) => {
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 45) {
          renderLightbox(lightboxIndex + (dx < 0 ? 1 : -1));
        }
      },
      { passive: true }
    );

    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') renderLightbox(lightboxIndex - 1);
      else if (e.key === 'ArrowRight') renderLightbox(lightboxIndex + 1);
    });
  }

  // Header scroll state & active nav link
  let ticking = false;
  function updateOnScroll() {
    ticking = false;
    const y = window.scrollY || 0;
    if (siteHeader) siteHeader.classList.toggle('scrolled', y > 8);

    let activeId = '';
    spyTargets.forEach((section) => {
      if (section.getBoundingClientRect().top <= 140) activeId = section.id;
    });
    navAnchors.forEach((a) => {
      a.classList.toggle('active', a.getAttribute('href') === `#${activeId}`);
    });
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateOnScroll);
      }
    },
    { passive: true }
  );
  updateOnScroll();

  // Initial language: ?lang=en|vi -> localStorage -> default vi
  const urlLang = new URLSearchParams(window.location.search).get('lang');
  let savedLang = null;
  try {
    savedLang = localStorage.getItem('tm_lang');
  } catch (_) {}

  const initialLang =
    urlLang === 'en' || urlLang === 'vi'
      ? urlLang
      : savedLang === 'en' || savedLang === 'vi'
        ? savedLang
        : 'vi';

  applyLanguage(initialLang);
})();
