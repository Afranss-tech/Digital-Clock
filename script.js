setInterval(() => {
  let hour = document.getElementById("hour");
  let minute = document.getElementById("minute");
  let second = document.getElementById("second");
  let ampm = document.getElementById("ampm");
  let now = new Date();
  let currentHour = now.getHours();
  let currenminute = now.getMinutes();
  let currentsecond = now.getSeconds();
  hour.textContent = currentHour;
  minute.textContent = currenminute;
  second.textContent = currentsecond;
  ampm.textContent = currentHour > 12 ? "Pm" : "Am";
}, 1000);
