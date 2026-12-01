"use strict";

/*
   New Perspectives on HTML5 and CSS3, 8th Edition
   Tutorial 10
   Tutorial Case

   Author: Onel Larosiliere
   Date: December 1, 2026

   Filename: lht_calendar.js

   Function List:
   createCalendar(calDate)  Builds the month calendar table.
   calCaption(calDate)     Writes the calendar caption.
   calWeekdayRow()         Writes the weekday headings.
   daysInMonth(calDate)    Returns the number of days in the month.
   calDays(calDate)        Writes and highlights the calendar dates.
*/

// Set the date displayed in the calendar to the current date.
var thisDay = new Date();
document.getElementById("calendar").innerHTML = createCalendar(thisDay);

/* Function to generate the calendar table */
function createCalendar(calDate) {
   var calendarHTML = "<table id='calendar_table'>";
   calendarHTML += calCaption(calDate);
   calendarHTML += calWeekdayRow();
   calendarHTML += calDays(calDate);
   calendarHTML += "</table>";
   return calendarHTML;
}

/* Function to write the calendar caption */
function calCaption(calDate) {
   var monthName = ["January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"];
   var thisMonth = calDate.getMonth();
   var thisYear = calDate.getFullYear();
   return "<caption>" + monthName[thisMonth] + " " + thisYear + "</caption>";
}

/* Function to write a table row of weekday abbreviations */
function calWeekdayRow() {
   var dayName = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
   var rowHTML = "<tr>";
   for (var i = 0; i < dayName.length; i++) {
      rowHTML += "<th class='calendar_weekdays'>" + dayName[i] + "</th>";
   }
   rowHTML += "</tr>";
   return rowHTML;
}

/* Function to calculate the number of days in the month */
function daysInMonth(calDate) {
   // Array of days in each month
   var dayCount = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

   // Extract the four-digit year and month value
   var thisYear = calDate.getFullYear();
   var thisMonth = calDate.getMonth();

   // Revise the days in February for leap years
   if (thisYear % 4 === 0) {
      if ((thisYear % 100 !== 0) || (thisYear % 400 === 0)) {
         dayCount[1] = 29;
      }
   }

   // Return the number of days for the current month
   return dayCount[thisMonth];
}

/* Function to write the daily rows and cells */
function calDays(calDate) {
   var day = new Date(calDate.getFullYear(), calDate.getMonth(), 1);
   var weekDay = day.getDay();
   var htmlCode = "<tr>";

   // Add empty cells before the first day of the month
   for (var i = 0; i < weekDay; i++) {
      htmlCode += "<td></td>";
   }

   // Write a cell for every day of the month
   var totalDays = daysInMonth(calDate);
   for (var i = 1; i <= totalDays; i++) {
      day.setDate(i);
      weekDay = day.getDay();

      if (weekDay === 0) {
         htmlCode += "<tr>";
      }

      htmlCode += "<td class='calendar_dates'";
      if (i === calDate.getDate()) {
         htmlCode += " id='calendar_today'";
      }
      htmlCode += ">" + i + dayEvent[i] + "</td>";

      if (weekDay === 6) {
         htmlCode += "</tr>";
      }
   }

   // Close the final row when the month ends before Saturday
   if (weekDay < 6) {
      for (var j = weekDay + 1; j <= 6; j++) {
         htmlCode += "<td></td>";
      }
      htmlCode += "</tr>";
   }

   return htmlCode;
}
