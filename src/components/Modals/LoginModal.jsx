import React, { useEffect, useState } from "react";
import { useStore } from "../../context/StoreContext";
import { ADMIN_ACCOUNTS, MEMBERS } from "../../data/mockData";
import "./LoginModal.css";

export default function LoginModal({ onClose }) {
  const { dispatch } = useStore();
  const [activeTab, setActiveTab] = useState("admin");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [memberPhone, setMemberPhone] = useState("");
  const [memberPassword, setMemberPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState(null);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const handleAdminLogin = (event) => {
    event.preventDefault();
    const account = ADMIN_ACCOUNTS.find(
      (item) =>
        item.username.toLowerCase() === username.trim().toLowerCase() &&
        item.password === password,
    );

    if (!account) {
      setNotice({
        type: "error",
        msg: "Thông tin đăng nhập chưa chính xác. Vui lòng kiểm tra lại.",
      });
      return;
    }

    dispatch({
      type: "LOGIN",
      payload: {
        role: "admin",
        name: account.name,
        username: account.username,
      },
    });
    setNotice({
      type: "success",
      msg: `Chào mừng ${account.name} quay trở lại!`,
    });
    window.setTimeout(onClose, 700);
  };

  const handleMemberLogin = (event) => {
    event.preventDefault();
    const member = MEMBERS.find(
      (item) =>
        item.phone === memberPhone.trim() &&
        item.password === memberPassword,
    );

    if (!member) {
      setNotice({
        type: "error",
        msg: "Số điện thoại hoặc mật khẩu chưa chính xác.",
      });
      return;
    }

    dispatch({ type: "SET_CUSTOMER", payload: member });
    dispatch({
      type: "LOGIN",
      payload: { role: "customer", name: member.name, phone: member.phone },
    });
    setNotice({ type: "success", msg: `Xin chào ${member.name}! Rất vui gặp lại bạn.` });
    window.setTimeout(onClose, 700);
  };

  const selectAdmin = (account) => {
    setUsername(account.username);
    setPassword(account.password);
    setNotice(null);
  };

  const selectMember = (member) => {
    setMemberPhone(member.phone);
    setMemberPassword(member.password);
    setNotice(null);
  };

  const isAdmin = activeTab === "admin";

  return (
    <div
      className="login-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="login-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="login-title"
      >
        <div className="login-dialog__topline" />
        <header className="login-header">
          <div className="login-brand">
            <div className="login-brand__icon" aria-hidden="true">
              ☕
            </div>
            <div>
              <span className="login-brand__eyebrow">COFFEE HOUSE</span>
              <h2 id="login-title">Chào mừng trở lại</h2>
              <p>Đăng nhập để tiếp tục trải nghiệm</p>
            </div>
          </div>
          <button
            className="login-close"
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ đăng nhập"
          >
            <span aria-hidden="true">×</span>
          </button>
        </header>

        <div className="login-content">
          <div className="login-tabs" role="tablist" aria-label="Loại tài khoản">
            <button
              className={`login-tab${isAdmin ? " login-tab--active" : ""}`}
              type="button"
              role="tab"
              aria-selected={isAdmin}
              onClick={() => {
                setActiveTab("admin");
                setNotice(null);
              }}
            >
              <span aria-hidden="true">♛</span>
              Quản trị viên
            </button>
            <button
              className={`login-tab${!isAdmin ? " login-tab--active" : ""}`}
              type="button"
              role="tab"
              aria-selected={!isAdmin}
              onClick={() => {
                setActiveTab("customer");
                setNotice(null);
              }}
            >
              <span aria-hidden="true">✦</span>
              Khách hàng
            </button>
          </div>

          {notice && (
            <div
              className={`login-notice login-notice--${notice.type}`}
              role={notice.type === "error" ? "alert" : "status"}
            >
              <span aria-hidden="true">
                {notice.type === "success" ? "✓" : "!"}
              </span>
              {notice.msg}
            </div>
          )}

          {isAdmin ? (
            <form className="login-form" onSubmit={handleAdminLogin}>
              <div className="login-section-heading">
                <div>
                  <span className="login-step">01</span>
                  <span className="login-label">Chọn tài khoản quản trị</span>
                </div>
              </div>
              <div className="login-account-list">
                {ADMIN_ACCOUNTS.map((account) => (
                  <button
                    className={`login-account${username === account.username ? " login-account--selected" : ""}`}
                    type="button"
                    key={account.username}
                    onClick={() => selectAdmin(account)}
                    aria-pressed={username === account.username}
                  >
                    <span className="login-account__avatar login-account__avatar--admin">
                      {account.name.charAt(0)}
                    </span>
                    <span className="login-account__details">
                      <strong>{account.name}</strong>
                      <small>@{account.username} · Quản trị viên</small>
                    </span>
                    <span className="login-account__check" aria-hidden="true">
                      {username === account.username ? "✓" : "+"}
                    </span>
                  </button>
                ))}
              </div>

              <div className="login-divider">
                <span>THÔNG TIN ĐĂNG NHẬP</span>
              </div>

              <label className="login-field">
                <span>Tên đăng nhập</span>
                <span className="login-input-wrap">
                  <span className="login-input-icon" aria-hidden="true">♙</span>
                  <input
                    type="text"
                    placeholder="Nhập tên đăng nhập"
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                    autoComplete="username"
                    required
                  />
                </span>
              </label>

              <label className="login-field">
                <span>Mật khẩu</span>
                <span className="login-input-wrap">
                  <span className="login-input-icon" aria-hidden="true">▣</span>
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Nhập mật khẩu"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    autoComplete="current-password"
                    required
                  />
                  <button
                    className="login-password-toggle"
                    type="button"
                    onClick={() => setShowPassword((shown) => !shown)}
                    aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                  >
                    {showPassword ? "Ẩn" : "Hiện"}
                  </button>
                </span>
              </label>

              <p className="login-hint">
                <span aria-hidden="true">i</span>
                Chọn tài khoản demo để tự động điền thông tin.
              </p>
              <button className="login-submit login-submit--admin" type="submit">
                <span>Đăng nhập quản trị</span>
                <span aria-hidden="true">→</span>
              </button>
            </form>
          ) : (
            <form className="login-form" onSubmit={handleMemberLogin}>
              <div className="login-section-heading">
                <div>
                  <span className="login-step login-step--customer">01</span>
                  <span className="login-label">Tài khoản thành viên</span>
                </div>
              </div>
              <div className="login-account-list">
                {MEMBERS.filter((member) => member.phone === "0900000001").map((member) => (
                  <button
                    className={`login-account${memberPhone === member.phone ? " login-account--selected login-account--customer" : ""}`}
                    type="button"
                    key={member.id}
                    onClick={() => selectMember(member)}
                    aria-pressed={memberPhone === member.phone}
                  >
                    <span className="login-account__avatar login-account__avatar--customer">
                      {member.name.charAt(0)}
                    </span>
                    <span className="login-account__details">
                      <strong>{member.name}</strong>
                      <small>{member.phone} · Thành viên {member.rank}</small>
                    </span>
                    <span className="login-account__check" aria-hidden="true">
                      {memberPhone === member.phone ? "✓" : "+"}
                    </span>
                  </button>
                ))}
              </div>

              <div className="login-divider">
                <span>THÔNG TIN ĐĂNG NHẬP</span>
              </div>

              <label className="login-field">
                <span>Số điện thoại</span>
                <span className="login-input-wrap">
                  <span className="login-input-icon" aria-hidden="true">⌕</span>
                  <input
                    type="tel"
                    placeholder="Nhập số điện thoại thành viên"
                    value={memberPhone}
                    onChange={(event) => setMemberPhone(event.target.value)}
                    autoComplete="tel"
                    required
                  />
                </span>
              </label>

              <label className="login-field">
                <span>Mật khẩu</span>
                <span className="login-input-wrap">
                  <span className="login-input-icon" aria-hidden="true">▣</span>
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Nhập mật khẩu"
                    value={memberPassword}
                    onChange={(event) => setMemberPassword(event.target.value)}
                    autoComplete="current-password"
                    required
                  />
                  <button
                    className="login-password-toggle"
                    type="button"
                    onClick={() => setShowPassword((shown) => !shown)}
                    aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                  >
                    {showPassword ? "Ẩn" : "Hiện"}
                  </button>
                </span>
              </label>

              <p className="login-hint login-hint--customer">
                <span aria-hidden="true">✦</span>
                Đăng nhập để lưu thông tin và nhận ưu đãi thành viên.
              </p>
              <button className="login-submit login-submit--customer" type="submit">
                <span>Đăng nhập thành viên</span>
                <span aria-hidden="true">→</span>
              </button>
            </form>
          )}

          <footer className="login-footer">
            <span className="login-footer__lock" aria-hidden="true">▣</span>
            Thông tin của bạn được bảo mật an toàn
          </footer>
        </div>
      </section>
    </div>
  );
}
