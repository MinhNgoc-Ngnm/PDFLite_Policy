import { CONTENT, type Content, type Lang } from './content'

const en: Partial<Content> = {
  tagline: 'The rules for using PDFLite',
  title: 'Terms of Use',
  summaryTitle: 'In short',
  summary: [
    'PDFLite is for reading and working on your own documents. Your files stay yours.',
    'Only open, edit and sign documents you have the right to use.',
    'Conversion and text recognition are automatic and may not always be exact. Check results before relying on them.',
    'The app has no ads and no in-app purchases.',
  ],
  sections: [
    {
      id: 'accept',
      title: 'Accepting these terms',
      paragraphs: [
        'These Terms of Use ("Terms") govern your use of the PDFLite app ("the app", "we") on iPhone, iPad and Android. By downloading or using the app you agree to them and to our Privacy Policy. If you do not agree, do not use the app.',
        'If you are under the age needed to form a binding contract where you live, a parent or guardian must accept these Terms for you.',
      ],
    },
    {
      id: 'license',
      title: 'License to use the app',
      paragraphs: [
        'We give you a limited, personal, non-exclusive, non-transferable, revocable license to install and use the app on devices that you own or control, under the usage rules of the store you got it from (the Apple Media Services Terms or the Google Play Terms of Service). You may not copy, modify, reverse engineer, sell, rent or sublicense the app, except where the law allows it.',
      ],
    },
    {
      id: 'content',
      title: 'Your documents',
      paragraphs: [
        'You own your documents and the files you make with the app. They are processed and stored on your device and we never receive them, so we claim no rights over them. You are responsible for what you open, change, sign and share, and for having the right to do so.',
      ],
    },
    {
      id: 'use',
      title: 'Acceptable use',
      paragraphs: ['You agree not to use the app to:'],
      items: [
        [
          'Break the law',
          'Violate any law or the rights of others, including copyright, or remove protection from documents you are not allowed to open.',
        ],
        [
          'Forge or deceive',
          'Sign for someone else, alter documents to mislead people, or pass off an edited document as the original.',
        ],
        ['Harm the app', 'Interfere with, attack or bypass the security of the app.'],
      ],
    },
    {
      id: 'signatures',
      title: 'Signatures',
      paragraphs: [
        'A signature you draw in PDFLite is an image placed on the page. It is not a certified digital signature, and whether it is accepted depends on the person or organisation receiving the document and the law that applies.',
      ],
    },
    {
      id: 'accuracy',
      title: 'Conversion and text recognition',
      paragraphs: [
        'Office files are converted to PDF on the device, so fonts, spacing, tables and charts can differ from the original. Text recognition may misread words, especially in poor light or handwriting. Compression changes image quality. Check the result before you rely on it. The original file is never changed unless you choose to save over it.',
      ],
    },
    {
      id: 'backups',
      title: 'Keep your own copies',
      paragraphs: [
        'Saving over an original, deleting a file or setting a password you forget cannot be undone by us, because we have no copy of your files. Keep backups of documents that matter to you.',
      ],
    },
    {
      id: 'ip',
      title: 'Intellectual property',
      paragraphs: [
        'The app, its design, icons, code and text belong to us or our licensors and are protected by law. Open-source components are used under their own licenses. These Terms give you no ownership of the app.',
      ],
    },
    {
      id: 'disclaimer',
      title: 'Disclaimer',
      paragraphs: [
        'The app is provided "as is" and "as available", without promises that it will be error-free or uninterrupted, or that it will open every file. To the extent the law allows, we disclaim all warranties, express or implied, including fitness for a particular purpose.',
      ],
    },
    {
      id: 'liability',
      title: 'Limit of liability',
      paragraphs: [
        'To the extent the law allows, we are not liable for indirect, incidental or consequential loss, or for loss of data, profit or opportunity, arising from your use of the app. Nothing in these Terms limits liability that cannot be limited by law, and your legal rights as a consumer remain.',
      ],
    },
    {
      id: 'termination',
      title: 'Ending use',
      paragraphs: [
        'You may stop using the app at any time by deleting it. We may suspend or end your access if you seriously break these Terms. Sections that by nature should continue (such as ownership, disclaimer and liability) continue after that.',
      ],
    },
    {
      id: 'stores',
      title: 'Apple and Google',
      paragraphs: [
        'These Terms are between you and us, not Apple or Google. Neither has a duty to provide support or maintenance for the app. If you got the app from the App Store: if it fails to meet a warranty, you may tell Apple to refund the purchase price, and Apple has no other warranty duty; we, not Apple, handle claims about the app, including product liability, legal compliance and intellectual property claims; Apple and its subsidiaries are third-party beneficiaries of these Terms and may enforce them against you. You confirm that you are not in a country under a US embargo or on a US list of restricted parties.',
      ],
    },
    {
      id: 'law',
      title: 'Governing law',
      paragraphs: [
        'These Terms are governed by the laws of Vietnam, without regard to conflict-of-law rules. Courts in Vietnam have jurisdiction, but this does not remove mandatory consumer rights you have under the laws of the place where you live.',
      ],
    },
    {
      id: 'changes',
      title: 'Changes to these terms',
      paragraphs: [
        'We may update these Terms, for example when we add features. The date at the top shows the latest version. If you keep using the app after a change, you accept the new Terms. We will highlight significant changes in the app or on this page.',
      ],
    },
    {
      id: 'contact',
      title: 'Contact us',
      paragraphs: ['If you have questions about these Terms, email or call us:'],
    },
  ],
}

