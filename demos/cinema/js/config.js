// كل حاجة بتتغير لكل عميل من هنا بس
const CONFIG = {
  movieName: "حكايتنا",
  hero: "أحمد",
  heroine: "حبيبتي",
  seat: "14",                              // رقم الكرسي هو كلمة السر
  seatHint: "يوم ما اتعرفنا (اليوم بس)",
  startDate: "2025-01-01",

  photos: ["images/1.svg", "images/2.svg", "images/3.svg", "images/4.svg", "images/5.svg", "images/6.svg"],

  scenes: [                                // مشاهد من ذكرياتكم
    { title: "أول لقاء", date: "2025-01-01", photo: "images/1.svg", line: "مكنتش أعرف إن اليوم ده هيغير كل حاجة." },
    { title: "أول ضحكة", date: "2025-02-14", photo: "images/2.svg", line: "ضحكتي من قلبك.. ومن ساعتها وأنا مدمنها." },
    { title: "يوم مش هيتنسي", date: "2025-06-10", photo: "images/3.svg", line: "اكتب هنا الذكرى." }
  ],

  script: "وحشتيني.\n\nلو حكايتنا فيلم، أنا عايزه يطول ومايخلصش.\nكل مشهد فيه إنتِ هو المشهد المفضل عندي.\n\nبحبك ❤️",

  awards: [
    { name: "أحلى ضحكة", why: "عشان بتغير يومي كله." },
    { name: "أطيب قلب", why: "عشان بتسامحي وبتحني." },
    { name: "أحسن ممثلة وهي زعلانة", why: "الأداء مقنع جدًا 😂" },
    { name: "بطلة حياتي", why: "من غير منافس." }
  ],

  songs: [{ title: "تتر الفيلم", file: "sounds/song1.mp3" }, { title: "أغنية المشهد الحلو", file: "sounds/song2.mp3" }],
  voices: [{ title: "تعليق البطل", file: "sounds/voice1.mp3" }, { title: "تعليق البطلة", file: "sounds/voice2.mp3" }],

  deleted: { password: "بحبك", hint: "الكلمة اللي مابتخلصش", text: "المشهد ده ماينفعش يشوفه غيرك.." },

  ending: { ask: "تقبلي تعملي معايا جزء تاني.. وتالت؟", yes: "أكيد ❤️", no: "لأ", after: "يتبع.. للأبد ❤️" }
};
