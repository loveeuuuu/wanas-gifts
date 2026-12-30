// كل حاجة بتتغير لكل عميل من هنا بس
const CONFIG = {
  herName: "حبيبتي",
  myName: "أحمد",
  passcode: "1234",                       // 4 أرقام
  passHint: "تاريخ يخصكم..",
  startDate: "2025-01-01",                // أول يوم مع بعض
  fonts: ["Lalezar", "Tajawal"],          // خط العناوين ، خط الكلام (Google Fonts)

  wallpapers: [                           // الخلفيات: لونين لكل واحدة
    ["#2b2350", "#c2547e"], ["#0f3d4c", "#e08a6d"], ["#41214f", "#e0668a"], ["#1d2b53", "#7a6fd0"]
  ],

  photos: ["images/1.svg", "images/2.svg", "images/3.svg", "images/4.svg", "images/5.svg", "images/6.svg", "images/7.svg", "images/8.svg"],

  messages: ["وحشتيني..", "حبيت أكتبلك كام سطر هنا عشان ترجعيلهم كل ما تحبي.\nوجودك فرق معايا في كل حاجة.", "بحبك ❤️"],
  voices: [{ from: "me", file: "sounds/voice1.mp3" }, { from: "her", file: "sounds/voice2.mp3" }],

  songs: [
    { title: "أغنيتنا", file: "sounds/song1.mp3" },
    { title: "بتفكرني بيكي", file: "sounds/song2.mp3" }
  ],

  memories: [
    { date: "2025-01-01", title: "أول يوم", text: "اليوم اللي بدأت فيه الحكاية.", photo: "images/1.svg" },
    { date: "2025-02-14", title: "أول خروجة", text: "فاكرة ضحكنا قد إيه؟", photo: "images/2.svg" },
    { date: "2025-06-10", title: "يوم مش هنساه", text: "اكتب هنا الذكرى.", photo: "images/3.svg" }
  ],

  reasons: ["عشان ضحكتك", "عشان بتسمعيني", "عشان قلبك أبيض", "عشان بتصدقي فيا", "عشان إنتِ.. إنتِ"],

  openWhen: [
    { icon: "😔", title: "تكوني زعلانة", text: "أنا جنبك، ومفيش زعل يطول بينا." },
    { icon: "🥺", title: "أوحشك", text: "ابعتيلي حالًا.. أنا كمان وحشتيني." },
    { icon: "😴", title: "مش عارفة تنامي", text: "غمضي عينك وافتكري أحلى يوم لينا." },
    { icon: "💪", title: "تكوني محتاجة دفعة", text: "إنتِ أقوى بكتير مما فاكرة." }
  ],

  secret: { password: "بحبك", hint: "الكلمة اللي بقولها كل يوم", text: "دي الرسالة اللي مخبيها ليكي.." },

  question: { ask: "بتحبيني؟", yes: "أيوه ❤️", no: "لأ", after: "كنت متأكد 😍" }
};
