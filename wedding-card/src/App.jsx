import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Heart,
  Sparkles,
  Flower2,
  Star,
  Gem,
  PartyPopper,
  Gift,
  Wine,
  Smile,
  Infinity as Forever,
  Volume2,
  VolumeX,
  Music,
  Clock,
  Camera,
  Ticket,
  Download,
  Check,
  Copy,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";

/* ====== SỬA THÔNG TIN THIỆP CỦA BẠN Ở ĐÂY ====== */
const INFO = {
  groom: "Gia Cát",
  bride: "Thảo Quyên",
  from: "Văn Tới",
  weddingDate: "2026-12-27T11:00:00+07:00",
  dateText: "✨ Chúc mừng ngày trọng đại 27/12/2026 ✨",
  musicUrl: "/mot-doi.mp3",

  // THÊM DANH SÁCH ẢNH CƯỚI VÀO ĐÂY (bỏ file ảnh vào thư mục wedding-card/public/)
  photos: [
    {
      url: "/c1.jpg",
      caption: "Chính thức về chung một nhà 💍💖",
    },
    {
      url: "/c2.jpg",
      caption: "Nụ cười hạnh phúc nhất ngày trọng đại ✨",
    },
    {
      url: "/c3.jpg",
      caption: "Trăm năm tình viên mãn, bạc đầu nghĩa phu thê 🌸",
    },
    {
      url: "/c4.jpg",
      caption: "Từ nay mọi chặng đường đều có đôi có cặp 💑🥂",
    },
    {
      url: "/c5.jpg",
      caption: "Một ánh mắt trao nhau, một đời cùng nắm tay 💕",
    },
    {
      url: "/c6.jpg",
      caption: "Chúc hành trình hôn nhân luôn rực rỡ như hôm nay 🎉❤️",
    },
    {
      url: "/c7.jpg",
      caption: "Lưu giữ thanh xuân rực rỡ nhất bên người thương 📸✨",
    },
    {
      url: "/c8.jpg",
      caption:
        "Hành trình yêu thương mở sang một trang mới thật ngọt ngào 💌🌷",
    },
    {
      url: "/c9.jpg",
      caption: "Cùng nhau đi qua mọi bình yên và giông bão của cuộc đời 🏡💞",
    },
    {
      url: "/c10.jpg",
      caption:
        "Mãi yêu thương, trân trọng và rạng rỡ bên nhau như phút ban đầu ✨🥂",
    },
  ],

  message: [
    "Nhìn thằng bạn thân của mình chính thức bước vào một chặng đường mới, vừa mừng vừa xúc động thật sự 🥹💖.",
    "Tiếc là hôm nay tao không thể có mặt để trực tiếp chung vui, nâng ly chúc mừng và chứng kiến khoảnh khắc đặc biệt này cùng mày 🥂. Cho tao gửi lời xin lỗi chân thành nhé 🙏!",
    "Dù không thể đến dự, tao vẫn luôn mong những điều tốt đẹp nhất sẽ đến với hai vợ chồng 🌸. Chúc hai đứa luôn yêu thương, thấu hiểu, nhường nhịn nhau và cùng nhau vượt qua mọi vui buồn trong cuộc sống 💑.",
    "Mong rằng dù tóc có bạc 👵👴, bụng có to thì hai đứa vẫn luôn là chỗ dựa và người bạn đồng hành tuyệt vời nhất của nhau 🤝💞.",
    "Chúc mừng hạnh phúc nhé, anh bạn! 🎉 Nợ mày một buổi nâng ly thật lớn, nhất định sẽ bù vào dịp gần nhất! 🍻🔥",
  ],
  gifts: [
    {
      Icon: Heart,
      title: "Mãi mãi yêu thương 💕",
      text: "Chúc hai đứa dù trải qua bao nhiêu năm tháng vẫn luôn yêu thương, quan tâm và trân trọng nhau như những ngày đầu 💖✨.",
    },
    {
      Icon: Smile,
      title: "Nhà đầy ắp tiếng cười 😂",
      text: "Chúc gia đình nhỏ lúc nào cũng rộn ràng tiếng cười 🏡☀️.\nNếu có giận hờn thì nhanh làm hòa, còn tranh luận thì chỉ nên tranh luận xem hôm nay ăn gì! 🍜🍕",
    },
    {
      Icon: Forever,
      title: "Đi đến cuối đời ♾️",
      text: "Chúc hai đứa nắm tay nhau đi qua mọi thăng trầm 🌈, cùng nhau trưởng thành, cùng nhau già đi và vẫn chọn nhau sau tất cả 💍❤️.",
    },
  ],
  voucher: {
    code: "GC-VT-271226",
    title: "VÉ VIP: KÈO NÂNG LY TRẢ NỢ",
    holder: "Chú rể Gia Cát (kèm Cô dâu Thảo Quyên)",
    sponsor: "Văn Tới bao trọn gói 100%",
    expiry: "Vô thời hạn • Có hiệu lực ngay khi gặp mặt",
  },
};
/* ================================================ */

