import React, { useEffect, useMemo, useRef, useState } from "react";
import QRCode from "qrcode";
import bwipjs from "bwip-js";
import {
  Facebook, ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, CircleHelp, Bell, BellOff, Trash2,
  Clipboard, Code2, Download, FileImage, Globe2, Instagram, Link2, Mail,
  Menu, MessageCircle, MonitorSmartphone, Palette, QrCode, RotateCcw,
  ShieldCheck, Sparkles, Smartphone, Type, Upload, Wifi, X, Zap, Contact,
  Phone, Share2, SlidersHorizontal, ScanLine, Copy, CheckCircle2, Home, Settings, Camera, Image as ImageIcon,
  CalendarDays, CreditCard, Info, Languages, Moon, Sun, ExternalLink, CircleCheck, Barcode, Smartphone as PhoneIcon, Github, Music2
} from "lucide-react";

type QRKind = "url" | "app" | "text" | "wifi" | "whatsapp" | "email" | "contact" | "sms" | "number" | "event";
type ECC = "L" | "M" | "Q" | "H";

const TYPES: { id: QRKind; title: string; desc: string; icon: React.ElementType }[] = [
  { id: "url", title: "Website", desc: "Open a link", icon: Globe2 },
  { id: "app", title: "App link", desc: "Open an app URL", icon: Smartphone },
  { id: "text", title: "Plain text", desc: "Share a message", icon: Type },
  { id: "wifi", title: "Wi-Fi", desc: "Connect instantly", icon: Wifi },
  { id: "whatsapp", title: "WhatsApp", desc: "Start a chat", icon: MessageCircle },
  { id: "email", title: "Email", desc: "Compose an email", icon: Mail },
  { id: "contact", title: "Contact", desc: "Share a vCard", icon: Contact },
  { id: "sms", title: "SMS", desc: "Send a message", icon: Phone },
  { id: "number", title: "USSD / Number", desc: "Payment or recharge code", icon: CreditCard },
  { id: "event", title: "Event", desc: "Save an event", icon: CalendarDays },
];

const BARCODE_TYPES: { id: string; label: string }[] = [
  ["auspost","AusPost 4 State"],["azteccode","Aztec Code"],["azteccodecompact","Compact Aztec"],["aztecrune","Aztec Runes"],["bc412","BC412"],["channelcode","Channel Code"],["codablockf","Codablock F"],["code11","Code 11"],["code128","Code 128"],["code16k","Code 16K"],["code2of5","Code 25"],["code32","Italian Pharmacode"],["code39","Code 39"],["code39ext","Code 39 Extended"],["code49","Code 49"],["code93","Code 93"],["code93ext","Code 93 Extended"],["codeone","Code One"],["coop2of5","COOP 2 of 5"],["d3aqr","D3 AQR"],["daft","Custom 4 State"],["databarexpanded","GS1 DataBar Expanded"],["databarexpandedcomposite","GS1 DataBar Expanded Composite"],["databarexpandedstacked","GS1 DataBar Expanded Stacked"],["databarexpandedstackedcomposite","GS1 DataBar Expanded Stacked Composite"],["databarlimited","GS1 DataBar Limited"],["databarlimitedcomposite","GS1 DataBar Limited Composite"],["databaromni","GS1 DataBar Omnidirectional"],["databaromnicomposite","GS1 DataBar Omnidirectional Composite"],["databarstacked","GS1 DataBar Stacked"],["databarstackedcomposite","GS1 DataBar Stacked Composite"],["databarstackedomni","GS1 DataBar Stacked Omnidirectional"],["databarstackedomnicomposite","GS1 DataBar Stacked Omnidirectional Composite"],["databartruncated","GS1 DataBar Truncated"],["databartruncatedcomposite","GS1 DataBar Truncated Composite"],["datalogic2of5","Datalogic 2 of 5"],["datamatrix","Data Matrix"],["datamatrixrectangular","Data Matrix Rectangular"],["datamatrixrectangularextension","Data Matrix Rectangular Extension"],["dotcode","DotCode"],["ean13","EAN-13"],["ean13composite","EAN-13 Composite"],["ean14","EAN-14 / GS1-14"],["ean2","EAN-2 Add-on"],["ean5","EAN-5 Add-on"],["ean8","EAN-8"],["ean8composite","EAN-8 Composite"],["flattermarken","Flattermarken"],["gs1-128","GS1-128"],["gs1-128composite","GS1-128 Composite"],["gs1-cc","GS1 Composite 2D"],["gs1datamatrix","GS1 Data Matrix"],["gs1datamatrixrectangular","GS1 Data Matrix Rectangular"],["gs1dldatamatrix","GS1 Digital Link Data Matrix"],["gs1dlqrcode","GS1 Digital Link QR"],["gs1dotcode","GS1 DotCode"],["gs1northamericancoupon","GS1 North American Coupon"],["gs1qrcode","GS1 QR Code"],["hanxin","Han Xin Code"],["hibcazteccode","HIBC Aztec"],["hibccodablockf","HIBC Codablock F"],["hibccode128","HIBC Code 128"],["hibccode39","HIBC Code 39"],["hibcdatamatrix","HIBC Data Matrix"],["hibcdatamatrixrectangular","HIBC Data Matrix Rectangular"],["hibcmicropdf417","HIBC MicroPDF417"],["hibcpdf417","HIBC PDF417"],["hibcqrcode","HIBC QR Code"],["iata2of5","IATA 2 of 5"],["identcode","Deutsche Post Identcode"],["industrial2of5","Industrial 2 of 5"],["interleaved2of5","Interleaved 2 of 5 / ITF"],["isbn","ISBN"],["ismn","ISMN"],["issn","ISSN"],["itf14","ITF-14"],["japanpost","Japan Post 4 State"],["kix","Royal Dutch KIX"],["leitcode","Deutsche Post Leitcode"],["mailmark","Royal Mail Mailmark"],["mands","Marks & Spencer"],["matrix2of5","Matrix 2 of 5"],["maxicode","MaxiCode"],["micropdf417","MicroPDF417"],["microqrcode","Micro QR Code"],["msi","MSI Modified Plessey"],["onecode","USPS Intelligent Mail"],["pdf417","PDF417"],["pdf417compact","Compact PDF417"],["pharmacode","Pharmacode"],["pharmacode2","Two-track Pharmacode"],["planet","USPS PLANET"],["plessey","Plessey UK"],["posicode","PosiCode"],["postnet","USPS POSTNET"],["pzn","Pharmazentralnummer"],["qrcode","QR Code"],["rationalizedCodabar","Codabar"],["raw","Custom 1D"],["rectangularmicroqrcode","Rectangular Micro QR"],["royalmail","Royal Mail 4 State"],["sscc18","SSCC-18"],["swissqrcode","Swiss QR Code"],["symbol","Miscellaneous Symbols"],["telepen","Telepen"],["telepennumeric","Telepen Numeric"],["ultracode","Ultracode"],["upca","UPC-A"],["upcacomposite","UPC-A Composite"],["upce","UPC-E"],["upcecomposite","UPC-E Composite"]
].map(([id,label]) => ({ id: String(id), label: String(label) }));


function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return <label className="field"><span className="field-label">{label}</span>{children}{hint && <small className="field-hint">{hint}</small>}</label>;
}

