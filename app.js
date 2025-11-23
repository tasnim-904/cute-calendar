$(document).ready(function() {
    const themeToggle = $("#themeToggle");
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") $("body").addClass("dark-mode");
    updateToggleIcon();
  
    themeToggle.on("click", () => {
      $("body").toggleClass("dark-mode");
      localStorage.setItem("theme", $("body").hasClass("dark-mode") ? "dark" : "light");
      updateToggleIcon();
    });
  
    function updateToggleIcon() {
      themeToggle.html($("body").hasClass("dark-mode") ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>');
    }
  
    const calendarHeader = $("#calendar_header");
    const calendarWeekdays = $("#calendar_weekdays");
    const calendarContent = $("#calendar_content");
    let currentDate = new Date();
    const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
    const weekdays = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  
    let events = JSON.parse(localStorage.getItem("calendarEvents") || "{}");
    let selectedDate = null;
  
    function renderCalendar(date) {
      const year = date.getFullYear();
      const month = date.getMonth();
  
      calendarWeekdays.empty();
      weekdays.forEach(day => calendarWeekdays.append(`<div>${day.substring(0,3)}</div>`));
  
      calendarHeader.find("h1").text(`${months[month]} ${year}`);
      calendarContent.empty();
  
      const firstDay = new Date(year, month, 1).getDay();
      const daysInMonth = new Date(year, month+1, 0).getDate();
  
      for (let i=0;i<firstDay;i++) calendarContent.append('<div class="blank"></div>');
  
      for (let day=1; day<=daysInMonth; day++) {
        const today = new Date();
        const isToday = day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
        const className = isToday ? "today" : "";
        const dateKey = `${year}-${month+1}-${day}`;
        let typeClass = "";
  
        if(events[dateKey]) typeClass = "has-event " + events[dateKey].type;
  
        calendarContent.append(`<div class="${className} ${typeClass}" data-date="${dateKey}">${day}</div>`);
      }
  
      const totalCells = calendarContent.find("div").length;
      for (let i=totalCells;i<42;i++) calendarContent.append('<div class="blank"></div>');
  
      const todayString = new Date().toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"});
      $("#todayDisplay").text(todayString);
    }
  
    // Popup handlers
    const popup = $("#eventPopup");
    const popupDate = $("#popupDate");
    const eventInput = $("#eventInput");
    const eventType = $("#eventType");
  
    calendarContent.on("click", "div:not(.blank)", function(){
      selectedDate = $(this).data("date");
      popupDate.text(selectedDate);
      eventInput.val(events[selectedDate]?.text || "");
      eventType.val(events[selectedDate]?.type || "birthday");
      popup.addClass("show").removeClass("hidden");
    });
  
    $("#saveEvent").on("click", function(){
      if(eventInput.val().trim()==="") {
        delete events[selectedDate];
      } else {
        events[selectedDate] = {text: eventInput.val(), type: eventType.val()};
      }
      localStorage.setItem("calendarEvents", JSON.stringify(events));
      popup.removeClass("show").addClass("hidden");
      renderCalendar(currentDate);
    });
  
    $("#deleteEvent").on("click", function(){
      delete events[selectedDate];
      localStorage.setItem("calendarEvents", JSON.stringify(events));
      popup.removeClass("show").addClass("hidden");
      renderCalendar(currentDate);
    });
  
    $("#closePopup").on("click", function(){
      popup.removeClass("show").addClass("hidden");
    });
  
    // Navigation
    $(".prev-btn").on("click", ()=>{ currentDate.setMonth(currentDate.getMonth()-1); renderCalendar(currentDate); });
    $(".next-btn").on("click", ()=>{ currentDate.setMonth(currentDate.getMonth()+1); renderCalendar(currentDate); });
  
    renderCalendar(currentDate);
  });
  