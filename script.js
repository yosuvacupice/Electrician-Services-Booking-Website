// =================== HEADER SERVICE CONTAINER ================
if (
  document.getElementById("open-header-service-container") &&
  document.getElementById("header-service-container")
) {
  const header_icon = document.getElementById("open-header-service-container");
  const header_serviceBox = document.getElementById("header-service-container");
  header_icon.addEventListener("click", function (e) {
    e.preventDefault();
    if (
      header_serviceBox.style.display === "none" ||
      header_serviceBox.style.display === ""
    ) {
      header_serviceBox.style.display = "flex";
    } else {
      header_serviceBox.style.display = "none";
    }
  });
}

// =================== HEADER CART CONTAINER ================
if (
  document.getElementById("open-header-cart-container") &&
  document.getElementById("header-cart-container")
) {
  const header_cartIcon = document.getElementById("open-header-cart-container");
  const header_cartBox = document.getElementById("header-cart-container");
  header_cartIcon.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();
    if (
      header_cartBox.style.display === "none" ||
      header_cartBox.style.display === ""
    ) {
      header_cartBox.style.display = "block";
    } else {
      header_cartBox.style.display = "none";
    }
  });
  header_cartBox.addEventListener("click", function (e) {
    e.stopPropagation();
  });
  document.addEventListener("click", function () {
    header_cartBox.style.display = "none";
  });
}
// =================== HEADER CART INCREASE & DECREASE ================
if (
  document.getElementById("header-cart-increase") &&
  document.getElementById("header-cart-decrease") &&
  document.getElementById("header-cart-score")
) {
  const header_increase = document.getElementById("header-cart-increase");
  const header_decrease = document.getElementById("header-cart-decrease");
  const header_score = document.getElementById("header-cart-score");
  header_increase.addEventListener("click", function () {
    let header_count = Number(header_score.innerText);
    header_score.innerText = header_count + 1;
  });
  header_decrease.addEventListener("click", function () {
    let header_count = Number(header_score.innerText);
    if (header_count > 1) {
      header_score.innerText = header_count - 1;
    }
  });
}

// =================== SECTION 2 CATEGORIES ================
if (document.getElementById("section-2-slider")) {
  const section_2_slider = document.getElementById("section-2-slider");
  const section_2_slides = section_2_slider.innerHTML;
  section_2_slider.innerHTML += section_2_slides;
  let section_2_scrollAmount = 0;
  const section_2_speed = 4;
  function section_2_autoSlide() {
    section_2_scrollAmount += section_2_speed;
    section_2_slider.scrollLeft = section_2_scrollAmount;
    if (section_2_scrollAmount >= section_2_slider.scrollWidth / 2) {
      section_2_scrollAmount = 0;
      section_2_slider.scrollLeft = 0;
    }
    requestAnimationFrame(section_2_autoSlide);
  }
  section_2_autoSlide();
}

// =================== INPUTS CHANGE ================
if (document.querySelectorAll(".input_placeholder_change").length > 0) {
  const inputs = document.querySelectorAll(".input_placeholder_change");
  inputs.forEach(function (input) {
    input.addEventListener("focus", function () {
      const newPlaceholder = input.getAttribute("data-input");
      setTimeout(function () {
        input.setAttribute("placeholder", newPlaceholder);
      }, 1000);
    });
  });
}

// =================== SERVICE CONTAINER ================
if (
  document.getElementById("open-service-container-4") &&
  document.getElementById("services-section-container-1") &&
  document.getElementById("services-section-container-2") &&
  document.getElementById("services-section-container-3") &&
  document.getElementById("services-section-container-4")
) {
  const service_btn_4 = document.getElementById("open-service-container-4");
  const service_box_1 = document.getElementById("services-section-container-1");
  const service_box_2 = document.getElementById("services-section-container-2");
  const service_box_3 = document.getElementById("services-section-container-3");
  const service_box_4 = document.getElementById("services-section-container-4");
  service_btn_4.addEventListener("click", function (e) {
    e.preventDefault();
    service_box_1.style.display = "none";
    service_box_2.style.display = "none";
    service_box_3.style.display = "none";
    service_box_4.style.display = "block";
  });
}