const ICONS = [Heart, Sparkles, Flower2, Star];
const COLORS = [
  "#e8175d",
  "#ffc233",
  "#ff7aa2",
  "#cdb4ff",
  "#ff9e00",
  "#ff4d8d",
];
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[(Math.random() * arr.length) | 0];

function useWeddingMusic(customUrl) {
  const [playing, setPlaying] = useState(false);
  const ctxRef = useRef(null);
  const timerRef = useRef(null);
  const audioRef = useRef(null);

  const stop = useCallback(() => {
    setPlaying(false);
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.pause();
    }
    if (ctxRef.current && ctxRef.current.state === "running") {
      ctxRef.current.suspend();
    }
  }, []);

  const start = useCallback(() => {
    setPlaying(true);
    if (customUrl) {
      if (!audioRef.current) {
        audioRef.current = new Audio(customUrl);
        audioRef.current.loop = true;
      }
      audioRef.current.play().catch(() => setPlaying(false));
      return;
    }

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!ctxRef.current) {
      ctxRef.current = new AudioCtx();
    }
    const ctx = ctxRef.current;
    if (ctx.state === "suspended") {
      ctx.resume();
    }

    if (timerRef.current) return;

    const notes = [
      659.25, 587.33, 523.25, 493.88, 440.0, 392.0, 440.0, 493.88, 523.25,
      493.88, 440.0, 392.0, 349.23, 329.63, 349.23, 392.0,
    ];
    let step = 0;

    const playNote = () => {
      if (!ctxRef.current || ctxRef.current.state !== "running") return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(notes[step % notes.length], now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.06, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.1);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1.15);
      step += 1;
    };

    playNote();
    timerRef.current = setInterval(playNote, 680);
  }, [customUrl]);

  const toggle = useCallback(() => {
    if (playing) stop();
    else start();
  }, [playing, start, stop]);

  useEffect(() => () => stop(), [stop]);

  return { playing, start, toggle };
}

function useWeddingCountdown(targetIso) {
  const calc = useCallback(() => {
    const target = new Date(targetIso).getTime();
    const now = Date.now();
    const diff = target - now;
    const dayMs = 86400000;

    if (diff > 0) {
      const days = Math.floor(diff / dayMs);
      const hours = Math.floor((diff % dayMs) / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      const secs = Math.floor((diff % 60000) / 1000);
      return { mode: "before", days, hours, mins, secs };
    }
    if (Math.abs(diff) < dayMs) {
      return { mode: "today", days: 0, hours: 0, mins: 0, secs: 0 };
    }
    const marriedDays = Math.floor(Math.abs(diff) / dayMs);
    return { mode: "after", days: marriedDays, hours: 0, mins: 0, secs: 0 };
  }, [targetIso]);

  const [time, setTime] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setTime(calc()), 1000);
    return () => clearInterval(id);
  }, [calc]);
  return time;
}

function useBursts() {
  const [items, setItems] = useState([]);
  const burst = useCallback((x, y, n = 26) => {
    const fresh = Array.from({ length: n }, () => ({
      id: Math.random(),
      x,
      y,
      Icon: pick(ICONS),
      color: pick(COLORS),
      dx: rnd(-280, 280),
      dy: -rnd(120, 420),
      rot: rnd(-540, 540),
      size: rnd(14, 34),
    }));
    setItems((p) => [...p, ...fresh]);
    setTimeout(
      () => setItems((p) => p.filter((i) => !fresh.includes(i))),
      2300,
    );
  }, []);
  return [items, burst];
}

const center = (el) => {
  const r = el.getBoundingClientRect();
  return [r.left + r.width / 2, r.top + r.height / 2];
};

