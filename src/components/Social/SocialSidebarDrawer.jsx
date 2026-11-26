import React, { useState } from "react";

export default function SocialSidebarDrawer({ isOpen, onClose }) {
  const [selectedPlatform, setSelectedPlatform] = useState("all");
  const [postContent, setPostContent] = useState("");
  const [postPlatform, setPostPlatform] = useState("facebook");

  // Danh sách các kênh mạng xã hội (Kiểu danh sách kênh như YouTube)
  const channels = [
    { id: "all", name: "Tất cả nền tảng", icon: "🌐", count: "12 bài" },
    {
      id: "facebook",
      name: "Facebook Fanpage",
      icon: "📘",
      count: "5 bài",
      link: "https://facebook.com",
      followers: "25.000 Follower",
    },
    {
      id: "instagram",
      name: "Instagram",
      icon: "📸",
      count: "4 bài",
      link: "https://instagram.com",
      followers: "@chain.coffee.tea",
    },
    {
      id: "zalo",
      name: "Zalo Official Account",
      icon: "💬",
      count: "3 bài",
      link: "https://zalo.me",
      followers: "@ChainCoffeeTea",
    },
    {
      id: "tiktok",
      name: "TikTok Channel",
      icon: "🎵",
      count: "8 video",
      link: "https://tiktok.com",
      followers: "42.500 Follower",
    },
    {
      id: "youtube",
      name: "YouTube F&B Shorts",
      icon: "▶️",
      count: "15 video",
      link: "https://youtube.com",
      followers: "10.200 Sub",
    },
  ];

  // Danh sách bài đăng mẫu
  const [posts, setPosts] = useState([
    {
      id: 1,
      platform: "facebook",
      title: "Khuyến mãi Happy Hour tại Quảng Bình",
      content:
        "Mừng đầu tuần, giảm 20% khi quét mã VietQR đơn từ 2 ly trà sữa bất kỳ từ 14h - 17h!",
      time: "15 phút trước",
      author: "Nguyễn Tấn Du",
      likes: 128,
    },
    {
      id: 2,
      platform: "instagram",
      title: "Hạt Cà Phê Robusta Cầu Đất Vừa Cập Bến",
      content:
        "Mẻ rang tươi mới sáng nay đã sẵn sàng phục vụ tại quầy. Hương thơm nồng nàn đánh thức ngày làm việc!",
      time: "2 giờ trước",
      author: "Nguyễn Hoàng Phúc",
      likes: 245,
    },
    {
      id: 3,
      platform: "zalo",
      title: "Gửi Voucher 30.000đ Tới Khách Hàng VIP",
      content:
        "Đã phát hành mã ưu đãi thành viên tháng 10 cho toàn bộ khách hàng quét mã Zalo OA.",
      time: "Hôm qua",
      author: "Ban Quản Trị",
      likes: 89,
    },
  ]);

  const handleCreatePost = (e) => {
    e.preventDefault();
    if (!postContent.trim()) return;

    const newPost = {
      id: Date.now(),
      platform: postPlatform,
      title: `Bài đăng mới trên ${postPlatform.toUpperCase()}`,
      content: postContent,
      time: "Vừa xong",
      author: "Nguyễn Tấn Du",
      likes: 1,
    };

    setPosts([newPost, ...posts]);
    setPostContent("");
    alert("Đã lên lịch và xuất bản bài đăng thành công!");
  };

  const filteredPosts =
    selectedPlatform === "all"
      ? posts
      : posts.filter((p) => p.platform === selectedPlatform);

  if (!isOpen) return null;

  return (
    <>
      {/* Nền mờ khi mở Drawer */}
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          backgroundColor: "rgba(0, 0, 0, 0.45)",
          backdropFilter: "blur(2px)",
          zIndex: 998,
          transition: "opacity 0.3s",
        }}
      />

      {/* Thanh bên phải dạng Drawer trượt ra (Phong cách dọc) */}
      <div
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          width: "420px",
          maxWidth: "90vw",
          height: "100vh",
          backgroundColor: "#ffffff",
          boxShadow: "-8px 0 25px rgba(0, 0, 0, 0.25)",
          zIndex: 999,
          display: "flex",
          flexDirection: "column",
          boxSizing: "border-box",
          animation: "slideInRight 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        {/* Header Drawer */}
        <div
          style={{
            padding: "16px 20px",
            backgroundColor: "#2b1810",
            color: "#fff",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "2px solid #452417",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ fontSize: "20px" }}>📢</span>
            <h3 style={{ margin: 0, fontSize: "16px", color: "#fef3c7" }}>
              Quản Lý Mạng Xã Hội
            </h3>
          </div>
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              color: "#fff",
              fontSize: "20px",
              cursor: "pointer",
              padding: "2px 6px",
            }}
          >
            ✕
          </button>
        </div>

        {/* Thân Drawer cuộn được */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "16px 18px",
            display: "flex",
            flexDirection: "column",
            gap: "18px",
          }}
        >
          {/* 1. DANH SÁCH CÁC KÊNH MẠNG XÃ HỘI (PHONG CÁCH YOUTUBE SIDEBAR) */}
          <div>
            <div
              style={{
                fontSize: "12px",
                fontWeight: "bold",
                color: "#78716c",
                textTransform: "uppercase",
                marginBottom: "8px",
                letterSpacing: "0.5px",
              }}
            >
              Kênh Truyền Thông Trực Tuyến
            </div>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "4px" }}
            >
              {channels.map((ch) => (
                <div
                  key={ch.id}
                  onClick={() => setSelectedPlatform(ch.id)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "9px 12px",
                    borderRadius: "8px",
                    cursor: "pointer",
                    backgroundColor:
                      selectedPlatform === ch.id ? "#fef3c7" : "#f8fafc",
                    border:
                      selectedPlatform === ch.id
                        ? "1px solid #fbbf24"
                        : "1px solid #f1f5f9",
                    transition: "all 0.15s",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                    }}
                  >
                    <span style={{ fontSize: "18px" }}>{ch.icon}</span>
                    <div>
                      <div
                        style={{
                          fontSize: "13px",
                          fontWeight:
                            selectedPlatform === ch.id ? "bold" : "600",
                          color: "#2b1810",
                        }}
                      >
                        {ch.name}
                      </div>
                      {ch.followers && (
                        <div style={{ fontSize: "11px", color: "#64748b" }}>
                          {ch.followers}
                        </div>
                      )}
                    </div>
                  </div>
                  <span
                    style={{
                      fontSize: "11px",
                      color: "#854d0e",
                      fontWeight: "bold",
                      background: "#fff",
                      padding: "2px 8px",
                      borderRadius: "10px",
                      border: "1px solid #e2e8f0",
                    }}
                  >
                    {ch.count}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 2. KHUNG TẠO BÀI ĐĂNG TRUYỀN THÔNG NHANH */}
          <div
            style={{
              background: "#fdfbf7",
              padding: "14px",
              borderRadius: "10px",
              border: "1px solid #e7dfd5",
            }}
          >
            <div
              style={{
                fontSize: "13px",
                fontWeight: "bold",
                color: "#2b1810",
                marginBottom: "8px",
              }}
            >
              ✍️ Đăng Tin Lên Mạng Xã Hội
            </div>
            <form onSubmit={handleCreatePost}>
              <div style={{ marginBottom: "8px" }}>
                <select
                  value={postPlatform}
                  onChange={(e) => setPostPlatform(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "7px 8px",
                    borderRadius: "6px",
                    border: "1px solid #cbd5e1",
                    fontSize: "12px",
                    outline: "none",
                  }}
                >
                  <option value="facebook">📘 Đăng lên Facebook Fanpage</option>
                  <option value="instagram">📸 Đăng lên Instagram</option>
                  <option value="zalo">💬 Đăng lên Zalo OA</option>
                  <option value="tiktok">🎵 Đăng lên TikTok</option>
                </select>
              </div>

              <textarea
                rows="3"
                placeholder="Nhập nội dung ưu đãi, bài viết thông báo..."
                value={postContent}
                onChange={(e) => setPostContent(e.target.value)}
                style={{
                  width: "100%",
                  padding: "8px",
                  borderRadius: "6px",
                  border: "1px solid #cbd5e1",
                  fontSize: "12px",
                  boxSizing: "border-box",
                  outline: "none",
                  resize: "none",
                }}
                required
              />

              <button
                type="submit"
                style={{
                  marginTop: "8px",
                  width: "100%",
                  padding: "8px",
                  backgroundColor: "#854d0e",
                  color: "#fff",
                  border: "none",
                  borderRadius: "6px",
                  fontWeight: "bold",
                  fontSize: "12px",
                  cursor: "pointer",
                }}
              >
                🚀 Xuất Bản Bài Đăng
              </button>
            </form>
          </div>

          {/* 3. DANH SÁCH BÀI ĐÃ ĐĂNG GẦN ĐÂY */}
          <div>
            <div
              style={{
                fontSize: "12px",
                fontWeight: "bold",
                color: "#78716c",
                textTransform: "uppercase",
                marginBottom: "8px",
              }}
            >
              Bảng Tin Đã Đồng Bộ ({filteredPosts.length})
            </div>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "10px" }}
            >
              {filteredPosts.map((post) => (
                <div
                  key={post.id}
                  style={{
                    padding: "12px",
                    borderRadius: "8px",
                    border: "1px solid #e2e8f0",
                    background: "#ffffff",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.03)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: "11px",
                      color: "#64748b",
                      marginBottom: "4px",
                    }}
                  >
                    <span style={{ fontWeight: "bold", color: "#2563eb" }}>
                      {post.platform.toUpperCase()}
                    </span>
                    <span>{post.time}</span>
                  </div>
                  <div
                    style={{
                      fontSize: "13px",
                      fontWeight: "bold",
                      color: "#0f172a",
                      marginBottom: "4px",
                    }}
                  >
                    {post.title}
                  </div>
                  <div
                    style={{
                      fontSize: "12px",
                      color: "#475569",
                      lineHeight: 1.5,
                      marginBottom: "8px",
                    }}
                  >
                    {post.content}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: "11px",
                      color: "#854d0e",
                      borderTop: "1px dashed #f1f5f9",
                      paddingTop: "6px",
                    }}
                  >
                    <span>
                      Đăng bởi: <strong>{post.author}</strong>
                    </span>
                    <span>❤️ {post.likes} lượt thích</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
