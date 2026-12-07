/**
 * Wedding Invitation Configuration Schema
 * Chỉ cần thay đổi dữ liệu trong file này để tạo một thiệp cưới hoàn toàn mới!
 */
window.WEDDING_CONFIG = {
  // 1. Cấu hình chung & Theme
  meta: {
    title: "Thiệp Cưới — Nam & Hằng",
    description: "Trân trọng kính mời bạn tới chung vui cùng gia đình chúng mình!",
    ogImage: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80",
    heroImage: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80",
    theme: "romantic-rose", // "romantic-rose" | "emerald" | "crimson" | "luxury-gold"
    musicUrl: "https://assets.mixkit.co/music/preview/mixkit-beautiful-dream-493.mp3", // Nhạc nền mp3
    weddingDate: "2026-12-25T11:00:00+07:00", // ISO 8601 để đếm ngược
  },

  // 2. Thông tin Cô Dâu & Chú Rể
  couple: {
    groom: {
      name: "Hoàng Nam",
      role: "Chú rể",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
      parents: "Ông: Nguyễn Văn A & Bà: Trần Thị B",
      hometown: "Hà Nội",
      bank: {
        bankId: "MB", // Mã ngân hàng VietQR: MB, VCB, TCB, ACB, BIDV...
        accountNo: "0987654321",
        accountName: "NGUYEN HOANG NAM",
        branch: "Hà Nội"
      }
    },
    bride: {
      name: "Thu Hằng",
      role: "Cô dâu",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
      parents: "Ông: Lê Văn C & Bà: Phạm Thị D",
      hometown: "Đà Lạt",
      bank: {
        bankId: "VCB",
        accountNo: "1234567890",
        accountName: "LE THU HANG",
        branch: "Chi nhánh Đà Lạt"
      }
    }
  },

  // 3. Lời ngỏ từ cặp đôi
  invitationMessage: {
    subtitle: "SAVE THE DATE",
    title: "Trân Trọng Kính Mời",
    content: "Tình yêu không phải là tìm một người hoàn hảo, mà là học cách nhìn thấy những điều tuyệt vời từ một người không hoàn hảo. Sau bao năm đồng hành, chúng mình hạnh phúc thông báo ngày chung đôi.",
  },

  // 4. Các sự kiện cưới (Lễ Vu Quy, Lễ Thành Hôn, Tiệc Mừng)
  events: [
    {
      id: "ceremony",
      title: "Lễ Thành Hôn",
      time: "09:00",
      dateLunar: "Ngày 16 tháng 11 năm Bính Ngọ (Âm lịch)",
      dateSolar: "Thứ Sáu, 25/12/2026",
      locationName: "Tư gia Nhà Trai",
      address: "Số 123 Đường Hoàng Hoa Thám, Ba Đình, Hà Nội",
      mapUrl: "https://maps.google.com/?q=Ba+Dinh+Ha+Noi",
      calendarTitle: "Lễ Thành Hôn — Nam & Hằng",
    },
    {
      id: "reception",
      title: "Tiệc Cưới Chung Vui",
      time: "11:30",
      dateLunar: "Ngày 16 tháng 11 năm Bính Ngọ (Âm lịch)",
      dateSolar: "Thứ Sáu, 25/12/2026",
      locationName: "Trung Tâm Tiệc Cưới Trống Đồng Palace",
      address: "Tầng 3, Tòa nhà Grand Plaza, Trần Duy Hưng, Hà Nội",
      mapUrl: "https://maps.google.com/?q=Trong+Dong+Palace",
      calendarTitle: "Tiệc Cưới Chung Vui — Nam & Hằng",
    }
  ],

  // 5. Album ảnh cưới tiêu biểu
  gallery: [
    "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=800&q=80"
  ],

  // 6. Cấu hình nhận phản hồi (RSVP & Lời chúc)
  rsvp: {
    enable: true,
    supabaseTable: "wedding_wishes", // Hoặc Google Sheet Webhook URL
    deadline: "2026-12-20"
  }
};
