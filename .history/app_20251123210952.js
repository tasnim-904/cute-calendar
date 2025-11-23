$(document).ready(function() {
    const themeToggle = $("#themeToggle");
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      $("body").addClass("dark-mode");
      updateToggleIcon();
    }
  
    themeToggle.on("click", () => {
      $("body").toggleClass("dark-mode");
      const isDarkMode = $("body").hasClass("dark-mode");
      localStorage.setItem("theme", isDarkMode ? "dark" : "light");
      updateToggleIcon();
    });
  
    function updateToggleIcon() {
      const isDarkMode = $("body").hasClass("dark-mode");
      themeToggle.html(isDarkMode ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>');
    }
  
    const calendarHeader = $("#calendar_header");
    const calendarWeekdays = $("#calendar_weekdays");
    const calendarContent = $("#calendar_content");
    let currentDate = new Date();
  
    const months = [
      "January","February","March","April","May","June",
      "July","August","September","October","November","December"
    ];
    const weekdays = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  
    // Load saved events from localStorage
    let events = JSON.parse(localStorage.getItem("calendarEvents") || "{}");
  
    function renderCalendar(date) {
      const year = date.getFullYear();
      const month = date.getMonth();
  
      // Weekdays
      calendarWeekdays.empty();
      weekdays.forEach(day => {
        calendarWeekdays.append(`<div>${day.substring(0,3)}</div>`);
      });
  
      // Header
      calendarHeader.find("h1").text(`${months[month]} ${year}`);
  
      // Calendar days
      calendarContent.empty();
      const firstDay = new Date(year, month, 1).getDay();
      const daysInMonth = new Date(year, month + 1, 0).getDate();
  
      for (let i = 0; i < firstDay; i++) calendarContent.append('<div class="blank"></div>');
  
      for (let day = 1; day <= daysInMonth; day++) {
        const today = new Date();
        const isToday = day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
        const className = isToday ? "today" : "";
  
        // Check if this day has an event
        const dateKey = `${year}-${month+1}-${day}`;
        const hasEvent = events[dateKey] ? "has-event" : "";
  
        calendarContent.append(`<div class="${className} ${hasEvent}" data-date="${dateKey}">${day}</div>`);
      }
  
      const totalCells = calendarContent.find("div").length;
      for (let i = totalCells; i < 42; i++) calendarContent.append('<div class="blank"></div>');
  
      const todayString = new Date().toLocaleDateString("en-US", { weekday:"short", month:"short", day:"numeric"});
      $("#todayDisplay").text(todayString);
    }
  
    // Click on a day to add/view event
    calendarContent.on("click", "div:not(.blank)", function() {
      const dateKey = $(this).data("date");
      const currentEvent = events[dateKey] || "";
  
      const eventText = prompt("Add a note, task, or birthday:", currentEvent);
      if (eventText !== null) {
        if (eventText.trim() === "") {
          delete events[dateKey]; // Remove if empty
        } else {
          events[dateKey] = eventText;
        }
        localStorage.setItem("calendarEvents", JSON.stringify(events));
        renderCalendar(currentDate);
      }
    });
  
    // Navigation
    $(".prev-btn").on("click", () => {
      currentDate.setMonth(currentDate.getMonth() - 1);
      renderCalendar(currentDate);
    });
  
    $(".next-btn").on("click", () => {
      currentDate.setMonth(currentDate.getMonth() + 1);
      renderCalendar(currentDate);
    });
  
    renderCalendar(currentDate);
  });
  