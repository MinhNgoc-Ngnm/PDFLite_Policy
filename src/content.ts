export type Lang = 'en' | 'vi'

/** Thông tin chung của trang: tên app, liên hệ hỗ trợ và ngày cập nhật. */
export const CONFIG = {
  appName: 'PDFLite',
  contactEmail: 'cindypittman597304@gmail.com',
  contactPhone: '+84385514788',
  issuesUrl: 'https://github.com/MinhNgoc-Ngnm/PDFLite_Policy/issues',
  lastUpdated: '2026-12-08',
}

export interface Section {
  id: string
  title: string
  /** Đoạn văn. */
  paragraphs?: string[]
  /** Danh sách gạch đầu dòng: [in đậm, mô tả]. */
  items?: [string, string][]
}

export interface Content {
  tagline: string
  title: string
  updatedLabel: string
  summaryTitle: string
  summary: string[]
  tocTitle: string
  sections: Section[]
  contactLabel: string
  issuesLabel: string
  langLabel: string
  topLabel: string
  navPrivacy: string
  navTerms: string
  skip: string
  footer: string
}

const en: Content = {
  tagline: 'Read, edit and scan documents on your phone',
  title: 'Privacy Policy',
  updatedLabel: 'Last updated',
  summaryTitle: 'In short',
  summary: [
    'No account or sign-in. We do not collect your name, email or any other personal data.',
    'Your documents are opened, edited, converted and scanned on your device, and never uploaded by PDFLite.',
    'PDFLite has no server of its own and no cloud storage.',
    'No ads, no analytics, no tracking and no in-app purchases.',
  ],
  tocTitle: 'Contents',
  contactLabel: 'Contact',
  issuesLabel: 'Send feedback on GitHub',
  langLabel: 'Language',
  topLabel: 'Back to top',
  navPrivacy: 'Privacy',
  navTerms: 'Terms',
  skip: 'Skip to content',
  footer: 'All rights reserved.',
  sections: [
    {
      id: 'intro',
      title: 'Introduction',
      paragraphs: [
        'PDFLite ("the app", "we") is a document reader and PDF toolkit for iPhone, iPad and Android. It opens PDF, Word, Excel, PowerPoint and text files, edits and signs PDFs, converts files to PDF, scans paper and recognises text in photos. This policy explains what the app handles, why, and the choices you have. It matches the Privacy policy page in the app\'s Settings.',
        'By using the app you agree to this policy. If you do not agree, please do not use the app.',
      ],
    },
    {
      id: 'data',
      title: 'Information the app handles',
      items: [
        [
          'Documents you open',
          'PDFLite reads the files you import, open from another app or, on Android, the documents it lists after you allow file access. Files it creates (merged, split, compressed, converted, scanned or signed copies) are saved in the PDFLite folder on your device.',
        ],
        [
          'Camera',
          'The camera turns on only while you scan pages or take a photo of text to recognise. Scanned pages go into the PDF you save; they are not added to your photo library.',
        ],
        [
          'Photos you choose',
          'For Image to PDF or text recognition, PDFLite only receives the photos you pick in the system photo picker. It cannot read the rest of your library.',
        ],
        [
          'Your signature',
          'The last signature you drew is kept in the app\'s private storage so you can place it again. It is never sent anywhere.',
        ],
        [
          'Settings and history',
          'Your language, appearance, recent and starred files, recent searches and the page you were reading are kept in the app\'s own storage on your device.',
        ],
      ],
    },
    {
      id: 'on-device',
      title: 'Processed on your device',
      paragraphs: [
        'Reading, editing, merging, splitting, compressing, watermarking, password protection, conversion to PDF, scanning and text recognition all run on the device. On iPhone and iPad, scanning and text recognition use Apple\'s VisionKit and Vision frameworks. PDFLite has no server and never uploads your documents.',
      ],
    },
    {
      id: 'services',
      title: 'Services from Google and Apple',
      paragraphs: [
        'On Android, the document scanner and text recognition are provided by Google Play services (ML Kit), which may download their models once. The prompt to rate the app comes from the App Store or Google Play. These services are run by Apple and Google under their own privacy policies; PDFLite does not send them your documents.',
      ],
    },
    {
      id: 'permissions',
      title: 'Permissions',
      items: [
        ['Camera', 'Used only while you scan or photograph text.'],
        [
          'All files access (Android)',
          'Lets PDFLite list the PDF, Word, Excel and PowerPoint files already on your phone and save new files to Documents/PDFLite. Without it, the app shows only the files you import.',
        ],
        [
          'Notifications (Android)',
          'Used only for new document alerts, and only if you turn them on in Settings.',
        ],
      ],
    },
    {
      id: 'not-collected',
      title: 'What we do not collect',
      paragraphs: [
        'We do not collect, store, share or sell personal data. The app has no account, no advertising, no third-party analytics or tracking tools, and it does not track you across other apps or websites. If this ever changes, this page will say so first and you will be asked before anything is collected.',
      ],
    },
    {
      id: 'feedback',
      title: 'Feedback you send',
      paragraphs: [
        'Send feedback and Contact us open your own email app. The message contains what you write plus the app version, system version and language. It never contains file names or documents unless you attach them yourself. We use your email only to reply to you.',
      ],
    },
    {
      id: 'sharing',
      title: 'When you share',
      paragraphs: [
        'Documents leave the app only when you share, print or open them in another app. The app or person that receives them handles the files under their own policy.',
      ],
    },
    {
      id: 'storage',
      title: 'Storage and retention',
      paragraphs: [
        'Your data stays on your device until you delete it or uninstall the app. We keep no copy. Files PDFLite saves to Documents/PDFLite (Android) or its folder in the Files app (iPhone and iPad) stay there until you delete them. Device backups to iCloud, Google or a computer may include this data and are managed by those services.',
      ],
    },
    {
      id: 'choices',
      title: 'Your choices and rights',
      items: [
        [
          'Permissions',
          'You can allow or withdraw camera, file and notification access at any time in your device\'s Settings.',
        ],
        [
          'Delete data',
          'Delete a file from its menu, remove it from Recent, or clear recent searches. Uninstalling the app removes its settings, history and saved signature.',
        ],
        [
          'Your rights',
          'Because we hold no personal data about you, there is usually nothing for us to access, correct or erase. If your local law (such as GDPR, CCPA or Vietnam\'s Decree 13/2023) gives you rights, contact us and we will help.',
        ],
      ],
    },
    {
      id: 'children',
      title: 'Children',
      paragraphs: [
        'The app does not collect personal information from anyone, including children.',
      ],
    },
    {
      id: 'security',
      title: 'Security',
      paragraphs: [
        'Your data stays on your device and is protected by the system\'s security features such as the app sandbox and device encryption. Passwords you set on a PDF are written into that file and are not stored by the app.',
      ],
    },
    {
      id: 'changes',
      title: 'Changes to this policy',
      paragraphs: [
        'We may update this policy, for example when we add a feature. The date at the top shows the latest version. Significant changes will be noted in the app or on this page.',
      ],
    },
    {
      id: 'contact',
      title: 'Contact us',
      paragraphs: ['If you have questions about this policy or the app, email or call us:'],
    },
  ],
}

