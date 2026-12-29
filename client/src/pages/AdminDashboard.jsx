import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";

import {
  FiShield,
  FiMail,
  FiTrash2,
  FiLogOut,
  FiRefreshCw,
  FiInbox,
  FiClock,
  FiCheckCircle,
  FiAlertCircle,
  FiArrowLeft,
  FiMessageSquare,
  FiSun,
  FiMoon,
  FiSend,
  FiX,
} from "react-icons/fi";

import "../styles/adminDashboard.css";

// =====================================
// BACKEND API URL
// =====================================

const API_URL = `${import.meta.env.VITE_API_URL}/api`;

// =====================================
// ADMIN DASHBOARD
// =====================================

function AdminDashboard() {
  const navigate = useNavigate();

  const [messages, setMessages] = useState([]);

  const [stats, setStats] = useState({
    total: 0,
    unread: 0,
    read: 0,
  });

  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState(null);
  const [logoutLoading, setLogoutLoading] = useState(false);
  const [refreshLoading, setRefreshLoading] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [filter, setFilter] = useState("all");

  // =====================================
  // REPLY STATES
  // =====================================

  const [replyMessageId, setReplyMessageId] = useState(null);
  const [replyText, setReplyText] = useState("");
  const [replyLoading, setReplyLoading] = useState(false);

  // =====================================
  // THEME
  // =====================================

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("adminTheme") || "dark";
  });

  const toggleTheme = () => {
    setTheme((previousTheme) => {
      const newTheme =
        previousTheme === "dark" ? "light" : "dark";

      localStorage.setItem("adminTheme", newTheme);

      return newTheme;
    });
  };

  // =====================================
  // FETCH MESSAGES
  // =====================================

  const fetchMessages = useCallback(async () => {
    try {
      setError("");

      const response = await fetch(
        `${API_URL}/admin/messages`,
        {
          method: "GET",
          credentials: "include",
        }
      );

      const data = await response.json();

      if (response.status === 401 || response.status === 403) {
        navigate("/admin/login", { replace: true });
        return false;
      }

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to fetch messages."
        );
      }

      const receivedMessages = Array.isArray(data.messages)
        ? data.messages
        : [];

      setMessages(receivedMessages);

      const total = receivedMessages.length;

      const unread = receivedMessages.filter(
        (message) => !message.isRead
      ).length;

      setStats({
        total: data.stats?.total ?? total,
        unread: data.stats?.unread ?? unread,
        read: data.stats?.read ?? total - unread,
      });

      return true;
    } catch (err) {
      setError(
        err.message || "Something went wrong while loading messages."
      );

      return false;
    }
  }, [navigate]);

  // =====================================
  // AUTHENTICATION
  // =====================================

  useEffect(() => {
    let active = true;

    const initializeDashboard = async () => {
      try {
        if (!import.meta.env.VITE_API_URL) {
          throw new Error("Backend API URL is missing.");
        }

        const response = await fetch(
          `${API_URL}/admin/me`,
          {
            method: "GET",
            credentials: "include",
          }
        );

        const data = await response.json();

        if (!response.ok) {
          navigate("/admin/login", { replace: true });
          return;
        }

        if (active) {
          setAdmin(data.admin || data);
          await fetchMessages();
        }
      } catch (error) {
        if (active) {
          setError(
            error.message || "Unable to connect to the server."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    initializeDashboard();

    return () => {
      active = false;
    };
  }, [navigate, fetchMessages]);

  // =====================================
  // FILTER MESSAGES
  // =====================================

  const filteredMessages = messages.filter((message) => {
    if (filter === "unread") return !message.isRead;

    if (filter === "read") return message.isRead;

    return true;
  });

  // =====================================
  // MARK READ / UNREAD
  // =====================================

  const handleToggleRead = async (message) => {
    try {
      setActionId(message._id);
      setError("");
      setSuccess("");

      const response = await fetch(
        `${API_URL}/admin/messages/${message._id}`,
        {
          method: "PATCH",

          headers: {
            "Content-Type": "application/json",
          },

          credentials: "include",

          body: JSON.stringify({
            isRead: !message.isRead,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to update message."
        );
      }

      setSuccess(
        message.isRead
          ? "Message marked as unread."
          : "Message marked as read."
      );

      await fetchMessages();
    } catch (err) {
      setError(err.message || "Failed to update message.");
    } finally {
      setActionId(null);
    }
  };

  // =====================================
  // SEND REPLY
  // =====================================

  const handleSendReply = async (message) => {
    if (!replyText.trim()) {
      setError("Please write a reply first.");
      return;
    }

    if (replyText.trim().length > 5000) {
      setError("Reply cannot exceed 5000 characters.");
      return;
    }

    try {
      setReplyLoading(true);
      setError("");
      setSuccess("");

      const response = await fetch(
        `${API_URL}/admin/messages/${message._id}/reply`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          credentials: "include",

          body: JSON.stringify({
            reply: replyText.trim(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to send reply."
        );
      }

      setReplyText("");
      setReplyMessageId(null);

      setSuccess(
        `Reply sent successfully to ${message.email}.`
      );

      await fetchMessages();
    } catch (err) {
      setError(err.message || "Failed to send reply.");
    } finally {
      setReplyLoading(false);
    }
  };

  // =====================================
  // DELETE MESSAGE
  // =====================================

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this message?"
    );

    if (!confirmDelete) return;

    try {
      setActionId(id);
      setError("");
      setSuccess("");

      const response = await fetch(
        `${API_URL}/admin/messages/${id}`,
        {
          method: "DELETE",
          credentials: "include",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to delete message."
        );
      }

      setSuccess("Message deleted successfully.");

      await fetchMessages();
    } catch (err) {
      setError(err.message || "Failed to delete message.");
    } finally {
      setActionId(null);
    }
  };

  // =====================================
  // REFRESH
  // =====================================

  const handleRefresh = async () => {
    setRefreshLoading(true);
    setSuccess("");

    await fetchMessages();

    setRefreshLoading(false);
  };

  // =====================================
  // LOGOUT
  // =====================================

  const handleLogout = async () => {
    try {
      setLogoutLoading(true);
      setError("");

      const response = await fetch(
        `${API_URL}/admin/logout`,
        {
          method: "POST",
          credentials: "include",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Logout failed."
        );
      }

      navigate("/admin/login", { replace: true });
    } catch (err) {
      setError(err.message || "Unable to logout.");
      setLogoutLoading(false);
    }
  };

  // =====================================
  // DATE FORMAT
  // =====================================

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    return new Date(date).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // =====================================
  // LOADING SCREEN
  // =====================================

  if (loading) {
    return (
      <div className={`admin-loading-page ${theme}-theme`}>
        <div className="admin-loader"></div>

        <p>Loading Admin Dashboard...</p>
      </div>
    );
  }

  // =====================================
  // MAIN JSX
  // =====================================

  return (
    <section className={`admin-dashboard ${theme}-theme`}>

      {/* SIDEBAR */}

      <aside className="admin-sidebar">

        <div className="admin-brand">
          <div className="admin-brand-icon">
            <FiShield />
          </div>

          <div>
            <h2>Portfolio</h2>
            <span>ADMIN PANEL</span>
          </div>
        </div>

        <div className="admin-sidebar-line"></div>

        <div className="admin-sidebar-heading">
          MAIN MENU
        </div>

        <button
          className="admin-nav-item active"
          type="button"
        >
          <FiInbox />
          <span>Messages</span>
        </button>

        {/* SIDEBAR BOTTOM */}

        <div className="admin-sidebar-bottom">

          <div className="admin-profile">
            <div className="admin-avatar">
              <FiShield />
            </div>

            <div className="admin-profile-info">
              <h4>{admin?.username || "Administrator"}</h4>
              <span>Administrator</span>
            </div>
          </div>

          <button
            className="admin-logout"
            onClick={handleLogout}
            disabled={logoutLoading}
            type="button"
          >
            <FiLogOut />

            {logoutLoading ? "Logging out..." : "Logout"}
          </button>

          <button
            className="admin-back-home"
            onClick={() => navigate("/")}
            type="button"
          >
            <FiArrowLeft />
            Back to Portfolio
          </button>

        </div>
      </aside>

      {/* MAIN CONTENT */}

      <main className="admin-main">

        {/* TOPBAR */}

        <header className="admin-topbar">

          <div className="admin-heading">
            <span className="admin-topbar-label">
              ADMINISTRATION
            </span>

            <h1>Dashboard Overview</h1>

            <p>
              Welcome back, {admin?.username || "Administrator"}!
            </p>
          </div>

          <div className="admin-topbar-actions">

            <button
              className="admin-theme-toggle"
              onClick={toggleTheme}
              type="button"
            >
              {theme === "dark" ? <FiSun /> : <FiMoon />}

              {theme === "dark" ? "Light Mode" : "Dark Mode"}
            </button>

            <button
              className="admin-refresh"
              onClick={handleRefresh}
              disabled={refreshLoading}
              type="button"
            >
              <FiRefreshCw
                className={refreshLoading ? "refresh-spin" : ""}
              />

              {refreshLoading ? "Refreshing..." : "Refresh"}
            </button>

          </div>
        </header>

        {/* ALERTS */}

        {error && (
          <div className="admin-alert error">
            <FiAlertCircle />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="admin-alert success">
            <FiCheckCircle />
            <span>{success}</span>
          </div>
        )}

        {/* STATISTICS */}

        <section className="admin-stats">

          <div className="admin-stat-card total-card">
            <div className="admin-stat-top">
              <div className="admin-stat-icon blue">
                <FiInbox />
              </div>

              <span>Total Messages</span>
            </div>

            <h2>{stats.total}</h2>

            <p>Total contact messages received</p>
          </div>

          <div className="admin-stat-card unread-card">
            <div className="admin-stat-top">
              <div className="admin-stat-icon orange">
                <FiMail />
              </div>

              <span>Unread Messages</span>
            </div>

            <h2>{stats.unread}</h2>

            <p>Messages waiting for your attention</p>
          </div>

          <div className="admin-stat-card read-card">
            <div className="admin-stat-top">
              <div className="admin-stat-icon green">
                <FiCheckCircle />
              </div>

              <span>Read Messages</span>
            </div>

            <h2>{stats.read}</h2>

            <p>Messages already reviewed</p>
          </div>

        </section>

        {/* MESSAGES SECTION */}

        <section className="admin-messages-section">

          <div className="admin-messages-header">

            <div>
              <span className="admin-section-label">
                INBOX MANAGEMENT
              </span>

              <h2>Contact Messages</h2>

              <p>
                View and manage messages from your portfolio.
              </p>
            </div>

            {/* FILTERS */}

            <div className="admin-filter">

              <button
                className={filter === "all" ? "selected" : ""}
                onClick={() => setFilter("all")}
                type="button"
              >
                All <span>{stats.total}</span>
              </button>

              <button
                className={filter === "unread" ? "selected" : ""}
                onClick={() => setFilter("unread")}
                type="button"
              >
                Unread <span>{stats.unread}</span>
              </button>

              <button
                className={filter === "read" ? "selected" : ""}
                onClick={() => setFilter("read")}
                type="button"
              >
                Read <span>{stats.read}</span>
              </button>

            </div>
          </div>

          {/* MESSAGE CARDS */}

          {filteredMessages.length === 0 ? (

            <div className="admin-empty">
              <div className="admin-empty-icon">
                <FiMessageSquare />
              </div>

              <h3>No messages found</h3>

              <p>
                {filter === "all"
                  ? "You haven't received any messages yet."
                  : `There are no ${filter} messages.`}
              </p>
            </div>

          ) : (

            <div className="admin-message-grid">

              {filteredMessages.map((message) => (

                <article
                  className={`admin-message-card ${
                    !message.isRead ? "unread-message" : ""
                  }`}
                  key={message._id}
                >

                  {/* CARD HEADER */}

                  <div className="admin-message-top">

                    <div className="admin-message-user">

                      <div className="admin-message-avatar">
                        {message.name?.charAt(0)?.toUpperCase() || "U"}
                      </div>

                      <div className="admin-user-details">
                        <h3>{message.name || "Unknown User"}</h3>

                        <a href={`mailto:${message.email}`}>
                          {message.email}
                        </a>
                      </div>

                    </div>

                    <span
                      className={`admin-message-status ${
                        message.isRead ? "read" : "unread"
                      }`}
                    >
                      {message.isRead ? "Read" : "Unread"}
                    </span>

                  </div>

                  {/* MESSAGE BODY */}

                  <div className="admin-message-content">

                    <div className="admin-message-label">
                      <FiMessageSquare />
                      MESSAGE
                    </div>

                    <p>{message.message}</p>

                  </div>

                  {/* DATE */}

                  <div className="admin-message-date">
                    <FiClock />
                    {formatDate(message.createdAt)}
                  </div>

                  {/* REPLY HISTORY */}

                  {message.replies?.length > 0 && (
                    <div className="admin-reply-history">

                      <h4>
                        <FiCheckCircle />
                        Reply History ({message.replies.length})
                      </h4>

                      {message.replies.map((reply, index) => (
                        <div
                          className="admin-reply-item"
                          key={index}
                        >
                          <p>{reply.message}</p>

                          <span>
                            {formatDate(reply.sentAt)}
                          </span>
                        </div>
                      ))}

                    </div>
                  )}

                  {/* REPLY FORM */}

                  {replyMessageId === message._id && (

                    <div className="admin-reply-box">

                      <div className="admin-reply-heading">

                        <div>
                          <h4>Reply to {message.name}</h4>
                          <span>{message.email}</span>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            setReplyMessageId(null);
                            setReplyText("");
                            setError("");
                          }}
                        >
                          <FiX />
                        </button>

                      </div>

                      <textarea
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        placeholder="Write your reply here..."
                        maxLength={5000}
                        rows={5}
                        disabled={replyLoading}
                      />

                      <div className="admin-reply-bottom">

                        <span>
                          {replyText.length}/5000
                        </span>

                        <button
                          type="button"
                          onClick={() => handleSendReply(message)}
                          disabled={replyLoading || !replyText.trim()}
                        >
                          <FiSend />

                          {replyLoading ? "Sending..." : "Send Reply"}
                        </button>

                      </div>

                    </div>
                  )}

                  {/* ACTIONS */}

                  <div className="admin-message-actions">

                    <button
                      className="admin-action-btn reply-btn"
                      onClick={() => {
                        setReplyMessageId(
                          replyMessageId === message._id
                            ? null
                            : message._id
                        );

                        setReplyText("");
                        setError("");
                      }}
                      disabled={replyLoading}
                      type="button"
                    >
                      <FiSend />
                      Reply
                    </button>

                    <button
                      className="admin-action-btn read-btn"
                      onClick={() => handleToggleRead(message)}
                      disabled={actionId === message._id}
                      type="button"
                    >
                      {message.isRead ? (
                        <>
                          <FiMail />
                          Mark Unread
                        </>
                      ) : (
                        <>
                          <FiCheckCircle />
                          Mark Read
                        </>
                      )}
                    </button>

                    <button
                      className="admin-action-btn delete-btn"
                      onClick={() => handleDelete(message._id)}
                      disabled={actionId === message._id}
                      type="button"
                    >
                      <FiTrash2 />
                      Delete
                    </button>

                  </div>

                </article>

              ))}

            </div>

          )}

        </section>

        {/* FOOTER */}

        <footer className="admin-dashboard-footer">
          <p>
            Designed & Built with <span>♥</span> by Shantanu Jadhav
          </p>
        </footer>

      </main>
    </section>
  );
}

export default AdminDashboard;