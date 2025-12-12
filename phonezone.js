const phones = [
    { name: "iPhone 16 Pro Max 256GB", price: 22500000, img: "https://i.imgur.com/Bj4oWqO.jpg" },
    { name: "Samsung Galaxy S24 Ultra", price: 18990000, img: "https://i.imgur.com/47xE0yM.jpg" },
    { name: "Xiaomi 14 Pro 512GB", price: 11500000, img: "https://i.imgur.com/xPz4vO1.jpg" },
    { name: "Redmi Note 13 Pro+", price: 6290000, img: "https://i.imgur.com/3L6kN6Y.jpg" },
    { name: "iPhone 15 Pro 128GB", price: 16800000, img: "https://i.imgur.com/FMBByKa.jpg" },
    { name: "Poco X6 Pro 12/512", price: 5890000, img: "https://i.imgur.com/bDr1kmp.jpg" },
    { name: "Samsung Galaxy A55", price: 6750000, img: "https://i.imgur.com/K1m7hCz.jpg" },
    { name: "Realme 12 Pro+", price: 7200000, img: "https://i.imgur.com/q9kKkL2.jpg" }
  ];
  
  let cart = JSON.parse(localStorage.getItem("phonezone_cart")) || [];
  
  const productList = document.getElementById("product-list");
  const aksiyaProducts = document.getElementById("aksiya-products");
  const cartCount = document.getElementById("cart-count");
  const cartItems = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");
  const cartEmpty = document.getElementById("cart-empty");
  
  function formatPrice(price) {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so‘m";
  }
  
  function renderPhones(container) {
    container.innerHTML = "";
    phones.forEach(p => {
      const div = document.createElement("div");
      div.className = "product-card";
      div.innerHTML = `
        <img src="${p.img}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p class="price">${formatPrice(p.price)}</p>
        <button class="add-btn">Savatga qo‘shish</button>
      `;
      div.querySelector(".add-btn").onclick = () => {
        cart.push(p);
        localStorage.setItem("phonezone_cart", JSON.stringify(cart));
        updateCart();
        alert(p.name + " savatga qo‘shildi!");
      };
      container.appendChild(div);
    });
  }
  
  function calculateDiscount() {
    if (cart.length >= 3) {
      const total = cart.reduce((s, i) => s + i.price, 0);
      const discount = Math.round(total * 0.20);
      return { has: true, amount: discount, final: total - discount };
    }
    return { has: false, amount: 0, final: 0 };
  }
  
  function updateCart() {
    cartCount.textContent = cart.length;
    cartItems.innerHTML = "";
    cartEmpty.style.display = cart.length ? "none" : "block";
  
    const discount = calculateDiscount();
    const total = cart.reduce((s, i) => s + i.price, 0);
  
    cart.forEach((item, i) => {
      const li = document.createElement("li");
      li.innerHTML = `${item.name} — ${formatPrice(item.price)} 
        <span style="color:red;cursor:pointer" onclick="removeItem(${i})">×</span>`;
      cartItems.appendChild(li);
    });
  
    if (discount.has) {
      cartTotal.innerHTML = `
        Jami (chegirmasiz): <s>${formatPrice(total)}</s><br>
        <strong style="color:#d32f2f;font-size:1.4rem;">20% CHEGIRMA → ${formatPrice(discount.final)}</strong><br>
        <small style="color:#d32f2f;">Siz ${formatPrice(discount.amount)} tejadingiz!</small>
      `;
    } else {
      cartTotal.textContent = `Jami: ${formatPrice(total)}`;
    }
  }
  
  function removeItem(i) {
    cart.splice(i, 1);
    localStorage.setItem("phonezone_cart", JSON.stringify(cart));
    updateCart();
  }
  
  // Aksiyaga kirish
  document.querySelectorAll(".banner-btn").forEach(btn => {
    btn.onclick = () => {
      document.getElementById("aksiya-section").style.display = "block";
      document.querySelector(".featured").style.display = "none";
      document.querySelector(".banner").style.display = "none";
      renderPhones(aksiyaProducts);
    };
  });
  
  function closeAksiya() {
    document.getElementById("aksiya-section").style.display = "none";
    document.querySelector(".featured").style.display = "block";
    document.querySelector(".banner").style.display = "block";
  }
  
  // Modal va tugmalar
  document.getElementById("cart-btn").onclick = e => { e.preventDefault(); document.getElementById("cart-modal").classList.remove("hidden"); };
  document.getElementById("close-cart").onclick = () => document.getElementById("cart-modal").classList.add("hidden");
  document.getElementById("close-cart-overlay").onclick = () => document.getElementById("cart-modal").classList.add("hidden");
  
  document.getElementById("clear-cart").onclick = () => {
    if(confirm("Savatcha tozalanadi!")) { localStorage.removeItem("phonezone_cart"); location.reload(); }
  };
  
  document.getElementById("checkout-btn").onclick = () => {
    if(cart.length === 0) return alert("Savatcha bo‘sh!");
    const discount = calculateDiscount();
    const total = cart.reduce((s, i) => s + i.price, 0);
    const final = discount.has ? discount.final : total;
  
    const list = cart.map(p => `• ${p.name} — ${formatPrice(p.price)}`).join("%0A");
    const text = encodeURIComponent(
      `Salom PhoneZone!\nBuyurtma beraman:\n${list}\n\n` +
      (discount.has ? `AKSIYA 20% chegirma!\nJami: ${formatPrice(final)} (tejaldi: ${formatPrice(discount.amount)})\n` : `Jami: ${formatPrice(final)}\n`) +
      `Ism va telefonimni yozaman...`
    );
    window.open(`https://t.me/phonezone_uz?text=${text}`, "_blank");
  };
  
  // Theme
  document.getElementById("theme-toggle").onclick = () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    document.documentElement.setAttribute("data-theme", isDark ? "light" : "dark");
    localStorage.setItem("phonezone_theme", isDark ? "light" : "dark");
  };
  
  // Chatbot elementlari
  const chatbotBtn = document.getElementById("chatbot-btn");
  const chatbotModal = document.getElementById("chatbot-modal");
  const closeChatbot = document.getElementById("close-chatbot");
  const closeChatbotOverlay = document.getElementById("close-chatbot-overlay");
  const chatInput = document.getElementById("chat-input");
  const sendChat = document.getElementById("send-chat");
  const chatMessages = document.getElementById("chat-messages");

  // Chatbotni ochish/yopish
  chatbotBtn.onclick = e => { 
    e.preventDefault(); 
    chatbotModal.classList.remove("hidden"); 
  };
  closeChatbot.onclick = () => chatbotModal.classList.add("hidden");
  closeChatbotOverlay.onclick = () => chatbotModal.classList.add("hidden");

  // Xabar yuborish
  sendChat.onclick = sendMessage;
  chatInput.onkeypress = e => { if (e.key === "Enter") sendMessage(); };

  // Yangi funksiyalar: Eng qimmat, eng arzon va o'rtacha telefonni topish
  function getMostExpensivePhone() {
    let maxPhone = phones[0];
    phones.forEach(p => {
      if (p.price > maxPhone.price) maxPhone = p;
    });
    return maxPhone;
  }

  function getCheapestPhone() {
    let minPhone = phones[0];
    phones.forEach(p => {
      if (p.price < minPhone.price) minPhone = p;
    });
    return minPhone;
  }

  function getAveragePhone() {
    const total = phones.reduce((sum, p) => sum + p.price, 0);
    const average = total / phones.length;
    let closest = phones[0];
    let minDiff = Math.abs(phones[0].price - average);
    phones.forEach(p => {
      const diff = Math.abs(p.price - average);
      if (diff < minDiff) {
        minDiff = diff;
        closest = p;
      }
    });
    return closest;
  }

  // Omillar (sabablarni) telefon turiga qarab qaytarish funksiyasi
  function getReasons(phoneName) {
    const reasons = {
      "iPhone 16 Pro Max 256GB": [
        "Eng yuqori performansi (A18 Pro chip) va kamera tizimi (48MP Ultra Wide).",
        "2 yil kafolat va premium dizayn – uzoq muddatli foydalanish uchun ideal.",
        "Ekran o'lchami 6.9 dyuym Super Retina XDR – video va o'yinlar uchun zo'r.",
        "Batareya muddati 29 soatgacha – kun bo'yi ishlatish mumkin."
      ],
      "Samsung Galaxy S24 Ultra": [
        "S Pen stylus bilan birga – yozish va chizish uchun qulay.",
        "200MP kamera – fotosuratlar yuqori sifatda.",
        "Ekran 6.8 dyuym Dynamic AMOLED – yorqin va tiniq.",
        "AI xususiyatlari (masalan, real-time tarjimasi) – kundalik hayotni osonlashtiradi."
      ],
      "Xiaomi 14 Pro 512GB": [
        "512GB saqlash joyi – ko'p fayllar va ilovalar uchun yetarli.",
        "Snapdragon 8 Gen 3 protsessori – tez va kuchli.",
        "50MP Leica kamera – professional fotosuratlar.",
        "Narxi va xususiyatlari nisbati yuqori – hamyonbob variant."
      ],
      "Redmi Note 13 Pro+": [
        "200MP kamera – byudjet segmentida eng yaxshi.",
        "120Hz AMOLED ekran – silliq interfeys.",
        "5000mAh batareya – uzoq ish vaqti.",
        "Arzon narx – yangi boshlovchilar uchun ideal."
      ],
      "iPhone 15 Pro 128GB": [
        "A17 Pro chip – o'yin va montaj uchun kuchli.",
        "Titanium korpus – engil va mustahkam.",
        "Action Button – tez harakatlar uchun.",
        "iOS ekosistemi – Apple qurilmalari bilan integratsiya."
      ],
      "Poco X6 Pro 12/512": [
        "12GB RAM va 512GB saqlash – multitasking uchun zo'r.",
        "Dimensity 8300-Ultra protsessori – o'yinlar uchun kuchli.",
        "120Hz AMOLED ekran – yaxshi ranglar.",
        "Eng arzon variantlaridan – qiymati yuqori."
      ],
      "Samsung Galaxy A55": [
        "IP67 suv va changdan himoya – kundalik foydalanish uchun ishonchli.",
        "50MP kamera – yaxshi fotosuratlar.",
        "Exynos 1480 protsessori – silliq ishlash.",
        "4 yil OS yangilanishlari – uzoq muddatli qo'llab-quvvatlash."
      ],
      "Realme 12 Pro+": [
        "200MP periskop kamera – zoom fotosuratlar uchun zo'r.",
        "Snapdragon 7s Gen 2 – yaxshi performansi.",
        "120Hz AMOLED ekran – silliq va yorqin.",
        "Tez zaryadka (67W) – batareyani tez to'ldirish."
      ]
    };
    return reasons[phoneName] || [
      "Yuqori performansi va sifati.",
      "Yaxshi kamera va ekran.",
      "Uzoq batareya muddati.",
      "Arzon narx va qiymati nisbati."
    ];
  }

  // sendMessage funksiyasini yangilash (oldini lokal tekshirish qo'shamiz)
  async function sendMessage() {
    const message = chatInput.value.trim().toLowerCase(); // Kichik harflarga o'tkazamiz
    if (!message) return;

    // Foydalanuvchi xabari
    addMessage(chatInput.value, "user-msg"); // Asl matnni saqlaymiz
    chatInput.value = "";

    let aiReply = "";

    // Lokal tekshirish: Savolga qarab telefon tavsiya
    if (message.includes("eng qimmat telefon") || message.includes("eng qimmat")) {
      const phone = getMostExpensivePhone();
      const reasons = getReasons(phone.name);
      aiReply = `Eng qimmat telefon: ${phone.name} – ${formatPrice(phone.price)}.\n\nUshbu telefonni olishga sabablar:\n- ${reasons.join("\n- ")}`;
    } else if (message.includes("eng arzon telefon") || message.includes("eng arzon")) {
      const phone = getCheapestPhone();
      const reasons = getReasons(phone.name);
      aiReply = `Eng arzon telefon: ${phone.name} – ${formatPrice(phone.price)}.\n\nUshbu telefonni olishga sabablar:\n- ${reasons.join("\n- ")}`;
    } else if (message.includes("hamyonbob") || message.includes("o'rtacha") || message.includes("affordable")) {
      const phone = getAveragePhone();
      const reasons = getReasons(phone.name);
      aiReply = `Hamyonbob (o'rtacha narxli) telefon: ${phone.name} – ${formatPrice(phone.price)}.\n\nUshbu telefonni olishga sabablar:\n- ${reasons.join("\n- ")}`;
    }

    // Agar lokal javob topilmasa, API ga o'tkazamiz
    if (!aiReply) {
      try {
        const apiKey = "SIZNING_GROK_API_KALITINGIZ"; // https://x.ai/api dan oling
        const response = await fetch("https://api.x.ai/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${apiKey}`
          },
          body: JSON.stringify({
            model: "grok-4",
            messages: [
              { role: "system", content: "Siz PhoneZone do'konining AI yordamchisisiz. Foydalanuvchilarga telefonlar haqida maslahat bering, savollarga javob bering. Uzbek tilida gaplashing." },
              { role: "user", content: message }
            ],
            max_tokens: 150
          })
        });

        const data = await response.json();
        aiReply = data.choices[0].message.content.trim();
      } catch (error) {
        aiReply = "Xatolik: AI bilan bog'lanib bo'lmadi. Internetni tekshiring.";
      }
    }

    addMessage(aiReply, "ai-msg");
  }

  function addMessage(text, className) {
    const p = document.createElement("p");
    p.textContent = text;
    p.className = className;
    chatMessages.appendChild(p);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  // Qidiruv elementlari
  const searchForm = document.getElementById("search-form");
  const searchInput = document.getElementById("search-input");
  const searchResults = document.getElementById("search-results");
  const originalProductList = document.getElementById("product-list");

  // Qidiruv funksiyasi
  searchForm.onsubmit = async e => {
    e.preventDefault();
    const query = searchInput.value.trim().toLowerCase();
    if (!query) return;

    let results = [];

    // Lokal filtr: Oddiy qidiruv (masalan, "iphone" deb yozsa, barcha iPhone larni topadi)
    results = phones.filter(p => p.name.toLowerCase().includes(query));

    // AI asosidagi murakkab qidiruv: Agar filtr bo'sh bo'lsa yoki maxsus iboralar bo'lsa, API chaqiramiz
    if (results.length === 0 || query.includes("eng ") || query.includes("yaxshi") || query.includes("tavsiya")) {
      const aiReply = await getAIRecommendation(query);
      if (aiReply) {
        // AI javobidan telefon nomlarini ajratib, mos telefonlarni topamiz
        results = phones.filter(p => aiReply.toLowerCase().includes(p.name.toLowerCase()));
      }
    }

    // Natijalarni ko'rsatish
    renderSearchResults(results);
    searchResults.style.display = results.length ? "grid" : "none";
    originalProductList.style.display = results.length ? "none" : "grid";
  };

  // AI tavsiya olish funksiyasi (oldingi chatbotdan olingan)
  async function getAIRecommendation(query) {
    try {
      const apiKey = "SIZNING_GROK_API_KALITINGIZ"; // https://x.ai/api dan oling
      const response = await fetch("https://api.x.ai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: "grok-4",
          messages: [
            { role: "system", content: "Siz PhoneZone do'konining AI qidiruvchisisiz. Foydalanuvchi savoliga mos telefonlarni tavsiya qiling. Faqat telefon nomlarini va qisqa izohni qaytaring. Uzbek tilida." },
            { role: "user", content: query }
          ],
          max_tokens: 100
        })
      });

      const data = await response.json();
      return data.choices[0].message.content.trim();
    } catch (error) {
      console.error("AI xatosi:", error);
      return null;
    }
  }

  // Natijalarni render qilish (renderPhones ga o'xshash)
  function renderSearchResults(results) {
    searchResults.innerHTML = "";
    if (results.length === 0) {
      searchResults.innerHTML = '<p class="text-center">Hech nima topilmadi. Boshqa so\'z bilan urinib ko\'ring!</p>';
      return;
    }
    results.forEach(p => {
      const div = document.createElement("div");
      div.className = "product-card";
      div.innerHTML = `
        <img src="${p.img}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p class="price">${formatPrice(p.price)}</p>
        <button class="add-btn">Savatga qo‘shish</button>
      `;
      div.querySelector(".add-btn").onclick = () => {
        cart.push(p);
        localStorage.setItem("phonezone_cart", JSON.stringify(cart));
        updateCart();
        alert(p.name + " savatga qo‘shildi!");
      };
      searchResults.appendChild(div);
    });
  }

  // Qidiruvni tozalash (masalan, input bo'sh bo'lsa, original ro'yxatni qaytarish)
  searchInput.oninput = () => {
    if (!searchInput.value.trim()) {
      searchResults.style.display = "none";
      originalProductList.style.display = "grid";
    }
  };

  // Ovozli boshqaruv
  const voiceSearchBtn = document.getElementById("voice-search-btn");
  let recognition;

  if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'uz-UZ'; // O'zbek tili (agar qo'llab-quvvatlasa, aks holda 'en-US' yoki 'ru-RU' ga o'zgartiring)

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript.trim().toLowerCase();
      searchInput.value = transcript;
      handleVoiceCommand(transcript); // Buyruqni tekshirish
      searchForm.dispatchEvent(new Event('submit')); // Avtomatik qidiruvni ishga tushirish
    };

    recognition.onend = () => {
      voiceSearchBtn.classList.remove('listening');
    };

    recognition.onerror = (event) => {
      alert('Xato: ' + event.error);
      voiceSearchBtn.classList.remove('listening');
    };
  } else {
    voiceSearchBtn.style.display = 'none'; // Agar API mavjud bo'lmasa, tugmani yashir
  }

  voiceSearchBtn.onclick = () => {
    if (recognition) {
      voiceSearchBtn.classList.add('listening');
      recognition.start();
    } else {
      alert('Brauzeringiz ovozli boshqaruvni qo\'llab-quvvatlamaydi. Chrome dan foydalaning.');
    }
  };

  // Ovozli buyruqlarni boshqarish (qo'shimcha