// ==================== LIGHTING CART CONTAINER ================
if(document.getElementById('open-header-cart-container-btn')){
  const header_cartIcon = document.getElementById("open-header-cart-container-btn");
  header_cartIcon.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();
    const header_cartBox = document.getElementById("header-cart-container");
    if (
      header_cartBox.style.display === "none" ||
      header_cartBox.style.display === ""
    ) {
      header_cartBox.style.display = "block";
    } else {
      header_cartBox.style.display = "none";
    }
  });
}

// ==================== CART PAYMENT BACKGROUND CHANGE ================
if (document.querySelectorAll(".cart_payment_background_change").length > 0) {
  const cart_payment_items = document.querySelectorAll(".cart_payment_background_change");
  cart_payment_items.forEach(function (item) {
    item.addEventListener("click", function () {
      cart_payment_items.forEach(function (el) {
        el.classList.remove("active");
      });
      item.classList.add("active");
    });
  });
}

// ==================== PAYMENT CONTAINER ================
if (
  document.getElementById("open-payment-container") &&
  document.getElementById("payment-container") &&
  document.getElementById("close-payment-container")
) {
  const payment_openBtn = document.getElementById("open-payment-container");
  const payment_container = document.getElementById("payment-container");
  const payment_closeBtn = document.getElementById("close-payment-container");
  payment_openBtn.addEventListener("click", function () {
    payment_container.style.display = "flex";
    document.body.classList.add("no-scroll");
  });
  payment_closeBtn.addEventListener("click", function () {
    payment_container.style.display = "none";
    document.body.classList.remove("no-scroll");
  });
}

// ==================== SCROLL TO TOP ================
if (
  document.getElementById("emergency-scroll-btn") &&
  document.getElementById("emergency-top-section")
) {
  const scroll_btn = document.getElementById("emergency-scroll-btn");
  const scroll_target = document.getElementById("emergency-top-section");
  scroll_btn.addEventListener("click", function () {
    scroll_target.scrollIntoView({
      behavior: "smooth"
    });
  });
}

// ==================== VERIFY CONTAINER ================
if (
  document.querySelectorAll(".open-verify-container").length > 0 &&
  document.getElementById("verify-container") &&
  document.getElementById("close-verify-container")
) {
  const verify_openBtns = document.querySelectorAll(".open-verify-container");
  const verify_container = document.getElementById("verify-container");
  const verify_closeBtn = document.getElementById("close-verify-container");
  verify_openBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      verify_container.style.display = "flex";
      document.body.classList.add("no-scroll");
    });
  });
  verify_closeBtn.addEventListener("click", function () {
    verify_container.style.display = "none";
    document.body.classList.remove("no-scroll");
  });
}

// ==================== CALENDAR CONTAINER ================
if (
  document.getElementById("open-calendar-container") &&
  document.getElementById("calendar-overlay")
) {
  const calendar_openBtn = document.getElementById("open-calendar-container");
  const calendar_overlay = document.getElementById("calendar-overlay");
  const calendar_cancel = document.getElementById("calendar-cancel");
  const calendar_ok = document.getElementById("calendar-ok");
  let selectedDate = null;
  calendar_openBtn.addEventListener("click", function () {
    calendar_overlay.style.display = "flex";
    document.body.classList.add("no-scroll");
  });
  calendar_cancel.addEventListener("click", closeCalendar);
  calendar_ok.addEventListener("click", closeCalendar);
  function closeCalendar(){
    calendar_overlay.style.display = "none";
    document.body.classList.remove("no-scroll");
  }
  const calendarEl = document.getElementById("calendar");
  const calendar = new FullCalendar.Calendar(calendarEl, {
    initialView: "dayGridMonth",
    selectable: true,
    height: "auto",
    dateClick: function (info) {
      selectedDate = info.dateStr;
      calendar.select(info.dateStr);
      console.log("Selected date:", selectedDate);
    }
  });
  calendar.render();
}