function downloadVoucherPng() {
  const canvas = document.createElement("canvas");
  canvas.width = 900;
  canvas.height = 520;
  const ctx = canvas.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, 900, 520);
  grad.addColorStop(0, "#4a0e3a");
  grad.addColorStop(0.5, "#8a1655");
  grad.addColorStop(1, "#3b0a2e");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 900, 520);

  ctx.strokeStyle = "#ffc233";
  ctx.lineWidth = 4;
  ctx.strokeRect(26, 26, 848, 468);

  ctx.setLineDash([10, 8]);
  ctx.strokeStyle = "rgba(255, 227, 163, 0.5)";
  ctx.lineWidth = 2;
  ctx.strokeRect(40, 40, 820, 440);
  ctx.setLineDash([]);

  ctx.fillStyle = "#ffc233";
  ctx.font = "bold 24px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("★ CHỨNG NHẬN KÈO HẸN ĐẶC BIỆT ★", 450, 95);

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 44px sans-serif";
  ctx.fillText(INFO.voucher.title, 450, 160);

  ctx.fillStyle = "#ffd9e4";
  ctx.font = "26px sans-serif";
  ctx.fillText(`Người sở hữu: ${INFO.voucher.holder}`, 450, 230);
  ctx.fillText(`Đơn vị tài trợ: ${INFO.voucher.sponsor}`, 450, 275);
  ctx.fillText(`Hạn sử dụng: ${INFO.voucher.expiry}`, 450, 320);

  ctx.fillStyle = "rgba(255, 194, 51, 0.18)";
  ctx.fillRect(260, 360, 380, 64);
  ctx.strokeStyle = "#ffc233";
  ctx.lineWidth = 2;
  ctx.strokeRect(260, 360, 380, 64);

  ctx.fillStyle = "#ffe3a3";
  ctx.font = "bold 28px monospace";
  ctx.fillText(`MÃ VÉ: ${INFO.voucher.code}`, 450, 402);

  ctx.fillStyle = "rgba(255,255,255,0.7)";
  ctx.font = "italic 18px sans-serif";
  ctx.fillText(
    `Mừng cưới ${INFO.groom} & ${INFO.bride} (20/12/2026) - Ký tên: ${INFO.from}`,
    450,
    465,
  );

  const link = document.createElement("a");
  link.download = `Voucher-Keo-Nang-Ly-${INFO.groom}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

export default function App() {
  const [stage, setStage] = useState("closed");
  const [bursts, burst] = useBursts();
  const [opened, setOpened] = useState([]);
  const [active, setActive] = useState(null);
  const [clinks, setClinks] = useState(0);
  const [clinkingAnim, setClinkingAnim] = useState(false);
  const [visibleLines, setVisibleLines] = useState(1);
  const [copied, setCopied] = useState(false);

  // State cho Album ảnh cưới
  const [photoIdx, setPhotoIdx] = useState(0);
  const [brokenPhotos, setBrokenPhotos] = useState({});
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const music = useWeddingMusic(INFO.musicUrl);
  const countdown = useWeddingCountdown(INFO.weddingDate);

  const petals = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        left: rnd(0, 100),
        dur: rnd(9, 18),
        delay: -rnd(0, 18),
        size: rnd(14, 30),
        Icon: ICONS[i % 4],
        color: COLORS[i % COLORS.length],
      })),
    [],
  );

  useEffect(() => {
    if (stage !== "open") return;
    if (visibleLines >= INFO.message.length) return;
    const t = setTimeout(() => {
      setVisibleLines((v) => Math.min(v + 1, INFO.message.length));
    }, 1100);
    return () => clearTimeout(t);
  }, [stage, visibleLines]);

  const openLetter = (e) => {
    if (stage !== "closed") return;
    music.start();
    setStage("opening");
    burst(...center(e.currentTarget), 24);
    setTimeout(() => {
      setStage("open");
      burst(window.innerWidth / 2, window.innerHeight * 0.65, 70);
      setTimeout(
        () => burst(window.innerWidth * 0.2, window.innerHeight * 0.7, 30),
        250,
      );
      setTimeout(
        () => burst(window.innerWidth * 0.8, window.innerHeight * 0.7, 30),
        450,
      );
    }, 1700);
  };

  const openGift = (i, e) => {
    setOpened((p) => (p.includes(i) ? p : [...p, i]));
    setActive(i);
    burst(...center(e.currentTarget), 34);
  };

  const cheers = (e) => {
    setClinks((c) => c + 1);
    setClinkingAnim(false);
    requestAnimationFrame(() => setClinkingAnim(true));
    burst(...center(e.currentTarget), 38);
  };

  const copyCode = () => {
    navigator.clipboard?.writeText(INFO.voucher.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const nextPhoto = (e) => {
    e?.stopPropagation();
    setPhotoIdx((i) => (i + 1) % INFO.photos.length);
  };

  const prevPhoto = (e) => {
    e?.stopPropagation();
    setPhotoIdx((i) => (i - 1 + INFO.photos.length) % INFO.photos.length);
  };

  const getCheersMessage = (count) => {
    if (count === 0) return "Bấm để cụng ly online với tao nhé ku! 🍷";
    if (count === 1)
      return "Keng! Ly đầu tiên mừng hạnh phúc hai vợ chồng! 🥂✨";
    if (count <= 3)
      return `Đã cụng ${count} ly! Chú rể giữ sức tiếp khách nữa nha 😅🍻`;
    if (count <= 6)
      return `${count} ly rồi! Tao ở xa mà thấy hơi quay quay giùm mày rồi đó 🥴🥂`;
    return `Kỷ lục ${count} ly! Gặp mặt ngoài đời là tới bến luôn nha bạn hiền! 🔥🍻🎉`;
  };

  const isOpen = stage === "open";
  const currentPhoto = INFO.photos[photoIdx];
  const isCurrentBroken = brokenPhotos[photoIdx];

  return (
    <div
      className="app"
      onPointerDown={(e) => isOpen && burst(e.clientX, e.clientY, 8)}
    >
      {/* Nút điều khiển nhạc nền */}
      {isOpen && (
        <button
          className={`music-fab ${music.playing ? "spin" : ""}`}
          onClick={(e) => {
            e.stopPropagation();
            music.toggle();
          }}
          aria-label={music.playing ? "Tắt nhạc nền" : "Bật nhạc nền"}
        >
          {music.playing ? <Volume2 size={20} /> : <VolumeX size={20} />}
          <span className="music-label">
            {music.playing ? "Nhạc: Bật" : "Nhạc: Tắt"}
          </span>
        </button>
      )}

      {petals.map((p, i) => (
        <p.Icon
          key={i}
          className="fall"
          size={p.size}
          color={p.color}
          fill={p.color}
          style={{
            left: `${p.left}%`,
            animationDuration: `${p.dur}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}

      {/* ===== PHONG THƯ MỞ ĐẦU ===== */}
      <div className={`intro ${isOpen ? "gone" : ""}`}>
        <p className="intro-hint">
          🎁 Một món quà nhỏ gửi {INFO.groom} &amp; {INFO.bride} 💝
        </p>
        <button
          className={`envelope ${stage !== "closed" ? "open" : ""}`}
          onClick={openLetter}
          aria-label="Mở thiệp chúc mừng"
        >
          <span className="env-back" />
          <span className="letter">
            <Heart size={44} fill="currentColor" className="beat" />
            <i>Chúc mừng! 🎉</i>
          </span>
          <span className="pocket" />
          <span className="flap" />
          <span className="seal">
            <Heart size={22} fill="currentColor" />
          </span>
        </button>
        <p className="intro-tap">
          Chạm vào phong thư để mở &amp; bật nhạc 💌🎵
        </p>
      </div>

      {/* ===== THIỆP CHÍNH ===== */}
      {isOpen && (
        <main className="card">
          {/* 1. Tiêu đề */}
          <div className="rise" style={{ "--i": 0 }}>
            <PartyPopper size={36} color="#ffc233" className="wiggle" />
            <p className="lead">🎊 Chúc mừng đám cưới! 🎊</p>
            <p className="date">{INFO.dateText}</p>
          </div>

          {/* 2. Tên Cô Dâu Chú Rể */}
          <h1 className="names rise" style={{ "--i": 1 }}>
            {INFO.groom}
            <span className="amp">
              <Heart
                size={34}
                fill="#e8175d"
                color="#e8175d"
                className="beat"
              />
            </span>
            {INFO.bride}
          </h1>

          {/* 3. Đôi nhẫn */}
          <div className="rings rise" style={{ "--i": 2 }}>
            <Gem size={40} color="#e8175d" className="ring a" />
            <Gem size={40} color="#ffc233" className="ring b" />
          </div>

          {/* 4. Đồng hồ Đếm ngược / Đếm ngày chung đôi */}
          <section className="glass rise" style={{ "--i": 2.5 }}>
            <p className="meta">
              <Clock size={18} />
              {countdown.mode === "before" && "Đếm ngược tới giờ G"}
              {countdown.mode === "today" && "Hôm nay là ngày trọng đại!"}
              {countdown.mode === "after" && "Hành trình về chung một nhà"}
            </p>

            {countdown.mode === "before" && (
              <div className="countdown">
                <div className="cd-box">
                  <b>{countdown.days}</b>
                  <span>Ngày</span>
                </div>
                <div className="cd-box">
                  <b>{String(countdown.hours).padStart(2, "0")}</b>
                  <span>Giờ</span>
                </div>
                <div className="cd-box">
                  <b>{String(countdown.mins).padStart(2, "0")}</b>
                  <span>Phút</span>
                </div>
                <div className="cd-box">
                  <b>{String(countdown.secs).padStart(2, "0")}</b>
                  <span>Giây</span>
                </div>
              </div>
            )}

            {countdown.mode === "today" && (
              <p className="cd-highlight">
                🎉 Chúc mừng {INFO.groom} &amp; {INFO.bride} chính thức về chung
                một nhà hôm nay! 💍🥂
              </p>
            )}

            {countdown.mode === "after" && (
              <p className="cd-highlight">
                💖 Hai bạn đã chính thức là vợ chồng được{" "}
                <strong>{countdown.days}</strong> ngày! 💖
              </p>
            )}
          </section>

          {/* 5. Album ảnh cưới Polaroid */}
          {INFO.photos.length > 0 && (
            <section className="glass rise" style={{ "--i": 2.8 }}>
              <p className="meta">
                <Camera size={18} /> Khoảnh khắc ngọt ngào 📸
              </p>

              <div className="polaroid-gallery">
                <div
                  className="polaroid"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!isCurrentBroken) setLightboxOpen(true);
                  }}
                >
                  <div className="polaroid-frame">
                    {!isCurrentBroken ? (
                      <img
                        src={currentPhoto.url}
                        alt={currentPhoto.caption}
                        className="polaroid-img"
                        onError={() =>
                          setBrokenPhotos((p) => ({ ...p, [photoIdx]: true }))
                        }
                      />
                    ) : (
                      <div className="polaroid-placeholder">
                        <div className="vip-badge">
                          <Camera size={24} color="#e8175d" />
                          <span>CHƯA CÓ FILE {currentPhoto.url}</span>
                        </div>
                        <p className="vip-sub">
                          Hãy bỏ ảnh vào thư mục <b>public{currentPhoto.url}</b>{" "}
                          để hiển thị nhé!
                        </p>
                      </div>
                    )}

                    {INFO.photos.length > 1 && (
                      <>
                        <button
                          className="gal-nav prev"
                          onClick={prevPhoto}
                          aria-label="Ảnh trước"
                        >
                          <ChevronLeft size={20} />
                        </button>
                        <button
                          className="gal-nav next"
                          onClick={nextPhoto}
                          aria-label="Ảnh tiếp theo"
                        >
                          <ChevronRight size={20} />
                        </button>
                      </>
                    )}
                  </div>

                  <p className="polaroid-caption">{currentPhoto.caption}</p>
                </div>

                {/* Thanh chấm chuyển ảnh & ảnh thu nhỏ */}
                {INFO.photos.length > 1 && (
                  <div className="gal-thumbs">
                    {INFO.photos.map((item, idx) => (
                      <button
                        key={idx}
                        className={`gal-thumb-btn ${idx === photoIdx ? "active" : ""}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          setPhotoIdx(idx);
                        }}
                        aria-label={`Xem ảnh ${idx + 1}`}
                      >
                        {!brokenPhotos[idx] ? (
                          <img src={item.url} alt="" />
                        ) : (
                          <span>{idx + 1}</span>
                        )}
                      </button>
                    ))}
                  </div>
                )}

                {!isCurrentBroken && (
                  <p className="gal-hint">Chạm vào ảnh để phóng to ✨</p>
                )}
              </div>
            </section>
          )}

          {/* 6. Lời chúc hiện dần từng đoạn */}
          <section className="glass rise" style={{ "--i": 3 }}>
            <div className="msg">
              {INFO.message.slice(0, visibleLines).map((line, idx) => (
                <p key={idx} className="msg-line fade-in-line">
                  {line}
                </p>
              ))}
            </div>

            {visibleLines < INFO.message.length && (
              <button
                className="read-all-btn"
                onClick={() => setVisibleLines(INFO.message.length)}
              >
                Đọc tiếp toàn bộ ({visibleLines}/{INFO.message.length}) ↓
              </button>
            )}

            <p className="signature">Thương gửi, {INFO.from} ✍️</p>
          </section>

          {/* 7. Ba hộp quà bất ngờ */}
          <section className="glass rise" style={{ "--i": 4 }}>
            <p className="meta">
              <Gift size={20} /> Ba món quà bất ngờ, mở thử đi! 🎁
            </p>
            <div className="gifts">
              {INFO.gifts.map(({ Icon, title }, i) => (
                <button
                  key={title}
                  className={`gift ${opened.includes(i) ? "on" : ""}`}
                  style={{ animationDelay: `${i * 0.4}s` }}
                  onClick={(e) => openGift(i, e)}
                >
                  {opened.includes(i) ? (
                    <Icon size={34} color="#e8175d" fill="#ffd9e4" />
                  ) : (
                    <Gift size={34} color="#e8175d" />
                  )}
                  <b>{opened.includes(i) ? title : "Mở đi! ✨"}</b>
                </button>
              ))}
            </div>
            {active !== null && (
              <p key={active} className="gift-text">
                {INFO.gifts[active].text}
              </p>
            )}
          </section>

          {/* 8. Khu vực Cạn ly 2 ly cụng nhau */}
          <section className="glass rise" style={{ "--i": 5 }}>
            <p className="meta">
              <Wine size={20} /> Nâng ly chúc mừng cùng mình nào 🥂
            </p>

            <div className={`clink-stage ${clinkingAnim ? "clinking" : ""}`}>
              <span className="glass-item left">🥂</span>
              <span className="clink-spark">✨💥✨</span>
              <span className="glass-item right">🍻</span>
            </div>

            <button className="btn" onClick={cheers}>
              Cạn ly! 🥂🍻
            </button>
            <p className="addr">{getCheersMessage(clinks)}</p>
          </section>

          {/* 9. VIP Voucher Trả Nợ Kèo Nhậu */}
          <section className="voucher rise" style={{ "--i": 5.5 }}>
            <div className="voucher-top">
              <span className="voucher-tag">
                <Ticket size={16} /> CHỨNG NHẬN CHÍNH THỨC
              </span>
              <h3>{INFO.voucher.title}</h3>
              <p className="voucher-desc">
                Dành riêng cho: <b>{INFO.voucher.holder}</b>
              </p>
              <p className="voucher-desc">
                Nhà tài trợ: <b>{INFO.voucher.sponsor}</b>
              </p>
            </div>

            <div className="voucher-divider" />

            <div className="voucher-bottom">
              <div className="voucher-code-box" onClick={copyCode}>
                <span>MÃ VÉ: {INFO.voucher.code}</span>
                {copied ? <Check size={16} /> : <Copy size={16} />}
              </div>
              <p className="voucher-exp">{INFO.voucher.expiry}</p>

              <button className="btn-save-voucher" onClick={downloadVoucherPng}>
                <Download size={18} /> Lưu vé về máy giữ làm bằng chứng
              </button>
            </div>
          </section>

          <p className="foot rise" style={{ "--i": 6 }}>
            <Music size={14} style={{ verticalAlign: "middle" }} /> Trăm năm
            hạnh phúc nha mày✨💖
          </p>
        </main>
      )}

      {/* Lightbox phóng to ảnh khi chạm vào */}
      {lightboxOpen && currentPhoto && (
        <div
          className="lightbox"
          onClick={(e) => {
            e.stopPropagation();
            setLightboxOpen(false);
          }}
        >
          <button
            className="lb-close"
            onClick={() => setLightboxOpen(false)}
            aria-label="Đóng ảnh phóng to"
          >
            <X size={24} />
          </button>

          <div className="lb-content" onClick={(e) => e.stopPropagation()}>
            <img src={currentPhoto.url} alt={currentPhoto.caption} />
            <p>{currentPhoto.caption}</p>

            {INFO.photos.length > 1 && (
              <div className="lb-controls">
                <button onClick={prevPhoto} aria-label="Ảnh trước">
                  <ChevronLeft size={22} /> Trước
                </button>
                <span>
                  {photoIdx + 1} / {INFO.photos.length}
                </span>
                <button onClick={nextPhoto} aria-label="Ảnh sau">
                  Sau <ChevronRight size={22} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {bursts.map((b) => (
        <div
          key={b.id}
          className="burst"
          style={{
            left: b.x,
            top: b.y,
            "--dx": `${b.dx}px`,
            "--dy": `${b.dy}px`,
            "--rot": `${b.rot}deg`,
          }}
        >
          <b.Icon size={b.size} color={b.color} fill={b.color} />
        </div>
      ))}
    </div>
  );
}