function escapeWifi(value: string) {
  return value.replace(/([\\;,:"])/g, "\\$1");
}

function App() {
  const [kind, setKind] = useState<QRKind>("url");
  const [url, setUrl] = useState("https://example.com");
  const [text, setText] = useState("");
  const [wifiName, setWifiName] = useState("");
  const [wifiPass, setWifiPass] = useState("");
  const [wifiSecurity, setWifiSecurity] = useState("WPA");
  const [hiddenNetwork, setHiddenNetwork] = useState(false);
  const [whatsApp, setWhatsApp] = useState("");
  const [email, setEmail] = useState("");
  const [emailSubject, setEmailSubject] = useState("");
  const [emailBody, setEmailBody] = useState("");
  const [fullName, setFullName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [smsNumber, setSmsNumber] = useState("");
  const [smsMessage, setSmsMessage] = useState("");
  const [ussdPrefix, setUssdPrefix] = useState("*712*");
  const [ussdNumber, setUssdNumber] = useState("");
  const [ussdAmount, setUssdAmount] = useState("");
  const [eventTitle, setEventTitle] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [eventLocation, setEventLocation] = useState("");
  const [activeTab, setActiveTab] = useState("home");
  const [studioOpen, setStudioOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [advancedSettingsOpen, setAdvancedSettingsOpen] = useState(false);
  const [scanVibration, setScanVibration] = useState(true);
  const [scanBeep, setScanBeep] = useState(false);
  const [scanTorch, setScanTorch] = useState(false);
  const [scanQuality, setScanQuality] = useState("high");
  const [cameraFacing, setCameraFacing] = useState<"environment"|"user">("environment");
  const [barcodeType, setBarcodeType] = useState("code128");
  const [barcodeValue, setBarcodeValue] = useState("SCANIO-2026");
  const barcodeCanvasRef = useRef<HTMLCanvasElement>(null);
  const desktopBarcodeCanvasRef = useRef<HTMLCanvasElement>(null);
  const [barcodeError, setBarcodeError] = useState("");
  const [language, setLanguage] = useState<"en" | "so">("en");
  const [darkMode, setDarkMode] = useState(false);
  const [scanResult, setScanResult] = useState("");
  const [scanFormat, setScanFormat] = useState("QR Code");
  const [scanError, setScanError] = useState("");
  const [cameraOn, setCameraOn] = useState(false);
  const [scanDetails, setScanDetails] = useState<{type:string; value:string; rows:[string,string][]} | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const imageScanRef = useRef<HTMLInputElement>(null);
  const [foreground, setForeground] = useState("#07164A");
  const [background, setBackground] = useState("#FFFFFF");
  const [size, setSize] = useState(640);
  const [ecc, setEcc] = useState<ECC>("H");
  const [margin, setMargin] = useState(3);
  const [logo, setLogo] = useState<string | null>(null);
  const [logoName, setLogoName] = useState("");
  const [qrData, setQrData] = useState("");
  const [rawQr, setRawQr] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [advancedOpen, setAdvancedOpen] = useState(true);
  const [toast, setToast] = useState("");
  type AppNotice = { id: number; title: string; detail: string; time: string };
  const [notificationsEnabled, setNotificationsEnabled] = useState(() => localStorage.getItem("scanio-notifications") !== "off");
  const [notificationSoundEnabled, setNotificationSoundEnabled] = useState(() => localStorage.getItem("scanio-notification-sound") === "on");
  const [notificationPanelOpen, setNotificationPanelOpen] = useState(false);
  const [noticeHistory, setNoticeHistory] = useState<AppNotice[]>(() => {
    try { return JSON.parse(localStorage.getItem("scanio-notice-history") || "[]") as AppNotice[]; }
    catch { return []; }
  });
  const noticeIdRef = useRef(0);
  const previousPayloadRef = useRef("");
  const fileRef = useRef<HTMLInputElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js").catch(() => { /* in-app alerts still work without a service worker */ });
  }, []);

  useEffect(() => {
    try { localStorage.setItem("scanio-notice-history", JSON.stringify(noticeHistory.slice(0, 30))); }
    catch { /* storage may be disabled or full */ }
  }, [noticeHistory]);

  const payload = useMemo(() => {
    try {
      switch (kind) {
        case "url":
        case "app": {
          const input = url.trim();
          if (!input) return "";
          const candidate = /^[a-z][a-z\d+.-]*:/i.test(input) ? input : `https://${input}`;
          const parsed = new URL(candidate);
          if (!["http:", "https:"].includes(parsed.protocol)) return "";
          return parsed.toString();
        }
        case "text": return text.trim();
        case "wifi":
          if (!wifiName.trim()) return "";
          return `WIFI:T:${wifiSecurity};S:${escapeWifi(wifiName.trim())};P:${escapeWifi(wifiPass)};H:${hiddenNetwork ? "true" : "false"};;`;
        case "whatsapp": {
          const digits = whatsApp.replace(/\D/g, "");
          return digits.length >= 7 ? `https://wa.me/${digits}` : "";
        }
        case "email": {
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return "";
          const params = new URLSearchParams();
          if (emailSubject.trim()) params.set("subject", emailSubject.trim());
          if (emailBody.trim()) params.set("body", emailBody.trim());
          const query = params.toString();
          return `mailto:${email.trim()}${query ? `?${query}` : ""}`;
        }
        case "contact": {
          if (!fullName.trim() && !contactPhone.trim() && !contactEmail.trim()) return "";
          const lines = ["BEGIN:VCARD", "VERSION:3.0"];
          if (fullName.trim()) lines.push(`FN:${fullName.trim()}`);
          if (contactPhone.trim()) lines.push(`TEL;TYPE=CELL:${contactPhone.trim()}`);
          if (contactEmail.trim()) lines.push(`EMAIL:${contactEmail.trim()}`);
          lines.push("END:VCARD");
          return lines.join("\r\n");
        }
        case "sms": {
          const digits = smsNumber.replace(/[^\d+]/g, "");
          if (digits.replace(/\D/g, "").length < 5) return "";
          return `SMSTO:${digits}:${smsMessage.trim()}`;
        }
        case "number": {
          const digits = ussdNumber.replace(/\D/g, "");
          if (!digits) return "";
          return ussdAmount.trim() ? `${ussdPrefix}${digits}*${ussdAmount.trim()}#` : `${ussdPrefix}${digits}*`;
        }
        case "event": {
          if (!eventTitle.trim() || !eventDate) return "";
          const stamp = eventDate.replace(/[-:]/g, "").replace("T", "T") + (eventDate.length === 16 ? "00" : "");
          return ["BEGIN:VEVENT", `SUMMARY:${eventTitle.trim()}`, `DTSTART:${stamp}`, eventLocation.trim() ? `LOCATION:${eventLocation.trim()}` : "", "END:VEVENT"].filter(Boolean).join("\r\n");
        }
      }
    } catch { return ""; }
  }, [kind, url, text, wifiName, wifiPass, wifiSecurity, hiddenNetwork, whatsApp, email, emailSubject, emailBody, fullName, contactPhone, contactEmail, smsNumber, smsMessage, ussdPrefix, ussdNumber, ussdAmount, eventTitle, eventDate, eventLocation]);

  useEffect(() => {
    let current = true;
    if (!payload) {
      setRawQr("");
      setQrData("");
      setError(kind === "url" && url.trim() ? "Enter a valid website address, such as https://example.com." : "");
      return;
    }
    QRCode.toDataURL(payload, {
      width: size,
      margin,
      errorCorrectionLevel: logo ? "H" : ecc,
      color: { dark: foreground, light: background }
    }).then(async (data) => {
      if (!current) return;
      setRawQr(data);
      if (!logo) { setQrData(data); setError(""); return; }
      try {
        const image = new Image();
        image.onload = () => {
          if (!current) return;
          const canvas = document.createElement("canvas");
          canvas.width = size; canvas.height = size;
          const ctx = canvas.getContext("2d");
          if (!ctx) { setQrData(data); return; }
          const qrImage = new Image();
          qrImage.onload = () => {
            if (!current) return;
            ctx.drawImage(qrImage, 0, 0, size, size);
            const box = size * 0.22;
            const x = (size - box) / 2;
            ctx.fillStyle = background;
            ctx.beginPath();
            ctx.roundRect(x - size * .025, x - size * .025, box + size * .05, box + size * .05, size * .025);
            ctx.fill();
            ctx.drawImage(image, x, x, box, box);
            setQrData(canvas.toDataURL("image/png"));
            setError("");
          };
          qrImage.src = data;
        };
        image.onerror = () => { setQrData(data); setError("Logo could not be loaded. The QR code is still available without it."); };
        image.src = logo;
      } catch { setQrData(data); }
    }).catch(() => {
      if (current) { setQrData(""); setRawQr(""); setError("QR could not be generated. Check the content and try again."); }
    });
    return () => { current = false; };
  }, [payload, size, margin, ecc, foreground, background, logo, kind, url]);

  useEffect(() => {
    if (payload && previousPayloadRef.current && payload !== previousPayloadRef.current) {
      notifyEvent("QR created", `${typeLabel(kind)} QR code is ready`);
    }
    previousPayloadRef.current = payload;
  }, [payload, kind]);

  useEffect(() => {
    const canvases = [barcodeCanvasRef.current, desktopBarcodeCanvasRef.current].filter(Boolean) as HTMLCanvasElement[];
    if (!barcodeValue.trim()) { setBarcodeError(""); canvases.forEach(canvas => { canvas.width = 1; canvas.height = 1; }); return; }
    try {
      canvases.forEach(canvas => bwipjs.toCanvas(canvas, { bcid: barcodeType, text: barcodeValue.trim(), scale: 3, height: 14, includetext: true, textxalign: "center", backgroundcolor: "FFFFFF", barcolor: "07164A" }));
      setBarcodeError("");
    } catch (e) {
      setBarcodeError(typeof e === "string" ? e : "This barcode format needs a different value or length.");
      canvases.forEach(canvas => { const ctx = canvas.getContext("2d"); if (ctx) { canvas.width = 500; canvas.height = 90; ctx.clearRect(0,0,500,90); } });
    }
  }, [barcodeType, barcodeValue, activeTab]);

  const playNotificationSound = () => {
    // Browser audio follows the device/browser media volume; OS Silent/Do Not Disturb remains in control.
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const context = new AudioCtx();
      if (context.state === "suspended") void context.resume();
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = "sine";
      oscillator.frequency.value = 740;
      gain.gain.setValueAtTime(0.0001, context.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.12, context.currentTime + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.18);
      oscillator.connect(gain); gain.connect(context.destination);
      oscillator.start(); oscillator.stop(context.currentTime + 0.19);
      oscillator.onended = () => { void context.close(); };
    } catch { /* audio may be blocked until the user interacts with the page */ }
  };

  const notifyEvent = (title: string, detail = "") => {
    if (!notificationsEnabled) return;
    const notice: AppNotice = { id: ++noticeIdRef.current, title, detail, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) };
    setNoticeHistory(previous => [notice, ...previous].slice(0, 30));
    setToast(title);
    window.setTimeout(() => setToast(""), 2600);
    if (notificationSoundEnabled) playNotificationSound();
    if ("Notification" in window && Notification.permission === "granted") {
      const options: NotificationOptions = { body: detail || "Your activity is complete.", icon: "/scanio-192.png", badge: "/scanio-192.png", tag: `scanio-${notice.id}` };
      // Prefer the service worker notification path for installed PWAs and supported mobile browsers.
      if ("serviceWorker" in navigator) {
        void navigator.serviceWorker.ready.then(registration => registration.showNotification(`SCANIO · ${title}`, options)).catch(() => {
          try { new Notification(`SCANIO · ${title}`, options); } catch { /* browser controls notification availability */ }
        });
      } else {
        try { new Notification(`SCANIO · ${title}`, options); } catch { /* browser controls notification availability */ }
      }
    }
  };

  const notify = (message: string) => notifyEvent(message);

  const toggleNotifications = () => {
    const next = !notificationsEnabled;
    setNotificationsEnabled(next);
    localStorage.setItem("scanio-notifications", next ? "on" : "off");
    if (next && "Notification" in window && Notification.permission === "default") {
      void Notification.requestPermission().catch(() => undefined);
    }
    setToast(next ? "Notifications enabled" : "Notifications disabled");
    window.setTimeout(() => setToast(""), 2200);
  };

  const toggleNotificationSound = () => {
    const next = !notificationSoundEnabled;
    setNotificationSoundEnabled(next);
    localStorage.setItem("scanio-notification-sound", next ? "on" : "off");
    if (next) playNotificationSound();
  };

  const downloadPng = () => {
    if (!qrData) return;
    const a = document.createElement("a");
    a.href = qrData; a.download = `scanio-${kind}.png`; a.click();
    notify("PNG downloaded");
  };

  const downloadSvg = async () => {
    if (!payload) return;
    try {
      const svg = await QRCode.toString(payload, {
        type: "svg", width: size, margin,
        errorCorrectionLevel: logo ? "H" : ecc,
        color: { dark: foreground, light: background }
      });
      const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
      const objectUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = objectUrl; a.download = `scanio-${kind}.svg`; a.click();
      URL.revokeObjectURL(objectUrl);
      notify(logo ? "SVG downloaded (without center logo)" : "SVG downloaded");
    } catch { setError("SVG export failed. Please try again."); }
  };

  const copyPayload = async () => {
    if (!payload) return;
    try { await navigator.clipboard.writeText(payload); setCopied(true); notify("Content copied"); window.setTimeout(() => setCopied(false), 1800); }
    catch { setError("Clipboard access is unavailable in this browser."); }
  };

  const shareQr = async () => {
    if (!qrData) return;
    try {
      const response = await fetch(qrData);
      const blob = await response.blob();
      const file = new File([blob], `scanio-${kind}.png`, { type: "image/png" });
      if (navigator.canShare?.({ files: [file] }) && navigator.share) await navigator.share({ files: [file], title: "My SCANIO QR code" });
      else { downloadPng(); notify("Sharing is not supported here — PNG downloaded instead"); }
    } catch { downloadPng(); }
  };

  const clearLogo = () => { setLogo(null); setLogoName(""); if (fileRef.current) fileRef.current.value = ""; };

  const reset = () => {
    setKind("url"); setUrl("https://example.com"); setText(""); setWifiName(""); setWifiPass("");
    setWifiSecurity("WPA"); setHiddenNetwork(false); setWhatsApp(""); setEmail(""); setEmailSubject("");
    setEmailBody(""); setFullName(""); setContactPhone(""); setContactEmail(""); setSmsNumber("");
    setSmsMessage(""); setUssdNumber(""); setUssdAmount(""); setEventTitle(""); setEventDate(""); setEventLocation(""); setForeground("#07164A"); setBackground("#FFFFFF"); setSize(640);
    setEcc("H"); setMargin(3); clearLogo(); setError(""); notify("Studio reset");
  };

  const words = language === "so" ? {
    home:"Hoy", scan:"Scan", create:"Samee", settings:"Settings", welcome:"Ku soo dhawoow SCANIO", intro:"Hal meel ku samee, ku akhri, kuna wadaag QR codes.",
    start:"Bilow hadda", quick:"Waxyaabaha degdegga ah", scanCamera:"Ku scan garee Camera", scanImage:"Ka scan garee Sawir", cameraStart:"Fur Camera", cameraStop:"Xir Camera", result:"Natiijada Scan-ka", copy:"Nuqul ka samee", open:"Fur link-ga", noResult:"Weli waxba lama scan-gareyn.",
    choose:"Dooro waxa aad sameynayso", settingsTitle:"Dejinta", theme:"Muuqaalka", light:"Iftiin", dark:"Madow", languageLabel:"Luqadda", share:"La wadaag SCANIO", about:"Ku saabsan SCANIO", advanced:"Dejin horumarsan", scanControls:"Xakamaynta Scan-ka", supported:"Noocyada la taageero", scanTips:"Talooyinka Scan-ka", createTips:"Talooyinka Sameynta", help:"Caawimaad & Fikrad celin", product:"Product barcodes", back:"Dib u noqo", amount:"Lacagta", phone:"Lambarka telefoonka", prefix:"Bilowga USSD", eventName:"Magaca Event-ka", date:"Taariikhda iyo waqtiga", location:"Goobta",
    resultType:"Nooca", resultValue:"Qiimaha / xogta", homeSub:"Samee QR. Scan garee. La wadaag.", privacy:"Xogtaadu qalabkaaga ayay ku jirtaa.", scanHelp:"Oggolow camera permission, iftiin fiican hel, QR-kana dhexda geli.", createHelp:"Isticmaal midab madow iyo background cad; tijaabi ka hor daabacaadda.",
  } : {
    home:"Home", scan:"Scan", create:"Create", settings:"Settings", welcome:"Welcome to SCANIO", intro:"One place to create, read and share QR codes.", start:"Get started", quick:"Quick actions", scanCamera:"Scan with camera", scanImage:"Scan an image", cameraStart:"Start camera", cameraStop:"Stop camera", result:"Scan result", copy:"Copy value", open:"Open link", noResult:"No code scanned yet.",
    choose:"Choose what to create", settingsTitle:"Settings", theme:"Appearance", light:"Light", dark:"Dark", languageLabel:"Language", share:"Share SCANIO", about:"About SCANIO", advanced:"Advanced settings", scanControls:"Scan controls", supported:"Supported codes", scanTips:"Scanning tips", createTips:"Creating tips", help:"Help & feedback", product:"Product barcodes", back:"Back", amount:"Amount", phone:"Phone number", prefix:"USSD prefix", eventName:"Event name", date:"Date and time", location:"Location", resultType:"Type", resultValue:"Value / content", homeSub:"Create QR. Scan it. Share it.", privacy:"Your data stays on your device.", scanHelp:"Allow camera access, use good lighting and center the QR code.", createHelp:"Use dark foreground on a light background; test before printing."
  };
  const tr = (english:string, somali:string) => language === "so" ? somali : english;
  const typeLabel = (id:QRKind) => ({url:tr("Website","Website"),app:tr("App link","Link app"),text:tr("Plain text","Qoraal"),wifi:"Wi-Fi",whatsapp:"WhatsApp",email:"Email",contact:tr("Contact","Xiriir"),sms:"SMS",number:tr("USSD / Number","USSD / Lambar"),event:tr("Event","Dhacdo")} as Record<QRKind,string>)[id];
  const typeDescription = (id:QRKind) => ({url:tr("Open a link","Fur link"),app:tr("Open an app URL","Fur link app"),text:tr("Share a message","La wadaag fariin"),wifi:tr("Connect instantly","Si degdeg ah ugu xirmo"),whatsapp:tr("Start a chat","Bilow sheeko"),email:tr("Compose an email","Qor email"),contact:tr("Share a vCard","La wadaag contact"),sms:tr("Send a message","Dir fariin"),number:tr("Payment or recharge code","Code lacag ama ku shubasho"),event:tr("Save an event","Kaydi dhacdo")} as Record<QRKind,string>)[id];
  useEffect(() => { document.documentElement.lang = language === "so" ? "so" : "en"; }, [language]);
  const stopCamera = () => { streamRef.current?.getTracks().forEach(t => t.stop()); streamRef.current = null; setCameraOn(false); };
  useEffect(() => {
    let timer: number | undefined;
    let alive = true;
    const Detector = (window as any).BarcodeDetector;
    if (cameraOn && videoRef.current) {
      if (!Detector) { setScanError(language === "so" ? "Browser-kan camera QR scan ma taageero. Isku day sawir." : "This browser does not support camera scanning. Try an image instead."); stopCamera(); return; }
      (async () => {
        try {
          const supported = await Detector.getSupportedFormats();
          const allowed = ["qr_code","ean_13","ean_8","upc_a","upc_e","code_128","code_39","code_93","itf","codabar","data_matrix","aztec","pdf417"];
          const detector = new Detector({ formats: supported.filter((f:string) => allowed.includes(f)) });
          if (!alive) return;
          timer = window.setInterval(async () => {
            const video = videoRef.current;
            if (!alive || !video || video.readyState < 2) return;
            try { const found = await detector.detect(video); if (found?.[0]?.rawValue) { setScanResult(found[0].rawValue); setScanFormat(found[0].format || "QR Code"); notifyEvent("QR scanned", found[0].rawValue.slice(0, 90)); if(scanVibration && navigator.vibrate) navigator.vibrate(90); if(scanBeep) { try { const ac = new AudioContext(); const osc = ac.createOscillator(); osc.connect(ac.destination); osc.frequency.value = 880; osc.start(); osc.stop(ac.currentTime + 0.09); } catch {} } stopCamera(); setActiveTab("scan"); } } catch { /* wait for next frame */ }
          }, 450);
        } catch { setScanError(language === "so" ? "Scanner-ka lama bilaabi karin." : "Could not initialize the scanner."); }
      })();
    }
    return () => { alive = false; if (timer) window.clearInterval(timer); };
  }, [cameraOn, language, scanVibration, scanBeep]);
  useEffect(() => { if (cameraOn && videoRef.current && streamRef.current) videoRef.current.srcObject = streamRef.current; }, [cameraOn]);
  useEffect(() => { const track = streamRef.current?.getVideoTracks()[0]; if (!track) return; const caps = track.getCapabilities?.() as any; if (caps?.torch) track.applyConstraints({advanced:[{torch:scanTorch} as any]}).catch(()=>{}); }, [scanTorch, cameraOn]);
  const startCamera = async () => {
    setScanError(""); setScanResult("");
    try { const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: cameraFacing }, width: { ideal: scanQuality === "high" ? 1920 : 1280 }, height: { ideal: scanQuality === "high" ? 1080 : 720 } }, audio: false }); streamRef.current = stream; setCameraOn(true); if (videoRef.current) { videoRef.current.srcObject = stream; await videoRef.current.play(); } }
    catch { setScanError(language === "so" ? "Camera lama furi karin. Hubi oggolaanshaha iyo HTTPS." : "Could not access the camera. Check permissions and HTTPS."); }
  };
  const scanImage = async (file?: File) => {
    if (!file) return; setScanError("");
    const Detector = (window as any).BarcodeDetector;
    if (!Detector || !("createImageBitmap" in window)) { setScanError(language === "so" ? "Sawir scan browser-kan kama shaqeeyo. Isku day Chrome cusub." : "Image scanning is unavailable in this browser. Try an up-to-date Chrome browser."); return; }
    try { const bitmap = await createImageBitmap(file); const supported = await Detector.getSupportedFormats(); const allowed = ["qr_code","ean_13","ean_8","upc_a","upc_e","code_128","code_39","code_93","itf","codabar","data_matrix","aztec","pdf417"]; const detector = new Detector({ formats: supported.filter((f:string) => allowed.includes(f)) }); const found = await detector.detect(bitmap); bitmap.close(); if (found?.[0]?.rawValue) { setScanResult(found[0].rawValue); setScanFormat(found[0].format || "QR Code"); notifyEvent("QR scanned", found[0].rawValue.slice(0, 90)); if(scanVibration && navigator.vibrate) navigator.vibrate(90); if(scanBeep) { try { const ac = new AudioContext(); const osc = ac.createOscillator(); osc.connect(ac.destination); osc.frequency.value = 880; osc.start(); osc.stop(ac.currentTime + 0.09); } catch {} } } else setScanError(language === "so" ? "QR code lagama helin sawirka." : "No QR code was found in this image."); }
    catch { setScanError(language === "so" ? "Sawirka lama akhrin karin." : "Could not read this image."); }
  };
  const parseResult = (value: string) => {
    if (!value) return null;
    if (/^https?:\/\//i.test(value)) return {type:tr("Website / URL","Website / URL"), rows:[[tr("Link","Link-ga"),value]] as [string,string][]};
    if (value.startsWith("WIFI:")) { const parts = Object.fromEntries([...value.matchAll(/(?:^|;)([TSPH]):((?:\\.|[^;])*)/g)].map(m=>[m[1],m[2].replace(/\\([\\;,:"])/g,"$1")])); return {type:"Wi-Fi",rows:[[tr("Network","Shabakadda"),parts.S||""],[tr("Security","Amniga"),parts.T||""],[tr("Password","Furaha sirta"),parts.P||""],[tr("Hidden network","Shabakad qarsoon"),parts.H||"false"]] as [string,string][]}; }
    if (value.startsWith("mailto:")) return {type:tr("Email","Email"),rows:[[tr("Email","Email"),value.slice(7)]] as [string,string][]};
    if (value.startsWith("SMSTO:")) return {type:"SMS",rows:[[tr("SMS details","Faahfaahinta SMS"),value.slice(6)]] as [string,string][]};
    if (value.startsWith("BEGIN:VCARD")) return {type:tr("Contact card","Kaarka xiriirka"),rows:[[tr("Contact details","Xogta xiriirka"),value]] as [string,string][]};
    if (value.startsWith("BEGIN:VEVENT")) return {type:tr("Event","Dhacdo"),rows:[[tr("Event details","Faahfaahinta dhacdada"),value]] as [string,string][]};
    if (/^\*.*#?$/.test(value)) return {type:tr("USSD / Number code","USSD / Code lambar"),rows:[[tr("USSD code","USSD code"),value],[tr("Notice","Ogeysiis"),tr("Review the code and confirm manually in your phone app.","Hubi code-ka, kadibna adigu ka xaqiiji telefoonkaaga.")]] as [string,string][]};
    return {type:tr("Text / Other","Qoraal / Kale"),rows:[[tr("Content","Nuxurka"),value]] as [string,string][]};
  };
  const shareApp = async () => { try { if (navigator.share) await navigator.share({title:"SCANIO",text:"Create. Scan. Share.",url:location.href}); else { await navigator.clipboard.writeText(location.href); notify("Link copied"); } } catch { /* user cancelled */ } };
  const chooseTab = (tab:string) => { setStudioOpen(false); setActiveTab(tab); if(tab === "create") setKind("url"); if(tab !== "scan") stopCamera(); window.scrollTo({top:0,behavior:"instant" as ScrollBehavior}); };
  const scrollToStudio = () => { setActiveTab("create"); setKind("url"); if(window.matchMedia("(max-width: 760px)").matches) setStudioOpen(true); else document.getElementById("studio")?.scrollIntoView({behavior:"smooth"}); };
  const openDialer = (value:string) => { window.location.href = `tel:${encodeURIComponent(value)}`; };

  return (
    <div className={`site-shell ${studioOpen ? "mobile-studio-open" : ""}`} data-theme={darkMode ? "dark" : "light"}>
      <div className="ambient ambient-a" /><div className="ambient ambient-b" />
      <div className={`mobile-app ${darkMode ? "mobile-dark" : ""}`}>
        <header className="mobile-topbar"><div className="mobile-brand"><img src="/scanio-icon.png" alt=""/><b>SCANIO</b></div><span className="mobile-secure"><ShieldCheck size={14}/>{words.privacy}</span><button className="notice-bell mobile-notice-bell" onClick={()=>setNotificationPanelOpen(true)} aria-label="Open notifications"><Bell size={18}/>{noticeHistory.length>0&&<i>{noticeHistory.length}</i>}</button></header>
        <main className="mobile-content">
          {activeTab === "home" && <section className="mobile-home"><div className="mobile-welcome"><span className="mobile-kicker">{tr("CREATE · SCAN · SHARE","SAMEE · SCAN GAREE · LA WADAAG")}</span><h1>{words.welcome}</h1><p>{words.intro}</p><div className="mobile-hero-actions"><button onClick={()=>chooseTab("create")}><QrCode size={18}/>{words.start}</button><button className="outline" onClick={()=>chooseTab("scan")}><ScanLine size={18}/>{words.scan}</button></div></div><h2>{words.quick}</h2><div className="mobile-action-grid"><button onClick={()=>chooseTab("scan")}><span><Camera/></span><b>{words.scanCamera}</b></button><button onClick={()=>chooseTab("scan")}><span><ImageIcon/></span><b>{words.scanImage}</b></button><button onClick={()=>chooseTab("create")}><span><QrCode/></span><b>{words.create}</b></button><button onClick={()=>chooseTab("settings")}><span><Settings/></span><b>{words.settings}</b></button></div><div className="mobile-info-card"><div><b>{tr("10 QR content types","10 nooc oo QR ah")}</b><p>{tr("Website, text, Wi-Fi, email, contact, SMS, WhatsApp, USSD and event.","Website, qoraal, Wi-Fi, email, contact, SMS, WhatsApp, USSD iyo event.")}</p></div><QrCode size={38}/></div><p className="mobile-footnote">{words.privacy}</p></section>}
          {activeTab === "scan" && <section className="mobile-page"><div className="mobile-page-heading"><span className="mobile-kicker">{tr("SCAN ANY QR","SCAN GAREE QR KASTA")}</span><h1>{words.scan}</h1><p>{language === "so" ? "Isticmaal camera ama sawir ku jira telefoonka." : "Use your camera or choose an image from your phone."}</p></div><div className="scan-choice"><button onClick={cameraOn ? stopCamera : startCamera}><Camera/>{cameraOn ? words.cameraStop : words.cameraStart}</button><button onClick={()=>imageScanRef.current?.click()}><ImageIcon/>{words.scanImage}</button><input ref={imageScanRef} type="file" accept="image/*" hidden onChange={e=>scanImage(e.target.files?.[0])}/></div><div className="camera-stage">{cameraOn ? <video ref={videoRef} autoPlay muted playsInline/> : <div><ScanLine size={58}/><b>{language === "so" ? "Camera-ga halkan ayuu ka muuqanayaa" : "Camera preview appears here"}</b></div>}</div>{scanError && <p className="scan-error">{scanError}</p>}{scanResult ? <div className="scan-result-card"><span className="mobile-kicker">{words.result}</span><h3>{parseResult(scanResult)?.type}</h3><div className="result-row"><b>{tr("Code format","Nooca code-ka")}</b><span>{scanFormat}</span></div>{parseResult(scanResult)?.rows.map(([k,v])=><div className="result-row" key={k}><b>{k}</b><span>{v}</span></div>)}<div className="scan-result-actions"><button onClick={()=>{navigator.clipboard?.writeText(scanResult);notify("Copied");}}><Copy size={16}/>{words.copy}</button>{/^https?:\/\//i.test(scanResult)&&<button onClick={()=>window.open(scanResult,"_blank","noopener,noreferrer")}><ExternalLink size={16}/>{words.open}</button>}{/^\*.*#?$/.test(scanResult)&&<button onClick={()=>openDialer(scanResult)}><Phone size={16}/>{language==="so"?"Fur Phone":"Open dialer"}</button>}</div></div> : <p className="scan-empty">{words.noResult}</p>}</section>}
          {activeTab === "create" && <section className="mobile-page mobile-create"><div className="mobile-page-heading"><span className="mobile-kicker">{tr("MAKE SOMETHING SHAREABLE","SAMEE WAX LA WADAAGI KARO")}</span><h1>{words.create}</h1><p>{words.choose}</p></div><div className="mobile-create-grid">{TYPES.map(({id,icon:Icon})=><button key={id} className={kind===id?"selected":""} onClick={()=>setKind(id)}><Icon/><b>{typeLabel(id)}</b></button>)}</div><div className="mobile-extra-types"><span><Barcode/> {tr("Product barcode generation supports 100+ linear and 2D formats.","Sameynta barcode-ka alaabta waxay taageertaa in ka badan 100 nooc oo 1D iyo 2D ah.")}</span><span><Info/> {tr("Choose a barcode format in Barcode Studio. Some formats require a specific value length.","Dooro nooca barcode-ka gudaha Barcode Studio. Noocyo qaar waxay u baahan yihiin dherer xog gaar ah.")}</span></div><button className="mobile-primary wide" onClick={()=>setStudioOpen(true)}>{language === "so" ? "Fur QR Studio" : "Open QR Studio"}<ArrowRight size={17}/></button><button className="mobile-primary wide barcode-open" onClick={()=>chooseTab("barcode")}><Barcode size={17}/>{language==="so"?"Samee Product Barcode":"Create product barcode"}<ArrowRight size={17}/></button></section>}
          {activeTab === "barcode" && <section className="mobile-page barcode-page"><div className="mobile-page-heading"><span className="mobile-kicker">{tr("PRODUCT & BUSINESS LABELS","ALAAB IYO GANACSI")}</span><h1>{language==="so"?"Barcode samee":"Barcode Studio"}</h1><p>{language==="so"?"Samee barcode alaab, kayd iyo xog ganacsi.":"Create product, inventory and business barcodes."}</p></div><button className="mobile-studio-back" onClick={()=>chooseTab("create")}>← {language==="so"?"Ku noqo Create":"Back to Create"}</button><div className="settings-group barcode-editor"><label className="field"><span className="field-label">{language==="so"?"Nooca barcode-ka":"Barcode format"}</span><select value={barcodeType} onChange={e=>setBarcodeType(e.target.value)}>{BARCODE_TYPES.map(t=><option key={t.id} value={t.id}>{t.label}</option>)}</select></label><label className="field"><span className="field-label">{language==="so"?"Qiimaha / lambarka":"Value / product number"}</span><input value={barcodeValue} onChange={e=>setBarcodeValue(e.target.value)} placeholder={tr("Enter barcode content","Geli xogta barcode-ka")}/></label><div className="barcode-preview"><canvas ref={barcodeCanvasRef}/></div>{barcodeError&&<p className="scan-error">{barcodeError}</p>}<button className="mobile-primary wide" onClick={()=>{const c=barcodeCanvasRef.current;if(!c)return;const a=document.createElement("a");a.href=c.toDataURL("image/png");a.download=`scanio-${barcodeType}.png`;a.click();notifyEvent("Barcode downloaded", `${barcodeType} barcode`);}} disabled={!barcodeValue.trim()||!!barcodeError}><Download size={17}/>{language==="so"?"Soo dejiso PNG":"Download PNG"}</button><p className="settings-note">{language==="so"?"EAN/UPC waxay u baahan yihiin tiro sax ah oo dhererkeedu ku habboon yahay. ISBN iyo GS1 waxay u baahan karaan xog sax ah.":"EAN/UPC formats require valid numeric lengths. ISBN and GS1 formats may require correctly formatted data."}</p></div></section>}
          {activeTab === "settings" && <section className="mobile-page settings-page">
            <div className="mobile-page-heading"><span className="mobile-kicker">PERSONALIZE YOUR APP</span><h1>{words.settingsTitle}</h1><p>{language==="so"?"Habee SCANIO sida aad jeceshahay.":"Make SCANIO work the way you like."}</p></div>
            <div className="settings-group"><h3>{words.theme}</h3><div className="setting-line"><span><Sun/> {words.light} / <Moon/> {words.dark}</span><button className="setting-toggle" onClick={()=>setDarkMode(!darkMode)}>{darkMode?words.dark:words.light}</button></div><h3>{words.languageLabel}</h3><div className="setting-line"><span><Languages/> {words.languageLabel}</span><div className="language-buttons"><button className={language==="en"?"active":""} onClick={()=>setLanguage("en")}>English</button><button className={language==="so"?"active":""} onClick={()=>setLanguage("so")}>Soomaali</button></div></div></div>
            <div className="settings-group"><div className="settings-card-title"><span className="settings-icon"><ScanLine/></span><div><h3>{words.scanControls}</h3><p>{language==="so"?"Xakamee habka camera iyo natiijada scan-ka.":"Configure camera and scan behavior."}</p></div></div>
              <div className="setting-line"><span>{language==="so"?"Gariir marka la scan gareeyo":"Vibrate on scan"}</span><button className={`switch ${scanVibration?"on":""}`} aria-pressed={scanVibration} onClick={()=>setScanVibration(!scanVibration)}><i/></button></div>
              <div className="setting-line"><span>{language==="so"?"Codka scan-ka":"Scan sound"}</span><button className={`switch ${scanBeep?"on":""}`} aria-pressed={scanBeep} onClick={()=>setScanBeep(!scanBeep)}><i/></button></div>
              <div className="setting-line"><span>{language==="so"?"Tooshka camera":"Camera torch"}</span><button className={`switch ${scanTorch?"on":""}`} aria-pressed={scanTorch} onClick={()=>setScanTorch(!scanTorch)}><i/></button></div>
              <div className="setting-line"><span>{language==="so"?"Tayada camera":"Camera quality"}</span><select className="compact-select" value={scanQuality} onChange={e=>setScanQuality(e.target.value)}><option value="standard">{tr("Standard","Heer caadi ah")}</option><option value="high">{tr("High","Heer sare")}</option></select></div>
              <div className="setting-line"><span>{language==="so"?"Camera":"Camera"}</span><select className="compact-select" value={cameraFacing} onChange={e=>setCameraFacing(e.target.value as "environment"|"user")}><option value="environment">{language==="so"?"Dhabarka":"Back"}</option><option value="user">{language==="so"?"Hore":"Front"}</option></select></div>
              <p className="settings-note">{language==="so"?"Fiiro: tooshka, gariirka iyo codka waxay shaqayn karaan oo keliya marka browser-ka iyo qalabku taageeraan.":"Note: torch, vibration and sound depend on browser and device support."}</p>
            </div>
            <div className="settings-group"><div className="settings-card-title"><span className="settings-icon"><QrCode/></span><div><h3>{words.supported}</h3><p>{language==="so"?"Noocyada akhriska iyo samaynta ee la heli karo.":"Formats available for reading and creation."}</p></div></div><h4 className="supported-subtitle">{tr("QR content types","Noocyada nuxurka QR")}</h4><div className="supported-grid">{TYPES.map(({id})=><span key={id}><CheckCircle2 size={13}/>{typeLabel(id)}</span>)}</div><details className="supported-details"><summary>{BARCODE_TYPES.length} {tr("barcode symbologies supported","nooc oo barcode ah oo la taageero")}</summary><div className="supported-grid">{BARCODE_TYPES.map(t=><span key={t.id}><CheckCircle2 size={13}/>{t.label}</span>)}</div></details><p className="settings-note">{language==="so"?"Fiiro: akhriska barcode-ku wuxuu ku xiran yahay taageerada browser-ka.":"Scanning support depends on the browser BarcodeDetector API."}</p></div>
            <div className="settings-group"><h3>{words.scanTips}</h3><p>{words.scanHelp}</p><h3>{words.createTips}</h3><p>{words.createHelp}</p></div>
            <div className="settings-group settings-links"><button onClick={shareApp}><Share2/>{words.share}</button><button onClick={()=>setAboutOpen(true)}><Info/>{words.about}<ArrowRight className="settings-chevron"/></button><button onClick={()=>setAdvancedSettingsOpen(!advancedSettingsOpen)}><SlidersHorizontal/>{words.advanced}<ArrowRight className="settings-chevron"/></button>{advancedSettingsOpen&&<div className="advanced-settings-content"><h3>{language==="so"?"Doorashooyin dheeraad ah":"Additional preferences"}</h3><div className="setting-line"><span>{language==="so"?"Xogta ku hay qalabka":"Keep data on this device"}</span><span className="setting-status">ON</span></div><p>{language==="so"?"Xogta QR-ka waxaa lagu farsameeyaa qalabkaaga.":"QR data is processed locally in your browser."}</p></div>}<a href="mailto:info.mowiilow@gmail.com"><CircleHelp/>{words.help}<ArrowRight className="settings-chevron"/></a></div>
            <div className="settings-group app-version-card"><div className="version-brand"><img src="/scanio-icon.png" alt="SCANIO"/><div><b>SCANIO</b><small>{tr("Create. Customize. Share.","Samee. Habee. La wadaag.")}</small></div></div><div className="version-row"><span>{tr("App Version","Nooca App-ka")}</span><b>v1.1.0</b></div><div className="version-row"><span>{tr("Build","Dhismaha")}</span><b>{tr("Production PWA","PWA diyaar u ah isticmaalka")}</b></div><div className="version-row"><span>{tr("Platform","Madasha")}</span><b>{tr("Web + Installed App","Web + App la rakibay")}</b></div><div className="version-row"><span>{tr("Developer","Sameeyaha")}</span><b>Mohamed Ahmed Isack</b></div><small className="version-copyright">© {new Date().getFullYear()} SCANIO. All rights reserved.</small></div>
          </section>}
          {notificationPanelOpen && <div className="notice-overlay" role="dialog" aria-modal="true" aria-label="Notification settings" onClick={()=>setNotificationPanelOpen(false)}><section className="notice-sheet" onClick={e=>e.stopPropagation()}><button className="about-close" onClick={()=>setNotificationPanelOpen(false)} aria-label="Close"><X/></button><div className="notice-title"><Bell/><div><h2>{language==="so"?"Ogeysiisyada":"Notifications"}</h2><p>{language==="so"?"Maamul ogeysiisyada iyo codka SCANIO.":"Manage SCANIO activity alerts and sound."}</p></div></div><div className="notice-setting"><span><b>{language==="so"?"Ogeysiisyada app-ka":"In-app notifications"}</b><small>{language==="so"?"Scan, sameyn iyo download":"Scan, create and download events"}</small></span><button className={`switch ${notificationsEnabled?"on":""}`} aria-pressed={notificationsEnabled} onClick={toggleNotifications}><i/></button></div><div className="notice-setting"><span><b>{language==="so"?"Codka ogeysiiska":"Notification sound"}</b><small>{language==="so"?"Raacaya codka media-ga qalabka":"Uses your device media volume"}</small></span><button className={`switch ${notificationSoundEnabled?"on":""}`} aria-pressed={notificationSoundEnabled} onClick={toggleNotificationSound}><i/></button></div><p className="notice-footnote">{language==="so"?"Ogeysiisyada browser-ka waxay u baahan karaan oggolaansho. Codka app-ku wuxuu raacaa media volume-ka; Silent Mode iyo Do Not Disturb waxaa maamula qalabka, browser-kuna ma dammaanad qaadi karo xakamayntooda dhammaan telefoonada.":"Browser notifications may require permission. The in-app tone follows media volume; Silent Mode and Do Not Disturb are controlled by your device, and browsers cannot guarantee identical behavior on every phone."}</p><div className="notice-history-head"><b>{language==="so"?"Ogeysiisyadii u dambeeyay":"Recent activity"}</b><button onClick={()=>setNoticeHistory([])} disabled={!noticeHistory.length}><Trash2 size={14}/> {language==="so"?"Nadiifi":"Clear"}</button></div><div className="notice-history">{noticeHistory.length===0?<p className="notice-empty">{language==="so"?"Weli ogeysiis ma jiro.":"No notifications yet."}</p>:noticeHistory.map(item=><article className="notice-item" key={item.id}><div><b>{item.title}</b>{item.detail&&<p>{item.detail}</p>}</div><time>{item.time}</time><button aria-label="Dismiss notification" onClick={()=>setNoticeHistory(old=>old.filter(x=>x.id!==item.id))}><X size={15}/></button></article>)}</div></section></div>}
          {aboutOpen && <div className="about-overlay" role="dialog" aria-modal="true" aria-label="About SCANIO"><section className="about-sheet"><button className="about-close" onClick={()=>setAboutOpen(false)} aria-label="Close"><X/></button><div className="about-hero"><img src="/scanio-icon.png" alt="SCANIO"/><span className="mobile-kicker">{tr("CREATE · CUSTOMIZE · SHARE","SAMEE · HABEE · LA WADAAG")}</span><h2>{tr("About SCANIO","Ku saabsan SCANIO")}</h2><p>{language==="so"?"SCANIO waa qalab kuu oggolaanaya inaad samayso, akhrido, habayso, lana wadaagto QR codes iyo barcode.":"SCANIO is a privacy-minded tool to create, scan, customize and share QR codes and supported barcodes."}</p></div><div className="about-feature-grid"><article><QrCode/><b>{language==="so"?"Samee":"Create"}</b><span>{language==="so"?"QR noocyo badan":"QR formats for sharing"}</span></article><article><ScanLine/><b>{language==="so"?"Scan garee":"Scan"}</b><span>{language==="so"?"Camera iyo sawir":"Camera and image scanning"}</span></article><article><ShieldCheck/><b>{language==="so"?"Asturnaan":"Privacy"}</b><span>{language==="so"?"Xogta qalabkaaga":"Local browser processing"}</span></article></div><div className="developer-card"><div className="developer-heading"><img className="developer-avatar-img" src="/developer-profile.webp" alt="Mohamed Ahmed Isack" /><div><small>{tr("ABOUT THE DEVELOPER","KU SAABSAN SAMEEYAHA")}</small><h3>Mohamed Ahmed Isack</h3><p>{tr("Full-stack Developer","Full-stack Developer")}</p></div></div><div className="developer-links"><a href="mailto:info.mowiilow@gmail.com"><Mail/>info.mowiilow@gmail.com</a><a href="https://github.com/mowiilow" target="_blank" rel="noreferrer"><Github/>GitHub · mowiilow</a><a href="https://mowiilow.netlify.app" target="_blank" rel="noreferrer"><Globe2/>Personal website</a><a href="https://wa.me/252611393244" target="_blank" rel="noreferrer"><MessageCircle/>WhatsApp · 611393244</a><a href="https://instagram.com/mowiilow" target="_blank" rel="noreferrer"><Instagram/>Instagram</a><span className="developer-social-item"><Facebook/>Facebook</span><a href="https://www.tiktok.com/@mowiilow" target="_blank" rel="noreferrer"><Music2/>TikTok</a></div></div><div className="about-bottom"><span>SCANIO · v1.1.0</span><span>© {new Date().getFullYear()} SCANIO</span></div></section></div>}
        </main>
        <nav className="bottom-nav"><button className={activeTab==="home"?"active":""} onClick={()=>chooseTab("home")}><Home/><span>{words.home}</span></button><button className={activeTab==="scan"?"active":""} onClick={()=>chooseTab("scan")}><ScanLine/><span>{words.scan}</span></button><button className={`nav-create ${(activeTab==="create"||activeTab==="barcode")?"active":""}`} onClick={()=>chooseTab("create")}><span><QrCode/></span><small>{words.create}</small></button><button className={activeTab==="settings"?"active":""} onClick={()=>chooseTab("settings")}><Settings/><span>{words.settings}</span></button></nav>
      </div>
      <header className="header">
        <a className="brand" href="#" aria-label="Scanio home">
          <img src="/scanio-icon.png" alt="SCANIO" />
          <span>scan<span>io</span></span>
        </a>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#studio" onClick={() => setMenuOpen(false)}>QR Studio</a>
          <a href="#barcode-studio" onClick={() => setMenuOpen(false)}>Barcodes</a>
          <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
          <a href="#privacy" onClick={() => setMenuOpen(false)}>Privacy</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
        <button className="notice-bell desktop-notice-bell" onClick={()=>setNotificationPanelOpen(true)} aria-label="Open notifications"><Bell size={18}/>{noticeHistory.length>0&&<i>{noticeHistory.length}</i>}</button>
        <button className="header-cta" onClick={scrollToStudio}>Create QR <ArrowUpRight size={16} /></button>
        <button className="mobile-menu" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
            <div className="eyebrow"><span className="eyebrow-dot" /> THE QR TOOL FOR EVERYONE</div>
            <h1>Make sharing<br /><span>feel effortless.</span></h1>
            <p className="hero-lead">Beautiful QR codes for links, Wi-Fi, contact cards and more. Create in seconds, customize your style, and share anywhere.</p>
            <div className="hero-actions">
              <button className="btn-primary" onClick={scrollToStudio}>Create your QR <ArrowRight size={18} /></button>
              <a className="btn-quiet" href="#features"><span className="play-mark">↘</span> Explore features</a>
            </div>
            <div className="hero-proof">
              <span><ShieldCheck size={16} /> Private by design</span>
              <span><Zap size={16} /> Instant preview</span>
              <span><CheckCircle2 size={16} /> Free to use</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="visual-ring ring-one" /><div className="visual-ring ring-two" />
            <div className="visual-orb orb-blue" /><div className="visual-orb orb-violet" />
            <div className="hero-card">
              <div className="hero-card-top"><span className="card-live"><i /> LIVE GENERATOR</span><span className="card-dots">•••</span></div>
              <div className="hero-qr-wrap"><img src="/scanio-icon.png" alt="SCANIO QR inspired mark" /></div>
              <div className="hero-card-bottom"><div><b>Ready to share</b><small>Your next scan starts here.</small></div><span className="card-arrow"><ArrowUpRight size={18} /></span></div>
            </div>
            <div className="float-note note-top"><span className="note-icon"><QrCode size={17} /></span><div><b>One scan away</b><small>Simple. Fast. Yours.</small></div></div>
            <div className="float-note note-bottom"><span className="note-check"><Check size={17} /></span><div><b>100% in your browser</b><small>No account required</small></div></div>
            <div className="sparkle sparkle-one">✦</div><div className="sparkle sparkle-two">✧</div>
          </div>
          <div className="hero-bottom-line"><span>SCAN</span><i /><span>CREATE</span><i /><span>SHARE</span></div>
        </section>

        <section className="studio-section" id="studio"><button className="mobile-studio-back" onClick={() => { setStudioOpen(false); setActiveTab("create"); window.scrollTo({top:0,behavior:"instant" as ScrollBehavior}); }}>← {language === "so" ? "Ku noqo Create" : "Back to Create"}</button>
          <div className="section-intro">
            <div><div className="eyebrow dark-eyebrow">{tr("01 — YOUR CREATIVE SPACE","01 — GOOBTAADA HAL-ABUURKA")}</div><h2>{tr("The QR ","QR ")}<span>{tr("Studio.","Studio-ga.")}</span></h2><p>{tr("Everything you need to make a QR code that looks good and works everywhere.","Wax kasta oo aad ugu baahan tahay samaynta QR code qurux badan oo meel kasta shaqeeya.")}</p></div>
            <button className="reset-button" onClick={reset}><RotateCcw size={15} /> {tr("Reset studio","Dib u bilow")}</button>
          </div>

          <div className="studio-layout">
            <div className="editor-card">
              <div className="editor-head"><div className="editor-title"><span className="number-bubble">1</span><div><b>{tr("Choose a QR type","Dooro nooca QR")}</b><small>{tr("What do you want to share?","Maxaad rabtaa inaad la wadaagto?")}</small></div></div><span className="step-label">{tr("CONTENT","NUXURKA")}</span></div>
              <div className="type-grid">
                {TYPES.map(({ id, icon: Icon }) => (
                  <button key={id} className={`type-option ${kind === id ? "active" : ""}`} onClick={() => { setKind(id); setError(""); }}>
                    <span className="type-icon"><Icon size={19} /></span><span className="type-copy"><b>{typeLabel(id)}</b><small>{typeDescription(id)}</small></span>{kind === id && <Check className="type-selected" size={15} />}
                  </button>
                ))}
              </div>

              <div className="editor-divider" />
              <div className="editor-head"><div className="editor-title"><span className="number-bubble">2</span><div><b>{tr("Add your information","Geli xogtaada")}</b><small>{tr("Type freely — your text stays in focus.","Qor xogtaada; qoraalkaagu wuu kuu furnaanayaa.")}</small></div></div><span className="step-label">{tr("YOUR DATA","XOGTAADA")}</span></div>
              <div className="input-area">
                {kind === "url" && <Field label={tr("Website address","Cinwaanka website-ka")} hint={tr("Paste a full link or enter a domain name.","Ku dheji link buuxa ama geli domain-ka.")}><div className="input-with-icon"><Link2 size={17} /><input value={url} onChange={e => setUrl(e.target.value)} placeholder={tr("https://yourwebsite.com","https://website-kaaga.com")} inputMode="url" /></div></Field>}
                {kind === "text" && <Field label={tr("Your text or message","Qoraalkaaga ama fariintaada")} hint={`${text.length} ${tr("characters","xaraf")} · ${tr("Your text stays editable.","Qoraalkaaga waad sii beddeli kartaa.")}`}><textarea className="message-input" rows={5} value={text} onChange={e => setText(e.target.value)} placeholder={tr("Write or paste your message here...","Halkan ku qor ama ku dheji fariintaada...")} /></Field>}
                {kind === "wifi" && <><Field label={tr("Wi-Fi network name","Magaca shabakadda Wi-Fi")}><input value={wifiName} onChange={e => setWifiName(e.target.value)} placeholder={tr("e.g. Home Wi-Fi","Tusaale: Wi-Fi guriga")} /></Field><Field label={tr("Wi-Fi password","Furaha Wi-Fi")}><input value={wifiPass} onChange={e => setWifiPass(e.target.value)} placeholder={tr("Enter network password","Geli password-ka Wi-Fi")} type="password" /></Field><div className="two-fields"><Field label={tr("Security","Amniga")}><select value={wifiSecurity} onChange={e => setWifiSecurity(e.target.value)}><option value="WPA">WPA / WPA2 / WPA3</option><option value="WEP">WEP</option><option value="nopass">No password</option></select></Field><label className="toggle-field"><span>{tr("Hidden network","Shabakad qarsoon")}</span><input type="checkbox" checked={hiddenNetwork} onChange={e => setHiddenNetwork(e.target.checked)} /><i /></label></div></>}
                {kind === "whatsapp" && <Field label={tr("WhatsApp phone number","Lambarka WhatsApp")} hint={tr("Include your country code, without spaces. Example: 252611234567","Ku dar country code-ka, adigoon meel bannaan gelin. Tusaale: 252611234567")}><div className="input-with-icon"><MessageCircle size={17} /><input value={whatsApp} onChange={e => setWhatsApp(e.target.value)} placeholder="2526XXXXXXXX" inputMode="tel" /></div></Field>}
                {kind === "email" && <><Field label={tr("Email address","Cinwaanka email-ka")}><input value={email} onChange={e => setEmail(e.target.value)} placeholder="name@example.com" type="email" /></Field><Field label={tr("Subject (optional)","Mawduuca (ikhtiyaari)")}><input value={emailSubject} onChange={e => setEmailSubject(e.target.value)} placeholder={tr("Hello!","Salaan!")} /></Field><Field label={tr("Message (optional)","Fariinta (ikhtiyaari)")}><textarea value={emailBody} onChange={e => setEmailBody(e.target.value)} rows={3} placeholder={tr("Write a short message...","Qor fariin kooban...")} /></Field></>}
                {kind === "contact" && <><Field label={tr("Full name","Magaca oo buuxa")}><input value={fullName} onChange={e => setFullName(e.target.value)} placeholder={tr("Your full name","Magacaaga oo buuxa")} /></Field><Field label={tr("Phone number","Lambarka telefoonka")}><input value={contactPhone} onChange={e => setContactPhone(e.target.value)} placeholder="+252..." inputMode="tel" /></Field><Field label={tr("Email address","Cinwaanka email-ka")}><input value={contactEmail} onChange={e => setContactEmail(e.target.value)} placeholder="name@example.com" type="email" /></Field></>}
                {kind === "number" && <><Field label={tr("USSD prefix","Bilowga USSD")}><input value={ussdPrefix} onChange={e => setUssdPrefix(e.target.value)} placeholder="*712*" /></Field><Field label={tr("Phone / account number","Lambarka telefoonka / account-ka")}><input value={ussdNumber} onChange={e => setUssdNumber(e.target.value)} placeholder="611393244" inputMode="numeric" /></Field><Field label={tr("Amount (optional)","Lacagta (ikhtiyaari)")}><input value={ussdAmount} onChange={e => setUssdAmount(e.target.value)} placeholder={tr("Leave empty to enter amount later","Ka tag haddii aad lacagta dambe gelinayso")} inputMode="decimal" /></Field><small className="field-hint">{ussdAmount.trim() ? tr("Amount is included; the code ends with #.","Lacagta waa lagu daray; code-ku wuxuu ku dhammaanayaa #.") : tr("Amount is optional. Without it, the code ends with * so the user can enter the amount in the dialer, then press #.","Lacagtu waa ikhtiyaari. Haddii laga tago, code-ku wuxuu ku dhammaanayaa * si qofku dialer-ka lacagta ugu buuxiyo kadibna # u riixo.")} {tr("Scanning does not send money; review and confirm with your operator or bank.","Scan-ku lacag ma dirayo; hubi xogta kadibna adigu ka xaqiiji shirkaddaada ama bangigaaga.")}</small></>}
                {kind === "event" && <><Field label={tr("Event name","Magaca dhacdada")}><input value={eventTitle} onChange={e => setEventTitle(e.target.value)} placeholder={tr("Meeting / Event","Kulan / Dhacdo")} /></Field><Field label={tr("Date and time","Taariikhda iyo waqtiga")}><input type="datetime-local" value={eventDate} onChange={e => setEventDate(e.target.value)} /></Field><Field label={tr("Location","Goobta")}><input value={eventLocation} onChange={e => setEventLocation(e.target.value)} placeholder={tr("Event location","Goobta dhacdada")} /></Field></>}
                {kind === "sms" && <><Field label={tr("Phone number","Lambarka telefoonka")}><input value={smsNumber} onChange={e => setSmsNumber(e.target.value)} placeholder="+252..." inputMode="tel" /></Field><Field label={tr("SMS message","Fariinta SMS")}><textarea value={smsMessage} onChange={e => setSmsMessage(e.target.value)} rows={3} placeholder={tr("Type your SMS...","Qor fariinta SMS...")} /></Field></>}
              </div>

              <div className="editor-divider" />
              <div className="editor-head"><div className="editor-title"><span className="number-bubble">3</span><div><b>{tr("Make it yours","Adigu habee")}</b><small>{tr("Personalize the look of your QR code.","U samee QR code-ka muuqaalka aad jeceshahay.")}</small></div></div><span className="step-label">{tr("DESIGN","NAQSHADDA")}</span></div>
              <div className="color-row">
                <Field label={tr("QR color","Midabka QR")}><div className="color-control"><input aria-label={tr("QR color","Midabka QR")} type="color" value={foreground} onChange={e => setForeground(e.target.value)} /><code>{foreground.toUpperCase()}</code></div></Field>
                <Field label={tr("Background","Midabka gadaasha")}><div className="color-control"><input aria-label="Background color" type="color" value={background} onChange={e => setBackground(e.target.value)} /><code>{background.toUpperCase()}</code></div></Field>
              </div>
              <div className="advanced-toggle" onClick={() => setAdvancedOpen(!advancedOpen)} role="button" tabIndex={0} onKeyDown={e => e.key === "Enter" && setAdvancedOpen(!advancedOpen)}><span><SlidersHorizontal size={16} /> {tr("Advanced settings","Dejin horumarsan")}</span><ChevronDown className={advancedOpen ? "chevron-up" : ""} size={17} /></div>
              {advancedOpen && <div className="advanced-content">
                <Field label={`${tr("Image resolution","Xallinta sawirka")} · ${size}px`}><input className="range-input" type="range" min="256" max="1024" step="128" value={size} onChange={e => setSize(Number(e.target.value))} /></Field>
                <div className="two-fields"><Field label={tr("Error correction","Sixitaanka khaladka")}><select value={ecc} onChange={e => setEcc(e.target.value as ECC)}><option value="L">{tr("Low","Hoose")} · 7%</option><option value="M">{tr("Medium","Dhexdhexaad")} · 15%</option><option value="Q">{tr("Quartile","Rubuc")} · 25%</option><option value="H">{tr("High","Sare")} · 30%</option></select></Field><Field label={tr("Quiet zone","Meesha bannaan ee hareeraha")}><select value={margin} onChange={e => setMargin(Number(e.target.value))}><option value={1}>{tr("Compact","Kooban")}</option><option value={2}>{tr("Normal","Caadi")}</option><option value={3}>{tr("Comfortable","Raaxo leh")}</option><option value={4}>{tr("Extra","Dheeraad")}</option></select></Field></div>
                <Field label={tr("Center logo (optional)","Logo dhexda ah (ikhtiyaari)")} hint="Use a small square image. High error correction is enabled automatically."><div className="logo-upload"><input ref={fileRef} type="file" accept="image/png,image/jpeg,image/webp" onChange={e => { const file = e.target.files?.[0]; if (!file) return; if (file.size > 2 * 1024 * 1024) { setError("Please choose a logo smaller than 2 MB."); return; } const reader = new FileReader(); reader.onload = () => { setLogo(String(reader.result)); setLogoName(file.name); }; reader.readAsDataURL(file); }} hidden /><button type="button" onClick={() => fileRef.current?.click()}><Upload size={16} /> {logo ? tr("Change logo","Beddel logo") : tr("Upload logo","Soo geli logo")}</button>{logo && <span className="logo-file">{logoName}<button type="button" onClick={clearLogo} aria-label="Remove logo"><X size={14} /></button></span>}</div></Field>
              </div>}
              <div className="privacy-inline"><ShieldCheck size={17} /><span><b>{tr("Private by design.","Asturnaan ahaan loo naqshadeeyey.")}</b> {tr("Your information is processed on this device and is not uploaded to a SCANIO server.","Xogtaada waxaa lagu farsameeyaa qalabkan, loomana diro server-ka SCANIO.")}</span></div>
            </div>

            <aside className="preview-card" ref={previewRef}>
              <div className="preview-heading"><div><span className="preview-overline">{tr("YOUR RESULT","NATIIJADAADA")}</span><h3>{tr("Live preview","Muuqaalka tooska ah")}</h3></div><span className="live-pill"><i /> {tr("LIVE","TOOS")}</span></div>
              <div className="preview-canvas">
                {qrData ? <img src={qrData} alt="Generated QR code" className="generated-qr" /> : <div className="preview-empty"><span><QrCode size={34} /></span><b>{tr("Your QR appears here","QR-kaagu halkan ayuu ka muuqanayaa")}</b><small>{tr("Choose a type and enter your content.","Dooro nooc kadibna geli xogtaada.")}</small></div>}
              </div>
              {error && <p className="error-message">{error}</p>}
              <div className="preview-status"><span><i className={payload && qrData ? "status-dot ready" : "status-dot"} />{qrData ? tr("QR code ready","QR code waa diyaar") : tr("Waiting for content","Xog ayaa la sugayaa")}</span><span>{size} × {size}px</span></div>
              <div className="download-stack"><button className="download-button" onClick={downloadPng} disabled={!qrData}><Download size={18} /> {tr("Download PNG","Soo dejiso PNG")}</button><div className="secondary-actions"><button onClick={downloadSvg} disabled={!payload}><Code2 size={16} /> SVG</button><button onClick={shareQr} disabled={!qrData}><Share2 size={16} /> {tr("Share","La wadaag")}</button></div></div>
              <button className="copy-content" onClick={copyPayload} disabled={!payload}>{copied ? <Check size={16} /> : <Copy size={16} />}{copied ? tr("Copied to clipboard","Waa la koobiyeeyay") : tr("Copy encoded content","Koobiyee xogta QR")}</button>
              <div className="preview-tip"><Sparkles size={17} /><p><b>{tr("Quick tip","Talo kooban")}</b> {tr("Scan your QR with a phone camera before printing. Dark foreground and light background usually scan best.","Ku tijaabi QR-ka camera telefoon ka hor daabacaadda. Midab madow iyo gadaal cad ayaa si fiican loo akhriyaa.")}</p></div>
            </aside>
          </div>
        </section>

        <section className="barcode-desktop-section" id="barcode-studio"><div className="barcode-desktop-intro"><div className="eyebrow dark-eyebrow">{tr("02 — PRODUCT LABELS","02 — SUMADDA ALAABTA")}</div><h2>{tr("Barcode ","Barcode ")}<span>{tr("Studio.","Studio-ga.")}</span></h2><p>{tr("Generate product, inventory, shipping and 2D barcode formats in one clean workspace.","Ku samee barcode alaab, kayd, rarid iyo noocyada 2D hal meel oo habaysan.")}</p></div><div className="barcode-desktop-card"><div className="barcode-desktop-fields"><label className="field"><span className="field-label">{tr("Barcode format","Nooca barcode-ka")}</span><select value={barcodeType} onChange={e=>setBarcodeType(e.target.value)}>{BARCODE_TYPES.map(t=><option key={t.id} value={t.id}>{t.label}</option>)}</select></label><label className="field"><span className="field-label">{tr("Value / product number","Qiimaha / lambarka alaabta")}</span><input value={barcodeValue} onChange={e=>setBarcodeValue(e.target.value)} placeholder={tr("Enter barcode content","Geli xogta barcode-ka")}/></label></div><div className="barcode-desktop-preview"><canvas ref={desktopBarcodeCanvasRef}/>{barcodeError&&<p className="error-message">{barcodeError}</p>}</div><button className="download-button" onClick={()=>{const c=desktopBarcodeCanvasRef.current;if(!c||barcodeError)return;const a=document.createElement("a");a.href=c.toDataURL("image/png");a.download=`scanio-${barcodeType}.png`;a.click();notifyEvent("Barcode downloaded", `${barcodeType} barcode`);}} disabled={!barcodeValue.trim()||!!barcodeError}><Download size={18}/> {tr("Download barcode PNG","Soo dejiso barcode PNG")}</button><p className="barcode-desktop-note">{tr("100+ symbologies are available. EAN / UPC, ISBN and GS1 formats validate input according to their standards.","In ka badan 100 nooc ayaa jira. EAN / UPC, ISBN iyo GS1 waxay hubiyaan xogta waafaqsan shuruudahooda.")}</p></div></section>

        <section className="feature-section" id="features">
          <div className="feature-intro"><div className="eyebrow dark-eyebrow">02 — MADE TO DO MORE</div><h2>Small tool.<br /><span>Big possibilities.</span></h2><p>All the essentials, without accounts, clutter, or complicated setup.</p></div>
          <div className="feature-grid">
            <article className="feature-tile tile-dark"><span className="feature-icon"><QrCode /></span><h3>7 QR formats</h3><p>Websites, text, Wi-Fi, WhatsApp, email, contact cards and SMS.</p><span className="tile-index">01</span></article>
            <article className="feature-tile"><span className="feature-icon"><Palette /></span><h3>Your style, your colors</h3><p>Customize foreground, background, resolution and scan reliability.</p><span className="tile-index">02</span></article>
            <article className="feature-tile"><span className="feature-icon"><FileImage /></span><h3>Ready to download</h3><p>Export crisp PNG or scalable SVG files for screens and print.</p><span className="tile-index">03</span></article>
            <article className="feature-tile"><span className="feature-icon"><MonitorSmartphone /></span><h3>Works everywhere</h3><p>A responsive experience for phones, tablets, laptops and desktops.</p><span className="tile-index">04</span></article>
            <article className="feature-tile"><span className="feature-icon"><ShieldCheck /></span><h3>Privacy first</h3><p>No account, no database and no QR content sent to a server.</p><span className="tile-index">05</span></article>
            <article className="feature-tile"><span className="feature-icon"><Zap /></span><h3>Instant by design</h3><p>Your preview updates as you type. No waiting and no extra steps.</p><span className="tile-index">06</span></article>
          </div>
        </section>

        <section className="privacy-banner" id="privacy"><div className="privacy-badge"><ShieldCheck size={25} /></div><div><span className="eyebrow">YOUR DATA. YOUR DEVICE.</span><h2>Privacy isn't an add-on.</h2><p>SCANIO generates QR codes directly in your browser. It does not need an account, database, or backend. Anyone who scans a QR code can read its contents, so only encode information you are comfortable sharing.</p></div><div className="privacy-stamp"><span>LOCAL</span><b>100%</b><small>PROCESSING</small></div></section>
      </main>

      <footer className="footer" id="contact">
        <div className="footer-main"><div className="footer-brand-col"><a className="brand" href="#"><img src="/scanio-icon.png" alt="SCANIO" /><span>scan<span>io</span></span></a><p>Scan it. Create it. Share it.<br />A simpler way to connect the world.</p></div>
          <div className="footer-links"><b>Explore</b><a href="#studio">QR Studio</a><a href="#barcode-studio">Barcode Studio</a><a href="#features">Features</a><a href="#privacy">Privacy</a></div>
          <div className="footer-links"><b>Connect</b><a href="mailto:info.mowiilow@gmail.com"><Mail size={15} /> Email</a><a href="https://wa.me/252611393244" target="_blank" rel="noreferrer"><MessageCircle size={15} /> WhatsApp</a><a href="https://instagram.com/mowiilow" target="_blank" rel="noreferrer"><Instagram size={15} /> @mowiilow</a><a href="https://www.tiktok.com/@mowiilow" target="_blank" rel="noreferrer"><span className="social-tiktok">♪</span> TikTok · @mowiilow</a></div>
          <div className="footer-contact"><span>BUILT WITH PURPOSE</span><b>Have an idea?</b><a href="mailto:info.mowiilow@gmail.com">info.mowiilow@gmail.com <ArrowUpRight size={14} /></a><small>WhatsApp · +252 611 393 244</small></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} SCANIO. All rights reserved.</span><span>Designed to make sharing simple. <span className="heart">✦</span></span><span className="handle">@mowiilow</span></div>
      </footer>
      {toast && <div className="toast"><CheckCircle2 size={17} />{toast}</div>}
    </div>
  );
}

export default App;
