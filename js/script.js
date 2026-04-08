document.addEventListener("DOMContentLoaded", () => {

  // ================= SLIDER =================
  const slides = document.querySelectorAll(".slider__image img");
  const dots = document.querySelectorAll(".slider__dots .dot");
  const next = document.getElementById("next");
  const prev = document.getElementById("prev");
  
  let index = 0;
  
  function updateSlider() {
    slides.forEach((img, i) => {
      img.classList.toggle("active", i === index);
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === index);
    });

    prev.disabled = index === 0;
    next.disabled = index === slides.length - 1;
  }
  
  next?.addEventListener("click", () => {
    if (index < slides.length - 1) {
      index++;
      updateSlider();
    }
  });
  
  prev?.addEventListener("click", () => {
    if (index > 0) {
      index--;
      updateSlider();
    }
  });

  updateSlider();

  // ================= FEATURES =================
  const featureCards = document.querySelectorAll(".feature-card");

  featureCards.forEach(card => {
    const btn = card.querySelector(".feature-card__button");
      
    btn?.addEventListener("click", () => {
      const isActive = card.classList.toggle("active");
      btn.textContent = isActive ? "Fechar" : "Abrir";
    });
  });

  // ================= AUDIO =================
  const audio = document.getElementById("audio");
  const playBtn = document.querySelector(".audio__play");
  const progress = document.querySelector(".audio__progress");
  const time = document.querySelector(".audio__time");
  const volumeRange = document.querySelector(".audio__volume-range");
  const muteBtn = document.querySelector(".audio__mute");

  let isPlaying = false;
  let isSeeking = false;

  if (audio) {
    audio.preload = "auto";
  }

  playBtn?.addEventListener("click", async () => {
    if (!audio) return;

    try {
      if (isPlaying) {
        audio.pause();
        playBtn.textContent = "▶";
      } else {
        await audio.play();
        playBtn.textContent = "⏸";
      }

      isPlaying = !isPlaying;
    } catch (err) {
      console.log("Erro ao tocar áudio:", err);
    }
  });

  audio?.addEventListener("timeupdate", () => {
    if (!audio.duration || isNaN(audio.duration)) return;

    if (Number(progress.max) != Math.floor(audio.duration)) {
      progress.max = Math.floor(audio.duration);
    }

    if (!isSeeking) {
      progress.value = audio.currentTime;
    }

    const minutes = Math.floor(audio.currentTime / 60)
      .toString()
      .padStart(2, "0");

    const seconds = Math.floor(audio.currentTime % 60)
      .toString()
      .padStart(2, "0");

    time.textContent = `${minutes}:${seconds}`;
  });

  progress?.addEventListener("pointerdown", () => {
    isSeeking = true;
  });

  progress?.addEventListener("input", () => {
    if (!audio.duration) return;
    audio.currentTime = Number(progress.value);
  });

  progress?.addEventListener("pointerup", () => {
    isSeeking = false;
  });

  progress?.addEventListener("pointerleave", () => {
    isSeeking = false;
  })

  audio?.addEventListener("ended", () => {
    isPlaying = false;
    playBtn.textContent = "▶";
    progress.value = 0;
  });

  volumeRange?.addEventListener("input", () => {
    const value = Number(volumeRange.value);
    audio.volume = value;

    if (value === 0) {
      muteBtn.innerHTML = "🔇";
    } else {
      muteBtn.innerHTML = "🔊";
    }
  });

  muteBtn?.addEventListener("click", () => {
    if (audio.volume > 0) {
      audio.volume = 0;
      volumeRange.value = 0;
      muteBtn.textContent = "🔇";
    } else {
      audio.volume = 1;
      volumeRange.value = 1;
      muteBtn.textContent = "🔊";
    }
  });

  // ================= ATIVIDADE DISCURSIVA =================
  const activityDisc = document.querySelectorAll(".activity-card")[0];

  const textarea = document.querySelector(".activity-textarea");
  const btnResponder = document.querySelector(".btn-responder");
  const btnAlterar = document.querySelector(".btn-alterar");
  const feedback = document.querySelector(".activity-feedback");
  const feedbackTitle = document.querySelector(".feedback-title");
  const feedbackText = document.querySelector(".feedback-text");
  const feedbackClose = document.querySelector(".feedback-close");

  const respostaCorreta = "lorem";

  let answeredDisc = false;

  const savedDisc = JSON.parse(sessionStorage.getItem("activityDisc")) || {};

  if (savedDisc.text) textarea.value = savedDisc.text;

  if (savedDisc.answered) {
    answeredDisc = true;

    btnResponder.disabled = true;
    btnResponder.classList.remove("active");

    btnAlterar.disabled = false;
    btnAlterar.classList.add("active");
      
    textarea.disabled = true;

    showFeedbackDisc(savedDisc.correct);
  } else {
    toggleResponderDisc();
  }

  textarea.addEventListener("input", () => {
    toggleResponderDisc();
    saveStateDisc();
  });

  function toggleResponderDisc() {
    if (textarea.value.trim() !== "") {
      btnResponder.disabled = false;
      btnResponder.classList.add("active");
    } else {
      btnResponder.disabled = true;
      btnResponder.classList.remove("active");
    }
  }

  btnResponder.addEventListener("click", () => {
    const isCorrect = textarea.value.toLowerCase().includes(respostaCorreta);

    showFeedbackDisc(isCorrect);

    btnResponder.disabled = true;
    btnResponder.classList.remove("active");

    btnAlterar.disabled = false;
    btnAlterar.classList.add("active");

    textarea.disabled = true;
    answeredDisc = true;

    saveStateDisc(true, isCorrect);
  });

  btnAlterar.addEventListener("click", () => {
    textarea.disabled = false;

    btnAlterar.disabled = true;
    btnAlterar.classList.remove("active");

    toggleResponderDisc();

    feedback.classList.add("hidden");
    answeredDisc = false;

    saveStateDisc(false);
  });

  function showFeedbackDisc(correct) {
    feedback.classList.remove("hidden", "success", "error");

    if (correct) {
      feedback.classList.add("success");
      feedbackTitle.textContent = "É isso aí!";
      feedbackText.textContent = "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Pariatur commodi odio maiores accusamus aspernatur consequatur ipsam dignissimos magnam hic, velit est perferendis explicabo aperiam ratione veritatis labore."
    } else {
      feedback.classList.add("error");
      feedbackTitle.textContent = "Tente novamente!";
      feedbackText.textContent = "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Pariatur commodi odio maiores accusamus aspernatur consequatur ipsam dignissimos magnam hic, velit est perferendis explicabo aperiam ratione veritatis labore."
    }
  }

  feedbackClose.addEventListener("click", () => {
    feedback.classList.add("hidden");
  });

  function saveStateDisc(answered = false, correct = false) {
    sessionStorage.setItem("activityDisc", JSON.stringify({
      text: textarea.value,
      answered,
      correct
    }));
  }

  // ================= ATIVIDADE OBJETIVA =================
  const activityObj = document.querySelectorAll(".activity-card")[1];

  const options = activityObj.querySelectorAll(".option");
  const btnResponderObj = activityObj.querySelector(".btn-responder");
  const btnAlterarObj = activityObj.querySelector(".btn-alterar");
  const feedbackObj = activityObj.querySelector(".activity-feedback");
  const feedbackTitleObj = activityObj.querySelector(".feedback-title-obj");
  const feedbackTextObj = activityObj.querySelector(".feedback-text-obj");
  const feedbackCloseObj = activityObj.querySelector(".feedback-close-obj");

  let selected = null;
  let answered = false;

  const respostaCorretaObj = "B";

  const savedObj = JSON.parse(sessionStorage.getItem("activityObj")) || {};

  if (savedObj.selected) {
    selected = savedObj.selected;

    options.forEach(opt => {
      if (opt.dataset.value === selected) {
        opt.classList.add("active");
      }
    });
  }

  if (savedObj.answered) {
    answered = true;

    btnResponderObj.disabled = true;
    btnAlterarObj.disabled = false;
    btnAlterarObj.classList.add("active");

    showFeedbackObj(savedObj.correct);
  } else {
    toggleBtnObj();
  }

  options.forEach(opt => {
    opt.addEventListener("click", () => {
      if (answered) return;

      options.forEach(o => o.classList.remove("active"));
      opt.classList.add("active");

      selected = opt.dataset.value;
    
      toggleBtnObj(); 
      saveStateObj();
    });
  });

  function toggleBtnObj() {
    if (selected) {
      btnResponderObj.disabled = false;
      btnResponderObj.classList.add("active");
    } else {
      btnResponderObj.disabled = true;
      btnResponderObj.classList.remove("active");
    }
  }

  btnResponderObj.addEventListener("click", () => {
    const correct = selected === respostaCorretaObj;

    showFeedbackObj(correct);

    btnResponderObj.disabled = true;
    btnResponderObj.classList.remove("active");

    btnAlterarObj.disabled = false;
    btnAlterarObj.classList.add("active");

    answered = true;

    saveStateObj(true, correct);
  });

  btnAlterarObj.addEventListener("click", () => {
    btnAlterarObj.disabled = true;
    btnAlterarObj.classList.remove("active");

    toggleBtnObj();

    feedbackObj.classList.add("hidden");

    answered = false;

    saveStateObj(false);
  });

  function showFeedbackObj(correct) {
    feedbackObj.classList.remove("hidden", "success", "error");

    if (correct) {
      feedbackObj.classList.add("success");
      feedbackTitleObj.textContent = "É isso aí!";
      feedbackTextObj.textContent = "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Pariatur commodi odio maiores accusamus aspernatur consequatur ipsam dignissimos magnam hic, velit est perferendis explicabo aperiam ratione veritatis labore.";
    } else {
      feedbackObj.classList.add("error");
      feedbackTitleObj.textContent = "Tente novamente!";
      feedbackTextObj.textContent = "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Pariatur commodi odio maiores accusamus aspernatur consequatur ipsam dignissimos magnam hic, velit est perferendis explicabo aperiam ratione veritatis labore.";
    }
  }

  feedbackCloseObj.addEventListener("click", () => {
    feedbackObj.classList.add("hidden");
  });

  function saveStateObj(answeredState = false, correct = false) {
    sessionStorage.setItem("activityObj", JSON.stringify({
      selected,
      answered: answeredState,
      correct
    }));
  }

  // ================= FAQ =================
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach(item => {
    const header = item.querySelector(".faq-header");
    const content = item.querySelector(".faq-content");

    header.addEventListener("click", () => {
      const isOpen = header.getAttribute("aria expanded") === "true";

      header.setAttribute("aria-expanded", !isOpen);
      item.classList.toggle("active");

      if (isOpen) {
        content.setAttribute("hidden", "");
      } else {
        content.removeAttribute("hidden");
      }
    });
  });
});