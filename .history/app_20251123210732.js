$(document).ready(function() {
    // Dark mode toggle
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
  
    // Calendar variables
    const calendarHeader = $("#calendar_header");
    const calendarWeekdays = $("#calendar_weekdays");
    const calendarContent = $("#calendar_content");
    let currentDate = new Date();
  
    const months = [
      "January","February","March","April","May","June",
      "July","August","September","October","November","December"
    ];
    const weekdays = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  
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
  
      // Add blanks before first day
      for (let i = 0; i < firstDay; i++) {
        calendarContent.append('<div class="blank"></div>');
      }
  
      // Add days
      for (let day = 1; day <= daysInMonth; day++) {
        const today = new Date();
        const isToday = day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
        const className = isToday ? "today" : "";
        calendarContent.append(`<div class="${className}">${day}</div>`);
      }
  
      // Add blanks after last day to fill 6 weeks
      const totalCells = calendarContent.find("div").length;
      for (let i = totalCells; i < 42; i++) {
        calendarContent.append('<div class="blank"></div>');
      }
  
      // Update footer
      const todayString = new Date().toLocaleDateString("en-US", { weekday:"short", month:"short", day:"numeric"});
      $("#todayDisplay").text(todayString);
    }
  
    // Navigation
    $(".prev-btn").on("click", () => {
      currentDate.setMonth(currentDate.getMonth() - 1);
      renderCalendar(currentDate);
    });
  
    $(".next-btn").on("click", () => {
      currentDate.setMonth(currentDate.getMonth() + 1);
      renderCalendar(currentDate);
    });
  
    // Initial render
    renderCalendar(currentDate);
  });
  