const vi: Partial<Content> = {
  tagline: 'Quy tắc khi sử dụng PDFLite',
  title: 'Điều khoản sử dụng',
  summaryTitle: 'Tóm tắt',
  summary: [
    'PDFLite dùng để đọc và xử lý tài liệu của chính bạn. Tệp của bạn vẫn thuộc về bạn.',
    'Chỉ mở, sửa và ký những tài liệu bạn có quyền sử dụng.',
    'Chuyển đổi và nhận dạng chữ là tự động nên có thể chưa chính xác. Hãy kiểm tra kết quả trước khi dùng.',
    'Ứng dụng không có quảng cáo và không có giao dịch mua trong ứng dụng.',
  ],
  sections: [
    {
      id: 'accept',
      title: 'Chấp nhận điều khoản',
      paragraphs: [
        'Điều khoản sử dụng này ("Điều khoản") điều chỉnh việc bạn dùng ứng dụng PDFLite ("ứng dụng", "chúng tôi") trên iPhone, iPad và Android. Khi tải hoặc dùng ứng dụng, bạn đồng ý với Điều khoản này và Chính sách quyền riêng tư. Nếu không đồng ý, vui lòng không dùng ứng dụng.',
        'Nếu bạn chưa đủ tuổi giao kết hợp đồng theo luật nơi bạn sống, cha mẹ hoặc người giám hộ cần chấp nhận Điều khoản này thay bạn.',
      ],
    },
    {
      id: 'license',
      title: 'Giấy phép sử dụng',
      paragraphs: [
        'Chúng tôi cấp cho bạn giấy phép có giới hạn, cá nhân, không độc quyền, không chuyển nhượng và có thể thu hồi để cài đặt và dùng ứng dụng trên thiết bị do bạn sở hữu hoặc kiểm soát, theo quy tắc sử dụng của cửa hàng bạn tải về (Điều khoản Dịch vụ Phương tiện của Apple hoặc Điều khoản Dịch vụ của Google Play). Bạn không được sao chép, sửa đổi, dịch ngược, bán, cho thuê hay cấp phép lại ứng dụng, trừ khi luật cho phép.',
      ],
    },
    {
      id: 'content',
      title: 'Tài liệu của bạn',
      paragraphs: [
        'Tài liệu và các tệp bạn tạo bằng ứng dụng thuộc về bạn. Chúng được xử lý và lưu trên máy của bạn, chúng tôi không nhận được nên không đòi quyền nào đối với chúng. Bạn chịu trách nhiệm về những gì mình mở, sửa, ký và chia sẻ, và về việc có quyền làm điều đó.',
      ],
    },
    {
      id: 'use',
      title: 'Sử dụng hợp lệ',
      paragraphs: ['Bạn đồng ý không dùng ứng dụng để:'],
      items: [
        [
          'Vi phạm pháp luật',
          'Vi phạm pháp luật hoặc quyền của người khác, kể cả bản quyền, hoặc gỡ bảo vệ khỏi tài liệu bạn không được phép mở.',
        ],
        [
          'Giả mạo hay lừa dối',
          'Ký thay người khác, sửa tài liệu nhằm gây hiểu lầm, hoặc đưa tài liệu đã sửa ra như bản gốc.',
        ],
        ['Gây hại cho ứng dụng', 'Can thiệp, tấn công hoặc vượt qua cơ chế bảo mật của ứng dụng.'],
      ],
    },
    {
      id: 'signatures',
      title: 'Chữ ký',
      paragraphs: [
        'Chữ ký bạn vẽ trong PDFLite là một hình ảnh đặt lên trang. Đây không phải chữ ký số có chứng thư, và việc chữ ký được chấp nhận hay không tuỳ vào người hoặc tổ chức nhận tài liệu và pháp luật áp dụng.',
      ],
    },
    {
      id: 'accuracy',
      title: 'Chuyển đổi và nhận dạng chữ',
      paragraphs: [
        'Tệp Office được chuyển sang PDF ngay trên máy nên font, khoảng cách, bảng và biểu đồ có thể khác bản gốc. Nhận dạng chữ có thể đọc sai, nhất là khi thiếu sáng hoặc chữ viết tay. Nén làm thay đổi chất lượng ảnh. Hãy kiểm tra kết quả trước khi dùng. Tệp gốc không bao giờ bị thay đổi trừ khi bạn chọn lưu đè.',
      ],
    },
    {
      id: 'backups',
      title: 'Tự giữ bản sao',
      paragraphs: [
        'Lưu đè bản gốc, xoá tệp hay quên mật khẩu đã đặt là những việc chúng tôi không thể khôi phục, vì chúng tôi không có bản sao tệp của bạn. Hãy sao lưu những tài liệu quan trọng.',
      ],
    },
    {
      id: 'ip',
      title: 'Sở hữu trí tuệ',
      paragraphs: [
        'Ứng dụng, thiết kế, biểu tượng, mã nguồn và văn bản thuộc về chúng tôi hoặc bên cấp phép và được pháp luật bảo vệ. Các thành phần mã nguồn mở được dùng theo giấy phép riêng của chúng. Điều khoản này không trao cho bạn quyền sở hữu ứng dụng.',
      ],
    },
    {
      id: 'disclaimer',
      title: 'Miễn trừ',
      paragraphs: [
        'Ứng dụng được cung cấp "nguyên trạng" và "theo khả năng sẵn có", không cam kết không có lỗi, không gián đoạn hay mở được mọi tệp. Trong phạm vi luật cho phép, chúng tôi từ chối mọi bảo đảm, rõ ràng hay ngầm định, kể cả sự phù hợp cho một mục đích cụ thể.',
      ],
    },
    {
      id: 'liability',
      title: 'Giới hạn trách nhiệm',
      paragraphs: [
        'Trong phạm vi luật cho phép, chúng tôi không chịu trách nhiệm về thiệt hại gián tiếp, ngẫu nhiên hay hệ quả, hoặc mất dữ liệu, lợi nhuận, cơ hội, phát sinh từ việc bạn dùng ứng dụng. Không điều nào trong Điều khoản này giới hạn trách nhiệm mà luật không cho phép giới hạn, và quyền người tiêu dùng của bạn vẫn được giữ nguyên.',
      ],
    },
    {
      id: 'termination',
      title: 'Chấm dứt sử dụng',
      paragraphs: [
        'Bạn có thể ngừng dùng ứng dụng bất cứ lúc nào bằng cách xoá nó. Chúng tôi có thể tạm ngừng hoặc chấm dứt quyền truy cập của bạn nếu bạn vi phạm nghiêm trọng Điều khoản này. Các mục có bản chất cần tiếp tục (như sở hữu, miễn trừ và trách nhiệm) vẫn có hiệu lực sau đó.',
      ],
    },
    {
      id: 'stores',
      title: 'Apple và Google',
      paragraphs: [
        'Điều khoản này là giữa bạn và chúng tôi, không phải Apple hay Google. Không bên nào trong số đó có nghĩa vụ hỗ trợ hay bảo trì ứng dụng. Nếu bạn tải ứng dụng từ App Store: khi ứng dụng không đáp ứng một bảo đảm, bạn có thể yêu cầu Apple hoàn lại giá mua, và Apple không có nghĩa vụ bảo hành nào khác; chúng tôi, không phải Apple, xử lý các khiếu nại về ứng dụng, gồm trách nhiệm sản phẩm, tuân thủ pháp luật và sở hữu trí tuệ; Apple và các công ty con là bên thụ hưởng thứ ba của Điều khoản này và có thể thực thi chúng đối với bạn. Bạn xác nhận mình không ở quốc gia bị Hoa Kỳ cấm vận hay nằm trong danh sách bên bị hạn chế của Hoa Kỳ.',
      ],
    },
    {
      id: 'law',
      title: 'Luật áp dụng',
      paragraphs: [
        'Điều khoản này chịu sự điều chỉnh của pháp luật Việt Nam, không áp dụng quy tắc xung đột pháp luật. Toà án tại Việt Nam có thẩm quyền, nhưng điều này không loại bỏ các quyền bắt buộc của người tiêu dùng theo luật nơi bạn sinh sống.',
      ],
    },
    {
      id: 'changes',
      title: 'Thay đổi điều khoản',
      paragraphs: [
        'Chúng tôi có thể cập nhật Điều khoản này, ví dụ khi thêm tính năng. Ngày ở đầu trang cho biết phiên bản mới nhất. Nếu bạn tiếp tục dùng ứng dụng sau thay đổi, bạn chấp nhận Điều khoản mới. Thay đổi quan trọng sẽ được nêu rõ trong ứng dụng hoặc trên trang này.',
      ],
    },
    {
      id: 'contact',
      title: 'Liên hệ',
      paragraphs: ['Nếu có câu hỏi về Điều khoản này, hãy gửi email hoặc gọi:'],
    },
  ],
}

export const TERMS: Record<Lang, Content> = {
  en: { ...CONTENT.en, ...en },
  vi: { ...CONTENT.vi, ...vi },
}