const vi: Content = {
  tagline: 'Đọc, sửa và quét tài liệu ngay trên điện thoại',
  title: 'Chính sách quyền riêng tư',
  updatedLabel: 'Cập nhật lần cuối',
  summaryTitle: 'Tóm tắt',
  summary: [
    'Không cần tài khoản hay đăng nhập. Chúng tôi không thu thập tên, email hay bất kỳ dữ liệu cá nhân nào.',
    'Tài liệu được mở, sửa, chuyển đổi và quét ngay trên máy, PDFLite không tải lên đâu cả.',
    'PDFLite không có máy chủ riêng và không có lưu trữ đám mây.',
    'Không quảng cáo, không phân tích, không theo dõi và không có giao dịch mua trong ứng dụng.',
  ],
  tocTitle: 'Mục lục',
  contactLabel: 'Liên hệ',
  issuesLabel: 'Gửi góp ý trên GitHub',
  langLabel: 'Ngôn ngữ',
  topLabel: 'Lên đầu trang',
  navPrivacy: 'Quyền riêng tư',
  navTerms: 'Điều khoản',
  skip: 'Chuyển đến nội dung',
  footer: 'Bảo lưu mọi quyền.',
  sections: [
    {
      id: 'intro',
      title: 'Giới thiệu',
      paragraphs: [
        'PDFLite ("ứng dụng", "chúng tôi") là ứng dụng đọc tài liệu và bộ công cụ PDF cho iPhone, iPad và Android. Ứng dụng mở tệp PDF, Word, Excel, PowerPoint và văn bản, sửa và ký PDF, chuyển tệp sang PDF, quét giấy và nhận dạng chữ trong ảnh. Chính sách này giải thích ứng dụng xử lý những gì, vì sao, và bạn có những lựa chọn nào. Nội dung khớp với trang Chính sách quyền riêng tư trong Cài đặt của ứng dụng.',
        'Khi dùng ứng dụng, bạn đồng ý với chính sách này. Nếu không đồng ý, vui lòng không dùng ứng dụng.',
      ],
    },
    {
      id: 'data',
      title: 'Thông tin ứng dụng xử lý',
      items: [
        [
          'Tài liệu bạn mở',
          'PDFLite đọc các tệp bạn nhập, mở từ ứng dụng khác hoặc, trên Android, các tài liệu được liệt kê sau khi bạn cho phép truy cập tệp. Tệp ứng dụng tạo ra (bản ghép, tách, nén, chuyển đổi, quét hay đã ký) được lưu vào thư mục PDFLite trên máy.',
        ],
        [
          'Camera',
          'Camera chỉ bật khi bạn quét trang hoặc chụp ảnh chữ để nhận dạng. Trang quét được đưa vào tệp PDF bạn lưu, không thêm vào thư viện ảnh.',
        ],
        [
          'Ảnh bạn chọn',
          'Với Ảnh sang PDF hoặc nhận dạng chữ, PDFLite chỉ nhận những ảnh bạn chọn trong trình chọn ảnh của hệ thống và không đọc được phần còn lại của thư viện.',
        ],
        [
          'Chữ ký của bạn',
          'Chữ ký vẽ gần nhất được giữ trong bộ nhớ riêng của ứng dụng để bạn đặt lại lần sau. Chữ ký không bao giờ được gửi đi.',
        ],
        [
          'Cài đặt và lịch sử',
          'Ngôn ngữ, giao diện, tệp gần đây, tệp gắn sao, tìm kiếm gần đây và trang đang đọc dở được lưu trong bộ nhớ riêng của ứng dụng trên máy.',
        ],
      ],
    },
    {
      id: 'on-device',
      title: 'Xử lý ngay trên máy',
      paragraphs: [
        'Đọc, sửa, ghép, tách, nén, đóng dấu, đặt mật khẩu, chuyển sang PDF, quét và nhận dạng chữ đều chạy trên máy. Trên iPhone và iPad, quét và nhận dạng chữ dùng framework VisionKit và Vision của Apple. PDFLite không có máy chủ và không bao giờ tải tài liệu của bạn lên.',
      ],
    },
    {
      id: 'services',
      title: 'Dịch vụ của Google và Apple',
      paragraphs: [
        'Trên Android, trình quét tài liệu và nhận dạng chữ do Google Play services (ML Kit) cung cấp, có thể tải mô hình về một lần. Lời mời đánh giá ứng dụng do App Store hoặc Google Play hiển thị. Các dịch vụ này do Apple và Google vận hành theo chính sách riêng của họ; PDFLite không gửi tài liệu của bạn cho họ.',
      ],
    },
    {
      id: 'permissions',
      title: 'Quyền truy cập',
      items: [
        ['Camera', 'Chỉ dùng khi bạn quét hoặc chụp ảnh chữ.'],
        [
          'Truy cập mọi tệp (Android)',
          'Cho PDFLite liệt kê các tệp PDF, Word, Excel, PowerPoint sẵn có trên máy và lưu tệp mới vào Documents/PDFLite. Nếu không cấp, ứng dụng chỉ hiện tệp bạn nhập.',
        ],
        [
          'Thông báo (Android)',
          'Chỉ dùng cho thông báo tài liệu mới, và chỉ khi bạn bật trong Cài đặt.',
        ],
      ],
    },
    {
      id: 'not-collected',
      title: 'Những gì chúng tôi không thu thập',
      paragraphs: [
        'Chúng tôi không thu thập, lưu trữ, chia sẻ hay bán dữ liệu cá nhân. Ứng dụng không có tài khoản, không quảng cáo, không dùng công cụ phân tích hay theo dõi của bên thứ ba, và không theo dõi bạn qua ứng dụng hay trang web khác. Nếu điều này thay đổi, trang này sẽ nêu rõ trước và bạn sẽ được hỏi trước khi có bất cứ thứ gì được thu thập.',
      ],
    },
    {
      id: 'feedback',
      title: 'Góp ý bạn gửi',
      paragraphs: [
        'Gửi góp ý và Liên hệ mở ứng dụng email của chính bạn. Thư gồm nội dung bạn viết, phiên bản ứng dụng, phiên bản hệ điều hành và ngôn ngữ. Thư không bao giờ chứa tên tệp hay tài liệu trừ khi bạn tự đính kèm. Chúng tôi chỉ dùng email của bạn để trả lời.',
      ],
    },
    {
      id: 'sharing',
      title: 'Khi bạn chia sẻ',
      paragraphs: [
        'Tài liệu chỉ rời khỏi ứng dụng khi bạn chia sẻ, in hoặc mở bằng ứng dụng khác. Ứng dụng hay người nhận sẽ xử lý tệp theo chính sách của họ.',
      ],
    },
    {
      id: 'storage',
      title: 'Lưu trữ và thời gian giữ',
      paragraphs: [
        'Dữ liệu nằm trên máy cho đến khi bạn xoá hoặc gỡ ứng dụng. Chúng tôi không giữ bản sao nào. Tệp PDFLite lưu vào Documents/PDFLite (Android) hoặc thư mục của ứng dụng trong app Tệp (iPhone, iPad) vẫn còn đó cho đến khi bạn xoá. Bản sao lưu máy lên iCloud, Google hay máy tính có thể chứa dữ liệu này và do các dịch vụ đó quản lý.',
      ],
    },
    {
      id: 'choices',
      title: 'Lựa chọn và quyền của bạn',
      items: [
        [
          'Quyền truy cập',
          'Bạn có thể cho phép hoặc thu hồi quyền camera, tệp và thông báo bất cứ lúc nào trong Cài đặt của máy.',
        ],
        [
          'Xoá dữ liệu',
          'Xoá tệp từ menu của tệp, gỡ khỏi Gần đây, hoặc xoá tìm kiếm gần đây. Gỡ ứng dụng sẽ xoá cài đặt, lịch sử và chữ ký đã lưu.',
        ],
        [
          'Quyền của bạn',
          'Vì chúng tôi không giữ dữ liệu cá nhân của bạn nên thường không có gì để truy cập, sửa hay xoá. Nếu luật nơi bạn ở (như GDPR, CCPA hoặc Nghị định 13/2023/NĐ-CP) cho bạn quyền, hãy liên hệ và chúng tôi sẽ hỗ trợ.',
        ],
      ],
    },
    {
      id: 'children',
      title: 'Trẻ em',
      paragraphs: ['Ứng dụng không thu thập thông tin cá nhân của bất kỳ ai, kể cả trẻ em.'],
    },
    {
      id: 'security',
      title: 'Bảo mật',
      paragraphs: [
        'Dữ liệu nằm trên máy và được bảo vệ bởi các tính năng bảo mật của hệ điều hành như sandbox ứng dụng và mã hoá thiết bị. Mật khẩu bạn đặt cho PDF được ghi vào chính tệp đó, ứng dụng không lưu lại.',
      ],
    },
    {
      id: 'changes',
      title: 'Thay đổi chính sách',
      paragraphs: [
        'Chúng tôi có thể cập nhật chính sách này, ví dụ khi thêm tính năng. Ngày ở đầu trang cho biết phiên bản mới nhất. Thay đổi quan trọng sẽ được thông báo trong ứng dụng hoặc trên trang này.',
      ],
    },
    {
      id: 'contact',
      title: 'Liên hệ',
      paragraphs: ['Nếu có câu hỏi về chính sách này hoặc về ứng dụng, hãy gửi email hoặc gọi:'],
    },
  ],
}

export const CONTENT: Record<Lang, Content> = { en, vi }
